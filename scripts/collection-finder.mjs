import { createHash } from "node:crypto";
import { agentPhotoIndexPath } from "../src/agent-discovery.js";
import { galleryAlbums } from "../src/gallery-albums.js";

const titles = {
  "/gallery/": ["Find a photograph", "Tìm ảnh", "Silk · Lụa"],
  "/san-pham/": ["Find a garment", "Tìm trang phục", "Shirt · Sơ mi"],
  "/du-an/": ["Find a project", "Tìm dự án", "Fitting · Thử đồ"]
};

// Compact labels keep both languages visible in the native phone picker.
// Use the album registry for order, links and browser-tool scope.
const albumNames = {
  tuxedo: "Evening · Lễ phục",
  suits: "Suits · Suit và blazer",
  womenswear: "Women · Đồ nữ",
  occasionwear: "Silk · Lụa và đồ dự tiệc",
  "shirts-trousers": "Shirts · Sơ mi",
  trousers: "Trousers · Quần tây",
  "jacket-craft": "Jackets · Kỹ thuật may",
  "jacket-linings": "Linings · Lót và túi trong",
  cloth: "Cloth · Chất liệu",
  fitting: "Fittings · Thử đồ",
  "fit-in-motion": "Movement · Cử động",
  appointments: "Visits · Tư vấn và giao đồ",
  "client-portraits": "Portraits · Chân dung",
  stagewear: "Stage · Biểu diễn",
  showroom: "Showroom · Nhà may"
};

function albumPicker() {
  const options = galleryAlbums.map(({ id, route }) => {
    if (!albumNames[id]) throw new Error(`Missing Gallery picker label for ${id}`);
    return `<option value="${route}">${albumNames[id]}</option>`;
  });
  return `<select id="st-work-album" aria-label="Photo album / Bộ ảnh" aria-controls="st-work-results">
        <option value="">All albums · Tất cả bộ ảnh</option>
        ${options.join("\n        ")}
      </select>`;
}

export function collectionFinder(route) {
  const [title, translation, example] = titles[route];
  const source = route === "/gallery/" ? ` data-photo-index="${agentPhotoIndexPath}"` : "";
  return `<div class="st-work-search" role="search" aria-labelledby="st-work-label"${source} hidden>
    <div class="st-work-search__field">
      <label for="st-work-query" id="st-work-label">${title}<span lang="vi">${translation}</span></label>
      <input id="st-work-query" type="search" maxlength="120" placeholder="${example}" autocomplete="off" aria-controls="st-work-results" data-clarity-mask="true">
      ${source ? albumPicker() : ""}
      <button type="button" data-clear disabled>Clear<span lang="vi">Xóa</span></button>
    </div>
    <div role="status" aria-atomic="true"></div>
    <ul id="st-work-results" hidden></ul>
    <button type="button" data-more hidden>More results<span lang="vi">Xem thêm</span></button>
  </div>`;
}

// Stable destinations are independent of Gallery order, surrounding prose
// and responsive thumbnail encodes. The close-up action has its own target.
export function photographId(src) {
  const pathname = new URL(src, "https://sttailor.com").pathname;
  return "photo-" + createHash("sha256").update(pathname).digest("hex").slice(0, 12);
}

export function anchorPhotographs(html) {
  return html.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi, (figure) => {
    const src = figure.match(/<img\b[^>]*\bsrc="(\/media\/[^"]+)"/i)?.[1];
    if (!src) return figure;
    // Keep the fragment on the whole figure. The browser can choose a small
    // responsive image while the link always opens the uncropped master.
    // A separate original-format download may already follow the caption.
    return figure
      .replace(/^<figure([^>]*)>/i, `<figure$1 id="${photographId(src)}" tabindex="-1">`)
      .replace(/<img\b[^>]*>/i, image =>
        `<a class="st-photo-link" href="${src}" title="Open full-size photograph / Mở ảnh kích thước đầy đủ">${image}</a>`);
  }).replace(/<a\b([^>]*\bhref="(\/media\/[^" ]+)" data-gallery-close-up)>/g,
    (_, attributes, detail) => `<a id="${photographId(detail)}"${attributes}>`);
}

export function photoEntries(route, primary, photos, details) {
  return [...photos, ...details].map((entry) => {
    const photo = entry["@id"] === primary["@id"] ? primary : entry;
    const src = new URL(photo.contentUrl).pathname;
    const id = photographId(src);
    return {
      url: `https://sttailor.com${route}#${id}`,
      image: photo.contentUrl,
      ...(photo.thumbnailUrl && { thumbnailUrl: photo.thumbnailUrl }),
      caption: { en: photo.name, vi: photo.alternateName },
      width: photo.width.value, height: photo.height.value,
      closeUp: details.includes(entry)
    };
  });
}

// Only consider photographs that appear in the article body. A shared
// preview or a listing thumbnail alone does not make a useful destination.
export function indexShowcasePhotos(index, route, images, cover, albumStories) {
  if (!/^\/(?:san-pham|du-an)\/(?:[a-z0-9-]+\/)+$/.test(route)) return;
  const unique = new Set(images);
  for (const src of unique) {
    const current = index.get(src);
    // Match the "View story" destination in the album first. For pictures
    // without an assigned story, prefer a cover and then a smaller set.
    const rank = albumStories.get(src) === route ? 2 : Number(src === cover);
    if (current && (current.rank > rank || (current.rank === rank && current.count <= unique.size))) continue;
    index.set(src, { rank, count: unique.size, url: "https://sttailor.com" + route });
  }
}
