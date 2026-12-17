"""Create intrinsic dimensions, responsive images, and social previews.

The WordPress reference keeps the original fashion photography. This build step
preserves those originals as a fallback while supplying compact WebP candidates
for the Gallery grid, where columns are much smaller than camera files.
"""

from __future__ import annotations

import json
import sys
from argparse import ArgumentParser
from concurrent.futures import ProcessPoolExecutor
from functools import partial
from hashlib import sha256
from io import BytesIO
from os import cpu_count, environ, getpid
from pathlib import Path
from struct import pack

from PIL import Image, ImageCms, ImageOps, __version__ as pillow_version


# Opt-in, outside the release directory. Only cache encoded derivatives.
# Always inspect source metadata and decoded pixels, even on a warm build.
cache_dir = environ.get("STTAILOR_VARIANT_CACHE")
encoder_version = sha256(Path(__file__).read_bytes()).hexdigest() + pillow_version


SOURCE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
# Full-width Gallery tiles on phones can need about 600–670 source pixels
# at 1.75 DPR. Keep both candidates so smaller frames avoid the larger file.
CONTENT_WIDTHS = (360, 480, 608, 672, 768, 1200, 1600)
# Album covers are contained in a fixed-height frame. On phones and tablets,
# the portrait photograph can be narrower than a 360-pixel source candidate.
GALLERY_COVER_WIDTHS = (240, 288, *CONTENT_WIDTHS)
HOME_HERO = "2026/06/background-hero-trang-lien-he-sttailor.webp"
GALLERY_HERO = "2026/09/st-tailor-made-to-measure-stories-gallery.jpg"
# Mobile Lighthouse flagged these densely textured photos in the first album.
GALLERY_COMPACT_THUMBNAILS = {
    "st-tailor-gallery-brocade-dinner-jacket",
    "st-tailor-gallery-ceremonial-jacket-frame",
}
# Keep AVIF alternatives for densely textured Gallery tiles when the measured
# encodes are smaller and preserve the weave. All widths still have WebP.
GALLERY_TILE_AVIF_QUALITY = {
    "2026/12/st-tailor-layered-blue-and-grey-vbc-swatches.webp": 58,
    "2026/12/st-tailor-hand-opening-navy-blazer-hip-pocket.webp": 58,
    "2026/12/st-tailor-silver-grey-suit-sleeve-bent-above-a-pocket.webp": 58,
    "2026/12/st-tailor-pale-floral-motif-in-a-fold-of-coat-lining.webp": 58,
    "2026/11/st-tailor-slate-jacket-rounded-pocket-flap.webp": 64,
    "2026/11/st-tailor-ivory-waistcoat-front-dart-pocket-welt.webp": 66,
}
# Keep a 240px candidate so high-DPR mobile headers do not jump from 160px
# straight to a 320px logo for a roughly 70–100px rendered mark.
ICON_WIDTHS = (96, 160, 240, 320)
BRAND_ICON_SIZES = {"favicon": 48, "apple-touch": 180, "app": 192, "app-large": 512}
BRAND_MARK_STEMS = {"logo-sttailor", "logo-sttailor-1000x1024"}
GENERATED_SRGB_DATE = pack(">6H", 2000, 1, 1, 0, 0, 0)


def public_path(path: Path) -> str:
    return "/media/_responsive/" + path.as_posix()


def check_public_metadata(image: Image.Image, relative: Path) -> None:
    exif = image.getexif()
    gps = exif.get_ifd(34853) if 34853 in exif else {}
    details = exif.get_ifd(34665) if 34665 in exif else {}
    camera_fields = (42032, 42033, 42037)  # Owner, camera body serial and lens serial.
    xmp = image.info.get("xmp") or b""
    xmp = xmp.encode() if isinstance(xmp, str) else xmp
    private_xmp = (b":GPSLatitude", b":GPSLongitude", b":CameraOwnerName", b":SerialNumber", b":LensSerialNumber")
    has_coordinates = any(gps.get(tag) for tag in (2, 4, 6))
    has_camera_id = any(details.get(tag) or exif.get(tag) for tag in camera_fields)
    if has_coordinates or has_camera_id or any(field in xmp for field in private_xmp):
        raise ValueError(f"Remove location or camera identity metadata before publishing {relative}")


def web_color(image: Image.Image) -> Image.Image:
    profile = image.info.get("icc_profile")
    if not profile:
        return image
    alpha = image.convert("RGBA").getchannel("A") if "A" in image.getbands() or "transparency" in image.info else None
    color_channels = image if image.mode in {"RGB", "CMYK", "L", "LAB"} else image.convert("RGB")
    rgb = ImageCms.profileToProfile(
        color_channels, BytesIO(profile), ImageCms.createProfile("sRGB"),
        renderingIntent=ImageCms.Intent.RELATIVE_COLORIMETRIC, outputMode="RGB",
    )
    # Little CMS timestamps generated profiles. Keep AVIF fingerprints stable
    # without altering the color data or invalidating a calculated profile ID.
    generated_profile = rgb.info["icc_profile"]
    if generated_profile[84:100] == bytes(16):
        rgb.info["icc_profile"] = generated_profile[:24] + GENERATED_SRGB_DATE + generated_profile[36:]
    if alpha is not None:
        rgb.putalpha(alpha)
    return rgb


def fingerprinted_variant(data: bytes, relative: Path, output_root: Path) -> str:
    version = sha256(data).hexdigest()[:12]
    fingerprinted = relative.with_stem(f"{relative.stem}-{version}")
    (output_root / fingerprinted).write_bytes(data)
    # Existing pages and caches can continue to use the stable URL.
    (output_root / relative).write_bytes(data)
    return public_path(fingerprinted)


def build_variant(image: Image.Image, source_relative: Path, width: int, output_root: Path, *, source_hash: bytes, avif_quality: int | None = None) -> str:
    height = max(1, round(image.height * width / image.width))
    stem = source_relative.stem.lower()
    compact = width <= 672 and stem in GALLERY_COMPACT_THUMBNAILS
    # Keep the compact encodes at their own URLs for existing browser caches.
    suffix = f"{width}-q68" if compact else str(width)
    extension = "webp" if avif_quality is None else "avif"
    target_relative = source_relative.with_name(f"{source_relative.stem}-{suffix}.{extension}")
    target = output_root / target_relative
    target.parent.mkdir(parents=True, exist_ok=True)
    if cache_dir:
        spec = (encoder_version, target_relative.as_posix(), avif_quality, image.size, image.mode)
        key = sha256(repr(spec).encode())
        key.update(source_hash)
        cache_file = Path(cache_dir) / key.hexdigest()
        try:
            cached = cache_file.read_bytes()
        except FileNotFoundError:
            cached = b""
        if len(cached) > 32 and sha256(cached[32:]).digest() == cached[:32]:
            return fingerprinted_variant(cached[32:], target_relative, output_root)
    # Resizing to the exact dimensions keeps the encoded width consistent with
    # its srcset descriptor when rounding the proportional height down.
    variant = image.resize((width, height), Image.Resampling.LANCZOS, reducing_gap=2.0)
    if variant.mode not in {"RGB", "RGBA"}:
        variant = variant.convert("RGBA" if "A" in variant.getbands() else "RGB")
    encoded = BytesIO()
    if avif_quality is not None:
        variant.save(encoded, "AVIF", quality=avif_quality, speed=5)
    elif stem in BRAND_MARK_STEMS:
        # Lossless WebP preserves the resized crest's colors and transparency.
        variant.save(encoded, "WEBP", lossless=True, exact=True, method=6)
    else:
        # The q78 body images retain fabric texture while saving transfer bytes.
        quality = 68 if compact else (74 if "background-hero" in stem else (84 if "logo" in stem else 78))
        variant.save(encoded, "WEBP", quality=quality, method=6)
    data = encoded.getvalue()
    if cache_dir:
        temp = cache_file.with_suffix(f".{getpid()}.tmp")
        temp.write_bytes(sha256(data).digest() + data)
        temp.replace(cache_file)
    return fingerprinted_variant(data, target_relative, output_root)


def build_mobile_hero(image: Image.Image, relative: Path, output_root: Path, encode) -> dict[str, list[dict[str, str | int]]]:
    # Match the mobile hero's 62% object position. Removing the unseen sides
    # preserves native vertical detail and the existing framing on phones.
    width = min(image.width, round(image.height * 1.05))
    left = round((image.width - width) * 0.62)
    crop = image.crop((left, 0, left + width, image.height))
    name = relative.with_stem(f"{relative.stem}-portrait")
    # At 1x the hero requires at most 777px of the crop. Keep the larger
    # source for higher-density screens and match the hero preload in the HTML.
    portrait_widths = sorted({min(width, candidate) for candidate in (672, 780, 860)})
    return {
        "portrait": [{"src": encode(crop, name, candidate, output_root), "width": candidate}
                     for candidate in portrait_widths],
        "portrait_avif": [{"src": encode(crop, name, candidate, output_root, avif_quality=55), "width": candidate}
                          for candidate in portrait_widths],
    }


def build_share_preview(image: Image.Image, relative: Path, output_root: Path) -> dict[str, object]:
    rgb = image.convert("RGB")
    for edge in (1200, 1000, 800):
        preview = rgb.copy()
        preview.thumbnail((edge, edge), Image.Resampling.LANCZOS)
        buffer = BytesIO()
        preview.save(buffer, "JPEG", quality=83, optimize=True, progressive=True)
        data = buffer.getvalue()
        if len(data) <= 256 * 1024:
            break
    version = sha256(data).hexdigest()[:12]
    target_relative = relative.with_name(f"{relative.stem}-share-{version}.jpg")
    target = output_root / target_relative
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    return {"src": public_path(target_relative), "width": preview.width, "height": preview.height}


def inspect_image(task: tuple[Path, Path, Path, bool, bool, bool, bool]) -> tuple[str, dict[str, object]]:
    source, relative, responsive_root, home_card, feature_image, gallery_cover, unscaled = task
    asset = relative.as_posix()
    try:
        with Image.open(source) as opened:
            check_public_metadata(opened, relative)
            image = web_color(ImageOps.exif_transpose(opened))
            width, height = image.size
            decoded_sha256 = sha256(image.convert("RGBA").tobytes()).hexdigest()
            if unscaled:
                return asset, {"width": width, "height": height, "decoded_sha256": decoded_sha256, "responsive": []}
            encode = partial(build_variant, source_hash=sha256(source.read_bytes()).digest() if cache_dir else b"")
            if gallery_cover:
                candidates = GALLERY_COVER_WIDTHS
            elif "logo" in source.stem.lower():
                candidates = ICON_WIDTHS
            else:
                candidates = CONTENT_WIDTHS
            variants = [
                {"src": encode(image, relative, candidate, responsive_root), "width": candidate}
                for candidate in candidates if candidate < width
            ]
            # Small photos need their native width in the source set. Otherwise
            # a high-density display can select only a downsampled derivative.
            if asset in {HOME_HERO, GALLERY_HERO} or ("logo" not in source.stem.lower() and width <= 1200):
                variants.append({"src": encode(image, relative, width, responsive_root), "width": width})
            entry = {"width": width, "height": height, "decoded_sha256": decoded_sha256, "responsive": variants}
            if asset == HOME_HERO:
                entry.update(build_mobile_hero(image, relative, responsive_root, encode))
                # This crop is selected at 1400px or more. Encode the useful
                # landscape candidates without changing the portrait crop.
                entry["responsive_avif"] = [
                    {"src": encode(image, relative, variant["width"], responsive_root, avif_quality=54),
                     "width": variant["width"]}
                    for variant in variants if variant["width"] >= min(1200, width)
                ]
            elif feature_image or asset in GALLERY_TILE_AVIF_QUALITY:
                avif_quality = GALLERY_TILE_AVIF_QUALITY.get(asset, 58)
                entry["responsive_avif"] = [
                    {"src": encode(image, relative, variant["width"], responsive_root, avif_quality=avif_quality), "width": variant["width"]}
                    for variant in variants if variant["width"] <= 1200
                ]
            if home_card:
                entry["mobile_avif"] = [
                    {"src": encode(image, relative, candidate, responsive_root, avif_quality=58), "width": candidate}
                    for candidate in CONTENT_WIDTHS if candidate <= 768 and candidate < width
                ]
            return asset, entry
    except (OSError, ValueError, ImageCms.PyCMSError) as error:
        raise RuntimeError(f"Could not inspect {relative}: {error}") from error


def main() -> int:
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("source_media", type=Path)
    parser.add_argument("output_manifest", type=Path)
    parser.add_argument("share_images", nargs="*")
    parser.add_argument("--home-card", action="append", default=[])
    parser.add_argument("--feature-image", action="append", default=[])
    parser.add_argument("--asset-plan-stdin", action="store_true")
    args = parser.parse_args()
    if cache_dir:
        Path(cache_dir).mkdir(parents=True, exist_ok=True)
    source_root = args.source_media
    output_manifest = args.output_manifest
    asset_plan = json.load(sys.stdin.buffer) if args.asset_plan_stdin else {}
    home_cards = set(args.home_card).union(asset_plan.get("homeCards", ()))
    feature_images = set(args.feature_image).union(asset_plan.get("featureImages", ()))
    gallery_covers = set(asset_plan.get("galleryCovers", ()))
    unscaled_images = set(asset_plan.get("unscaledImages", ()))
    share_images = set(args.share_images).union(asset_plan.get("shareImages", ()))
    share_previews = asset_plan.get("sharePreviews", {})
    responsive_root = output_manifest.parent / "media" / "_responsive"
    brand_icon_root = output_manifest.parent / "icons"
    relative_paths = [source.relative_to(source_root) for source in sorted(source_root.rglob("*"))
                      if source.is_file() and source.suffix.lower() in SOURCE_EXTENSIONS]
    tasks = [(source_root / relative, relative, responsive_root,
              relative.as_posix() in home_cards, relative.as_posix() in feature_images,
              relative.as_posix() in gallery_covers, relative.as_posix() in unscaled_images) for relative in relative_paths]
    output_names = [relative.with_suffix("").as_posix().casefold() for relative in relative_paths]
    if Path(HOME_HERO) in relative_paths:
        hero = Path(HOME_HERO)
        output_names.append(hero.with_name(f"{hero.stem}-portrait").as_posix())
    worker_count = min(8, cpu_count() or 1, len(tasks))
    # When source extensions share a stem, preserve the serial write order of stable URLs.
    if worker_count > 1 and len(set(output_names)) == len(output_names):
        with ProcessPoolExecutor(max_workers=worker_count) as pool:
            metadata = dict(pool.map(inspect_image, tasks, chunksize=4))
    else:
        metadata = dict(map(inspect_image, tasks))

    for asset in sorted(share_images):
        relative = Path(asset)
        original = output_manifest.parent / "media" / relative
        if asset not in metadata:
            with Image.open(original) as opened:
                width, height = ImageOps.exif_transpose(opened).size
            metadata[asset] = {"width": width, "height": height, "responsive": []}

        preview = Path(share_previews[asset]) if asset in share_previews else original
        with Image.open(preview) as opened:
            check_public_metadata(opened, preview.name)
            image = web_color(ImageOps.exif_transpose(opened))
            metadata[asset]["share"] = build_share_preview(image, relative, responsive_root)

    # Keep the owner's original logo colors. A warm brand-color square makes
    # the dark mark legible in light and dark browser UI; the footer logo stays
    # transparent. Full-size PNGs cost hundreds of KB on first load.
    with Image.open(source_root / "2026" / "09" / "logo-sttailor.png") as opened:
        logo = opened.convert("RGBA")
        for name, size in BRAND_ICON_SIZES.items():
            mark = logo.copy()
            edge = round(size * 0.9)
            mark.thumbnail((edge, edge), Image.Resampling.LANCZOS)
            canvas = Image.new("RGBA", (size, size), (243, 225, 197, 255))
            canvas.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
            canvas.save(brand_icon_root / f"sttailor-{name}-{size}.png", "PNG", optimize=True)

    output_manifest.write_text(json.dumps(metadata, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Image metadata: {len(tasks)} originals, responsive WebP variants generated.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
