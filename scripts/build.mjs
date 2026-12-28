import { createHash } from "node:crypto";
import { vietnameseFont } from "../src/critical-assets.js";
import { renamedMedia } from "../src/legacy-media.js";
import { publicSkills, skillIndexPath } from "../src/agent-skills.js";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { transformSync as transformJavaScript } from "esbuild";
import { updatesFeed } from "./updates-feed.mjs";
import { Features, transform } from "lightningcss";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { indexNowKey, indexNowKeyFile } from "../src/indexnow.js";
import { strictTransportSecurity, tripadvisorEmbedPath } from "../src/security-policy.js";
import { clientCareHubRoute, clientCarePage } from "../src/client-care-pages.js";
import { paymentNetworkMarks, tailoringPages } from "../src/tailoring-pages.js";
import { showcaseEntries, showcaseHubs, showcaseItemsFor, showcasePages } from "../src/showcase-pages.js";
import { archiveStudies, archiveViews } from "../src/archive-studies.js";
import { pureSilkCollection } from "../src/garment-collections.js";
import { ninaCampos } from "../src/commission-stories.js";
import { galleryCloseUps, photoCollections, photoSource } from "../src/photo-stories.js";
import { galleryAlbumRoute, galleryAlbums, galleryGroups, galleryRoute } from "../src/gallery-albums.js";
import { fittingDetailsRoute } from "../src/fitting-detail-stories.js";
import { showroomEntrance } from "../src/portfolio-stories.js";
import { fittingFilm as galleryFilm, fittingFilmRoute } from "../src/fitting-film.js";
import { publicPhotoArchiveDownloads, publicPhotoArchives } from "../src/public-photo-archives.js";
import { agentApiCatalogPath, agentManifests, agentPageIndexPath, agentPhotoIndexPath, agentSearchDescriptionPath, agentSearchEndpoint, agentSearchFrontMatter, agentSearchMetadata, ardPath, contentSignal, markdownAssetPath, markdownPublicPath, poppyPath } from "../src/agent-discovery.js";
import { showroomContactCard, showroomCoordinates, showroomDirectionsUrl, showroomDrivingUrl, showroomMapEmbed, showroomMapTitle, showroomMotorbikeUrl, showroomPlaceUrl, showroomTransitUrl, showroomWalkingUrl } from "../src/showroom-map.js";
import { formatDirectoryLinks, pageMarkdown } from "./page-markdown.mjs";
import { anchorPhotographs, collectionFinder, indexShowcasePhotos, photoEntries } from "./collection-finder.mjs";
import { loadPublishedPages, pageModificationDate } from "./published-page-dates.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// The approved WordPress layout remains the baseline; current page refinements
// are derived below. Its retired social link was removed at the owner's request.
const sourceRoot = path.join(root, "source", "wordpress");
const sourceMedia = path.join(root, "source", "media");
const sourcePhotoArchive = path.join(root, "source", "media-sources");
const sourceIcons = path.join(root, "source", "icons");
const sourceFonts = path.join(root, "source", "fonts");
const tripadvisorListing = "https://www.tripadvisor.com/Attraction_Review-g293925-d34701232-Reviews-S_T_Tailor-Ho_Chi_Minh_City.html";
const officialProfiles = [
  ["Facebook", "https://www.facebook.com/sttailor.hcm/"],
  ["Instagram", "https://www.instagram.com/sttailorhcm/"],
  ["Threads", "https://www.threads.com/@sttailorhcm"],
  ["WhatsApp", "https://wa.me/84909556258"],
  ["Zalo", "https://zalo.me/0909556258"],
  ["LinkedIn", "https://www.linkedin.com/company/sttailorhcm/"],
  ["YouTube", "https://www.youtube.com/@S.Ttailor"],
  ["TikTok", "https://www.tiktok.com/@sttailorhcm"],
  ["Pinterest", "https://www.pinterest.com/sttailorhcm/"],
  ["Tripadvisor", tripadvisorListing]
];
const iconPaths = JSON.parse(readFileSync(path.join(sourceIcons, "manifest.json"), "utf8"));
const dist = path.join(root, "dist");
const stylesheetHref = "/styles/site.css";
const buildRevision = /^[0-9a-f]{40}$/i.test(process.env.STTAILOR_BUILD_REVISION || "")
  ? process.env.STTAILOR_BUILD_REVISION
  : "local";
let scriptHref = "/scripts/site.js";
let imageManifest = {};
const themeColor = "#f8ebc6";
const homeHeroImage = "/media/2026/06/background-hero-trang-lien-he-sttailor.webp";
const galleryHeroImage = "/media/2026/09/st-tailor-made-to-measure-stories-gallery.jpg";
const galleryHeroAlt = "A man in a white shirt beside a navy jacket on a dress form at S.T Tailor | Người đàn ông mặc sơ mi trắng bên cạnh áo khoác xanh navy trên ma-nơ-canh tại S.T Tailor";
// Object-fit: cover needs a wider source where the hero is taller than its landscape photograph.
// Keep headroom for the full bilingual heading, then let wide screens request their native width.
const homeHeroSizes = "(max-width: 760px) 1400px, (max-width: 850px) 1200px, max(1360px, 100vw)";
const homeHeroPortraitMedia = "(max-width: 600px) and (orientation: portrait)";
const homeHeroLandscapeMedia = `not all and ${homeHeroPortraitMedia}`;
// The crop is 1.05 times as wide as it is tall. Account for object-fit: cover
// and the mobile hero's 74px header and 740px height cap.
const homeHeroPortraitSizes = "max(100vw, min(777px, calc(105svh - 78px))), max(100vw, min(777px, calc(105vh - 78px)))";
const homeEditorialSizes = "(max-width: 440px) calc(100vw - 34px), (max-width: 760px) calc(50vw - 24px), (max-width: 1120px) calc(33vw - 30px), min(calc(20vw - 30px), 240px)";
const galleryHeroSizes = "(max-width: 899px) min(calc(100vw - 32px), 760px), min(calc(50vw - 24px), 590px)";
const galleryPhotoSizes = "(max-width: 599px) calc(100vw - 34px), (max-width: 899px) min(calc(50vw - 24px), 371px), min(calc(33.33vw - 26px), 382px)";
// Keep the fallbacks for browsers without sizes="auto" aligned with the
// bordered series grids, which have different breakpoints from album overviews.
const gallerySeriesPhoneSize = "(max-width: 440px) calc(100vw - 66px)";
const gallerySeriesTabletSize = "min(calc(50vw - 37px), 349px)";
const gallerySeriesThreeColumnSize = "min(calc(33.33vw - 39px), 359px)";
const imageTileWidths = new Set([360, 480, 608, 672, 768, 1200]);
const collectionPreviewSizes = "(max-width: 899px) calc(33.33vw - 18px), min(17vw, 199px)";
const showcaseCardSizes = "(max-width: 600px) calc(100vw - 34px), (max-width: 1080px) calc(50vw - 30px), min(calc(33.33vw - 32px), 371px)";
const suitFitGuide = tailoringPages.find(({ source }) => source === "GuideSuitFit.html");
const suitFitHeroSizes = "(max-width: 560px) min(calc(100vw - 28px), 420px), (max-width: 860px) 420px, min(calc(44vw - 40px), 440px)";
const liningGuide = tailoringPages.find(({ source }) => source === "GuideJacketLining.html");
const suitPiecesGuide = tailoringPages.find(({ source }) => source === "GuideSuitPieces.html");
const liningHeroSizes = "(max-width: 860px) min(calc(100vw - 48px), 480px), min(calc(45vw - 46px), 480px)";
// The guide hero occupies the full row through 860px, including on tablets.
const editorialGuideHeroSizes = "(max-width: 560px) calc(100vw - 28px), (max-width: 860px) calc(100vw - 48px), min(calc(46vw - 36px), 540px)";

// Combine adjacent states only when the rest of the selector matches exactly.
// All these states have the same specificity. Keep default rules separate and
// leave the complete editable export intact.
function groupInteractionStates(css) {
  const lines = css.split(/\r?\n/);
  const selector = /^([\w .#>\[\]="-]+)(:hover|:focus-visible|:focus|:active|:link|:visited)((?:[ \t*>a-zA-Z\[\]=".-]|:is\([^(){}]+\))*?)(,|[ \t]*\{.*)$/;
  const output = [];
  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(selector);
    if (!match || match[4] !== ",") {
      output.push(lines[i]);
      continue;
    }
    const [, prefix, state, suffix] = match;
    const states = [state];
    let end = ",";
    while (end === ",") {
      const next = lines[i + 1]?.match(selector);
      if (!next || next[1] !== prefix || next[3] !== suffix) break;
      states.push(next[2]);
      end = next[4];
      i++;
    }
    output.push(states.length === 1 ? lines[i] : `${prefix}:is(${states.join(",")})${suffix}${end}`);
  }
  return output.join("\n");
}

// Factor adjacent selectors with identical structure and specificity. Only
// single type, class or link-state tokens can vary. A common terminal
// pseudo-element stays outside :is(). Other attribute values and functions
// are deliberately excluded from this pass.
function groupSiblingSelectors(css) {
  const tokenKind = value => /^\.[\w-]+$/.test(value) ? "class" :
    /^[a-z][a-z0-9-]*$/.test(value) ? "tag" :
    /^:(?:hover|active|focus|focus-visible|visited|link)$/.test(value) ? "state" : null;
  // Keep the common hover/focus pair intact. No other function or
  // nested selector is admitted by this pass.
  return css.replace(/(?<=[{}])((?:[\w.> #,:*-]|\[lang=(?:en|vi)\]|:is\(:hover,:focus-visible\))+)(?=\{)/g, rule => {
    if (!rule.includes(",")) return rule;
    const selectors = rule.split(/,(?!:focus-visible\))/);
    const suffix = rule.match(/::(?:before|after)$/)?.[0] ?? "";
    if (rule.includes("::") && (!suffix || selectors.some(s => !s.endsWith(suffix)))) return rule;
    const rows = selectors.map(s => s.slice(0, s.length - suffix.length).split(/([ >]|:[\w-]+)/));
    const result = [];
    for (let i = 0; i < rows.length; i++) {
      const first = rows[i];
      let column = -1;
      const values = [];
      for (let j = i + 1; j < rows.length; j++) {
        const next = rows[j];
        if (next.length !== first.length) break;
        const k = first.findIndex((value, index) => next[index] !== value);
        if (k < 0 || (column !== -1 && column !== k) || !tokenKind(first[k]) ||
            tokenKind(first[k]) !== tokenKind(next[k]) ||
            first.some((value, index) => index !== k && next[index] !== value)) break;
        column = k;
        values.push(next[k]);
      }
      if (column !== -1) {
        first[column] = ":is(" + [first[column], ...values].join(",") + ")";
        i += values.length;
      }
      result.push(first.join("") + suffix);
    }
    const grouped = result.join(",");
    return grouped.length < rule.length ? grouped : rule;
  });
}

function minifyCss(options) {
  // Keep traditional width breakpoints for Safari versions that predate
  // media query range syntax, including after route-specific pruning.
  return transform({ ...options, include: Features.MediaRangeSyntax });
}

function writeBrowserScript(filename, source, format, { legacyAlias = true } = {}) {
  const href = `/scripts/${filename}`;
  const { code } = transformJavaScript(source, {
    sourcefile: filename,
    format,
    target: "safari15.4",
    minify: true,
    charset: "utf8"
  });
  const versionedHref = fingerprintedAsset(href, code);
  writeFileSync(path.join(dist, versionedHref.slice(1)), code, "utf8");
  if (legacyAlias) writeFileSync(path.join(dist, href.slice(1)), code, "utf8");
  return versionedHref;
}

function imageSourceSet(candidates) {
  return candidates.map(({ src, width }) => `${src} ${width}w`).join(", ");
}

function galleryAlbumCoverSizes({ width, height }) {
  // The cover frame uses object-fit: contain and clamp(225px, 38vw, 445px).
  // For a portrait, the image inside the frame is narrower than the frame.
  const ratio = width / height;
  const fittedWidth = `clamp(${Math.ceil(225 * ratio)}px, ${(38 * ratio).toFixed(2)}vw, ${Math.ceil(445 * ratio)}px)`;
  return `(max-width: 700px) min(calc(100vw - 44px), ${fittedWidth}), (max-width: 1200px) min(44vw, ${fittedWidth}), min(550px, ${fittedWidth})`;
}

function showcaseHeroSizes(source, { width, height }) {
  // Match the padded .st-showcase__portrait grid track and object-fit: contain.
  const frameRatio = source.startsWith("/media/2026/11/st-tailor-marina-") ? 16 / 9 : 4 / 5;
  const scale = Math.min(1, width / height / frameRatio).toFixed(5);
  const fitted = (innerWidth) => `calc((${innerWidth}) * ${scale})`;
  const phone = fitted("min(100vw - 34px, 520px) - 2px - clamp(10px, 2.4vw, 32px)");
  // At this breakpoint the photograph spans .9 of the grid's 1.9 fractions.
  const tablet = fitted("42.126vw - 24.737px");
  const desktop = fitted("488px - clamp(10px, 2.4vw, 32px)");
  return `(max-width: 760px) ${phone}, (max-width: 1080px) ${tablet}, ${desktop}`;
}

function fingerprintedAsset(href, contents) {
  const version = createHash("sha256").update(contents).digest("hex").slice(0, 12);
  const extension = path.posix.extname(href);
  return `${href.slice(0, -extension.length)}-${version}${extension}`;
}

const googleTagManagerHead = `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){
// Concurrent documents can start in the same millisecond and share GTM's event sequence.
const pageEventId=Array.from(w.crypto.getRandomValues(new Uint32Array(4)),word=>word.toString(16).padStart(8,'0')).join('');
w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),st_page_event_id:pageEventId,event:'gtm.js'});
var started=false,deadline;function load(){if(started)return;started=true;w.clearTimeout(deadline);var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;j.fetchPriority='low';f.parentNode.insertBefore(j,f);
}function schedule(){
  const idle=()=>{
    if(started)return;
    if(d.visibilityState==='visible'&&w.requestIdleCallback)
      w.requestAnimationFrame(()=>w.requestAnimationFrame(()=>w.requestIdleCallback(load,{timeout:1200})));
    else w.setTimeout(load,1200);
  };
  // Give phone browsers more time to decode the leading photograph and
  // paint text before running secondary tags. Input and the hard deadline
  // still start the same container, even on a slow connection.
  const touch=w.matchMedia?.('(pointer: coarse)')?.matches;
  w.setTimeout(idle,touch?2600:1400);
}
// A stalled image or embed must not postpone the container indefinitely.
function startDeadline(){if(!started)deadline=w.setTimeout(load,4200);}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',startDeadline,{once:true});else startDeadline();
if(d.readyState==='complete')schedule();else w.addEventListener('load',schedule,{once:true});
// Let the browser finish dispatching input before requesting the vendor bundle.
function afterInput(){w.setTimeout(load,0);}
w.addEventListener('pointerdown',afterInput,{once:true,passive:true});w.addEventListener('keydown',afterInput,{once:true});
})(window,document,'script','dataLayer','GTM-TQSDB6XT');</script>
<!-- End Google Tag Manager -->`;
const googleTagManagerNoScript = `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TQSDB6XT"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`;
// GTM owns the Meta Pixel JavaScript tag. This fallback runs only without JS.
const metaPixelNoScript = `<noscript><img height="1" width="1" style="display:none" alt="" aria-hidden="true" src="https://www.facebook.com/tr?id=2294442874726399&amp;ev=PageView&amp;noscript=1"></noscript>`;
// Production measurement IDs are public browser identifiers, not credentials.
// Keep the vendors here so every generated route receives exactly one copy.
// Keep both measurement queues available immediately. GTM owns the published
// Clarity tag; only the existing first-party Google tag is downloaded here,
// after the first paint when Cloudflare has not already injected its gateway.
// Loading Clarity here as well records sessions twice.
const analyticsTags = `<script>
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
if(!window.dataLayer.some(entry=>entry?.[0]==="js"))gtag("js",new Date());
gtag("config","G-BQDKE20XR0");
(function(c,l,a){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)}})(window,document,"clarity");
(() => {
  let started=false;
  let deadline;
  function load(){
    if(started)return;
    started=true;
    clearTimeout(deadline);
    if([...document.scripts].some(s=>s.src.split("?")[0]===location.origin+"/n31x/"))return;
    const g=document.createElement("script");
    g.async=true;
    g.fetchPriority="low";
    g.src="/n31x/";
    document.head.appendChild(g);
  }
  function schedule(){
    if(document.visibilityState==="visible" && window.requestIdleCallback){
      requestAnimationFrame(() => requestAnimationFrame(() => requestIdleCallback(load,{timeout:1000})));
    } else setTimeout(load,1200);
  }
  // Give critical rendering the first opportunity, with a deadline if load stalls.
  function startDeadline(){deadline=setTimeout(load,3000);}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",startDeadline,{once:true});
  else startDeadline();
  if(document.readyState==="complete")schedule();
  else window.addEventListener("load",schedule,{once:true});
})();</script>`;

const paymentMethodsRoute = "/phuong-thuc-thanh-toan/";
const paymentGuides = tailoringPages.filter(({ route }) => route.startsWith(paymentMethodsRoute));

const mainRoutes = [
  ["/", "Home.html", "Bespoke Tailor in Ho Chi Minh City | S.T Tailor", "Bespoke suits, shirts and formalwear for men and women. Visit S.T Tailor on the first floor at 258 Le Thanh Ton, Tan Dinh Ward, for fittings and alterations.", "/media/2026/06/background-hero-trang-lien-he-sttailor.webp", "Private fitting at S.T Tailor in Ho Chi Minh City | Buổi thử đồ riêng tại S.T Tailor ở Thành phố Hồ Chí Minh"],
  ["/gioi-thieu/", "About.html", "About S.T Tailor | Bespoke Tailoring & Alterations in HCMC", "Meet S.T Tailor in Ho Chi Minh City for bespoke suits, formalwear, clothing alterations, British and Italian cloth, Vietnamese silk and private fittings.", "/media/2026/09/fabric-focus-cloth-books.jpg", "Tailoring cloth books selected at S.T Tailor | Các sổ vải may đo được tuyển chọn tại S.T Tailor"],
  ["/dich-vu/", "Services.html", "Bespoke Tailoring & Alterations in HCMC | S.T Tailor", "Explore bespoke suits, shirts, formalwear, womenswear, fittings and clothing alterations by S.T Tailor in central Ho Chi Minh City.", "/media/2026/09/st-tailor-client-fabric-consultation.jpg", "Client reviewing tailoring fabrics with S.T Tailor | Khách hàng chọn vải may đo cùng S.T Tailor"],
  [galleryRoute, "Gallery.html", "Bespoke Tailoring Gallery in HCMC | S.T Tailor", "Explore fifteen photo albums from S.T Tailor in Ho Chi Minh City, covering bespoke garments, Vietnamese silk, jacket construction, fittings and stagewear.", galleryHeroImage, galleryHeroAlt],
  [fittingFilmRoute, "FittingFilm.html", "A Fitting in Motion | S.T Tailor Film", galleryFilm.description, galleryFilm.poster, "Client trying on a long black skirt at S.T Tailor | Khách thử chân váy đen dài tại S.T Tailor"],
  ["/bang-gia/", "Pricing.html", "Bespoke Suit & Tailoring Prices in HCMC | S.T Tailor", "Compare starting prices in VND for bespoke suits, wedding suits, blazers, trousers and shirts, and see how alterations are quoted in Ho Chi Minh City.", "/media/2026/09/st-tailor-navy-double-breasted-front.jpeg", "Navy double-breasted suit by S.T Tailor | Suit xanh navy hai hàng khuy do S.T Tailor may"],
  [paymentMethodsRoute, "Payment.html", "Payment Methods & Card Guides | S.T Tailor HCMC", "See accepted cards, VND cash, bank transfer and QR at S.T Tailor. Read step-by-step guides for Visa, Mastercard, Apple Pay, Samsung Wallet and Google Wallet.", "/media/2026/06/store-sttailor-2.webp", "S.T Tailor showroom in Ho Chi Minh City | Showroom S.T Tailor tại Thành phố Hồ Chí Minh"],
  ["/lien-he/", "Contact.html", "Visit S.T Tailor in Tan Dinh | Contact & Directions", "Visit S.T Tailor at 1st Floor, 258 Le Thanh Ton, Tan Dinh Ward, Ho Chi Minh City. Get directions, check hours or book a private tailoring consultation.", "/media/2026/06/store-sttailor-1.webp", "S.T Tailor showroom at 258 Le Thanh Ton | Showroom S.T Tailor tại 258 Lê Thánh Tôn"],
  ["/cam-nang-may-do/", "GuideHub.html", "Tailoring Guide in HCMC | S.T Tailor", "Read practical bilingual guidance from S.T Tailor on choosing cloth, fittings, alterations and caring for tailored garments in Ho Chi Minh City.", "/media/2026/09/fabric-focus-swatch-books.jpg", "Tailoring cloth swatches at S.T Tailor | Mẫu vải may đo tại S.T Tailor"],
  ["/chon-vai-may-do/", "GuideCloth.html", "How to Choose Suit Fabric in HCMC | S.T Tailor", "Choose suit and formalwear cloth by occasion, climate, drape and care with practical bilingual guidance from S.T Tailor in Ho Chi Minh City.", "/media/2026/09/st-tailor-gallery-canonico-cloth-books.jpg", "Vitale Barberis Canonico cloth books at S.T Tailor | Sổ mẫu vải Vitale Barberis Canonico tại S.T Tailor"],
  ["/quy-trinh-thu-do/", "GuideFitting.html", "Bespoke Fittings in Ho Chi Minh City | S.T Tailor", "See what to bring to a bespoke fitting in Ho Chi Minh City, how S.T Tailor checks fit as you move, and when to allow time for adjustments.", "/media/2026/09/st-tailor-client-measurement-session.jpg", "Tailor measuring a client during a fitting at S.T Tailor | Thợ may lấy số đo khách trong buổi thử đồ tại S.T Tailor"],
  ["/chinh-sua-trang-phuc/", "GuideAlterations.html", "Clothing Alterations in HCMC | S.T Tailor Guide", "Learn what S.T Tailor assesses before altering trouser hems, waists, jacket sleeves and garment repairs in central Ho Chi Minh City.", "/media/2026/09/st-tailor-gallery-duk-9926.jpg", "Dark tailored trousers folded to show the inside waistband | Quần tây tối màu gấp để thấy mặt trong cạp quần"],
  ["/bao-quan-giat-la/", "GuideCare.html", "Suit Care & Garment Cleaning Guide | S.T Tailor", "Learn how to air, brush, wash, press, store and pack tailored garments. Find out when to use a professional cleaner or ask S.T Tailor for a minor repair.", "/media/2026/09/st-tailor-gallery-jacket-lining-mannequin.jpg", "Tailored jacket lining and construction at S.T Tailor | Lớp lót và kết cấu áo khoác may đo tại S.T Tailor"],
  [clientCareHubRoute, "ClientCare.html", "Client Care for Bespoke Orders | S.T Tailor", "Find out how to pay for, collect, care for or raise a concern about a tailored garment from S.T Tailor in Ho Chi Minh City.", "/media/2026/06/store-sttailor-2.webp", "S.T Tailor showroom for garment collection and aftercare | Showroom S.T Tailor, nơi nhận và chăm sóc trang phục"],
  ["/doi-tra-hoan-tien/", "Returns.html", "Returns & Refunds for Tailored Garments | S.T Tailor", "Read S.T Tailor's bilingual returns and refunds policy for made-to-measure garments, alterations, order concerns, cancellations and refunds.", "/media/2026/09/fabric-focus-cloth-books.jpg", "Cloth books for tailoring orders at S.T Tailor | Sổ mẫu vải dùng khi đặt may tại S.T Tailor"],
  ["/chinh-sach-van-chuyen/", "Shipping.html", "Shipping & Delivery for Tailored Garments | S.T Tailor", "Explore S.T Tailor's bilingual delivery options for showroom collection, Ho Chi Minh City couriers, Vietnam shipping and international dispatch.", "/media/2026/06/store-sttailor-2.webp", "S.T Tailor showroom for garment collection and handover | Showroom S.T Tailor, nơi bàn giao và nhận trang phục"],
  ["/dieu-khoan-dieu-kien/", "Terms.html", "Terms & Conditions for Tailoring Orders | S.T Tailor", "Review S.T Tailor's bilingual order terms covering quotations, bespoke fittings, payments, delivery, changes and consumer rights in Vietnam.", "/media/2026/09/fabric-focus-cloth-books.jpg", "S.T Tailor cloth selection for bespoke orders | Bộ mẫu vải đặt may riêng của S.T Tailor"],
  ["/chinh-sach-bao-mat/", "Privacy.html", "Privacy Policy & Client Data | S.T Tailor", "Learn how S.T Tailor handles enquiries, measurements, order details and website analytics, with bilingual privacy information and contact options.", "/media/2026/06/store-sttailor-1.webp", "S.T Tailor showroom in Ho Chi Minh City | Showroom S.T Tailor tại Thành phố Hồ Chí Minh"],
  ...[...tailoringPages, ...showcasePages].map(({ route, source, title, description, image, imageAlt }) => [route, source, title, description, image, imageAlt])
];

const primaryNavigation = [
  ["/gioi-thieu/", "About", "Giới thiệu"],
  ["/dich-vu/", "Services", "Dịch vụ"],
  ["/gallery/", "Gallery", "Thư viện ảnh"],
  ["/bang-gia/", "Pricing", "Bảng giá"],
  ["/lien-he/", "Contact", "Liên hệ"]
];

const guideRoutes = [
  ["/chon-vai-may-do/", "Choosing cloth", "Chọn vải may đo"],
  ["/quy-trinh-thu-do/", "The fitting process", "Quy trình thử đồ"],
  ["/chinh-sua-trang-phuc/", "Clothing alterations", "Chỉnh sửa trang phục"],
  ["/bao-quan-giat-la/", "Garment care and cleaning", "Bảo quản và giặt là"],
  ...tailoringPages.filter(({ route, source }) => source.startsWith("Guide") &&
    ![clientCareHubRoute, paymentMethodsRoute, "/lien-he/"].some((prefix) => route.startsWith(prefix)))
    .map(({ route, labels }) => [route, ...labels])
];
const guideDirectory = [
  ["Cloth and materials", "Chất liệu và chọn vải", "/chon-vai-may-do/"],
  ["Fittings and alterations", "Thử đồ và chỉnh sửa", "/quy-trinh-thu-do/", "/chinh-sua-trang-phuc/"],
  ["Garment care", "Bảo quản trang phục", "/bao-quan-giat-la/"],
  ["Garment details and styling", "Chi tiết trang phục và cách phối", "/cam-nang-may-do/"]
].map(([english, vietnamese, ...prefixes]) => [english, vietnamese, guideRoutes
  .map(([href]) => href)
  .filter((href) => prefixes.some((prefix) => href.startsWith(prefix)))
]);
const serviceRoutes = tailoringPages.filter(({ source }) => source.startsWith("Service"));
const usesGuideLayout = (file) => file.startsWith("Guide") || serviceRoutes.some(({ source }) => source === file);
const serviceCatalog = [
  ...serviceRoutes,
  { route: "/chinh-sua-trang-phuc/", labels: ["Clothing alterations", "Chỉnh sửa trang phục"] },
  { route: "/chon-vai-may-do/", labels: ["Cloth consultation", "Tư vấn chọn vải"] }
];
const policyRoutes = [paymentMethodsRoute, "/doi-tra-hoan-tien/", "/chinh-sach-van-chuyen/", "/dieu-khoan-dieu-kien/", "/chinh-sach-bao-mat/"];
const clientCareGuides = tailoringPages.filter(({ route }) => route.startsWith(clientCareHubRoute));
const showroomGuides = tailoringPages.filter(({ route }) => route.startsWith("/lien-he/"));

const pageLabels = new Map([
  ["/", ["Home", "Trang chủ"]],
  ...primaryNavigation.map(([route, ...labels]) => [route, labels]),
  ...guideRoutes.map(([route, ...labels]) => [route, labels]),
  ...serviceRoutes.map(({ route, labels }) => [route, labels]),
  ...clientCareGuides.map(({ route, labels }) => [route, labels]),
  ...showroomGuides.map(({ route, labels }) => [route, labels]),
  ...galleryAlbums.map(({ route, labels }) => [route, labels]),
  ...showcasePages.map(({ route, labels }) => [route, labels]),
  [fittingFilmRoute, ["A fitting in motion", "Thử phom qua chuyển động"]],
  [paymentMethodsRoute, ["Payment methods", "Phương thức thanh toán"]],
  ...paymentGuides.map(({ route, labels }) => [route, labels]),
  [clientCareHubRoute, ["Client Care overview", "Thông tin chăm sóc khách hàng"]],
  ["/cam-nang-may-do/", ["Tailoring guide", "Cẩm nang may đo"]],
  ["/doi-tra-hoan-tien/", ["Returns and refunds", "Đổi trả và hoàn tiền"]],
  ["/chinh-sach-van-chuyen/", ["Shipping and delivery", "Vận chuyển và giao nhận"]],
  ["/dieu-khoan-dieu-kien/", ["Terms and conditions", "Điều khoản và điều kiện"]],
  ["/chinh-sach-bao-mat/", ["Privacy policy", "Chính sách bảo mật"]]
]);

const vietnameseDescriptions = new Map([
  ["/", "S.T Tailor may đo suit, sơ mi, lễ phục và chỉnh sửa trang phục tại Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định, TP. Hồ Chí Minh. Có thể đặt lịch tư vấn riêng."],
  ["/gioi-thieu/", "Tìm hiểu về nhà may S.T Tailor, dịch vụ may đo và sửa đồ, vải Anh và Ý, lụa tơ tằm Việt Nam và các buổi thử riêng."],
  ["/dich-vu/", "Xem các dịch vụ may suit, sơ mi, lễ phục, trang phục nữ, thử đồ và chỉnh sửa trang phục ở trung tâm TP. Hồ Chí Minh."],
  ["/gallery/", "Xem ảnh chất liệu, buổi thử đồ, suit, lễ phục, trang phục nữ, chi tiết đường may và không gian S.T Tailor."],
  ...galleryAlbums.map(({ route, descriptionVi }) => [route, descriptionVi]),
  [fittingFilmRoute, "Xem khách thử độ rủ và chuyển động của chân váy đen dài trong một buổi thử đồ tại S.T Tailor."],
  ["/bang-gia/", "Xem giá khởi điểm bằng VND cho suit, lễ phục cưới, blazer, quần tây và sơ mi may đo, cùng cách nhà may báo giá chỉnh sửa."],
  [paymentMethodsRoute, "Xem các cách thanh toán tại S.T Tailor và đọc hướng dẫn dùng thẻ Visa, Mastercard, Apple Pay, Samsung Wallet và Google Wallet."],
  ["/lien-he/", "Liên hệ qua điện thoại, email, Messenger, Zalo, Instagram hoặc WhatsApp để hẹn tư vấn may đo riêng."],
  ["/cam-nang-may-do/", "Đọc hướng dẫn song ngữ về chọn vải, thử đồ, chỉnh sửa và chăm sóc trang phục may đo."],
  ["/chon-vai-may-do/", "Chọn vải may suit và lễ phục theo dịp sử dụng, khí hậu, độ rủ và cách chăm sóc."],
  ["/quy-trinh-thu-do/", "Thử đồ may đo tại TP. Hồ Chí Minh. Xem nên mang gì, cách kiểm tra phom khi đứng, ngồi và cử động, cùng thời điểm thử lại trước khi nhận trang phục."],
  ["/chinh-sua-trang-phuc/", "Tìm hiểu nhà may kiểm tra những gì trước khi sửa lai quần, cạp quần, tay áo khoác hoặc xử lý các hư hỏng trên trang phục."],
  ["/bao-quan-giat-la/", "Xem cách hong, chải, giặt, là, cất giữ và mang trang phục may đo khi đi xa. Tìm hiểu khi nào cần giặt chuyên nghiệp hoặc mang đến S.T Tailor sửa nhỏ."],
  [clientCareHubRoute, "Tìm thông tin về thanh toán, nhận và bảo quản đồ may đo, cùng cách trao đổi với nhà may khi cần hỗ trợ."],
  ["/doi-tra-hoan-tien/", "Đọc chính sách đổi trả và hoàn tiền đối với đồ may đo, dịch vụ sửa đồ, vấn đề phát sinh và yêu cầu hủy đơn."],
  ["/chinh-sach-van-chuyen/", "Xem các lựa chọn nhận đồ tại nhà may, giao nội thành TP. Hồ Chí Minh, gửi trong nước và gửi quốc tế."],
  ["/dieu-khoan-dieu-kien/", "Xem điều khoản về báo giá, thử đồ, thanh toán, giao nhận, thay đổi đơn và quyền của người tiêu dùng tại Việt Nam."],
  ["/chinh-sach-bao-mat/", "Tìm hiểu cách S.T Tailor xử lý yêu cầu tư vấn, số đo, thông tin đơn hàng và dữ liệu phân tích website, cùng cách liên hệ về quyền riêng tư."],
  ["/san-pham/", "Xem từng nhóm trang phục S.T Tailor đã hoàn thiện, từ suit và áo khoác dự tiệc đến trang phục nữ, sơ mi và quần tây."],
  ["/du-an/", "Xem các buổi thử đồ, trang phục đặt may đã hoàn thiện và dự án hợp tác với ca sĩ Niña Campos tại TP. Hồ Chí Minh."],
  ...tailoringPages.map(({ route, descriptionVi }) => [route, descriptionVi])
]);
const showcaseSummaries = new Map(showcaseEntries.map(({ route, summary }) => [route, summary]));
function bilingualPageDescriptions(route, description) {
  const [english, vietnamese] = showcaseSummaries.get(route) ?? [description, vietnameseDescriptions.get(route)];
  if (!english?.trim() || !vietnamese?.trim()) throw new Error(`Missing a bilingual summary for ${route}`);
  return [english, vietnamese];
}

function breadcrumbTrail(route) {
  if (route === "/") return [];
  const trail = ["/"];
  if (serviceRoutes.some((page) => page.route === route)) trail.push("/dich-vu/");
  if (guideRoutes.some(([guideRoute]) => guideRoute === route)) trail.push("/cam-nang-may-do/");
  if (policyRoutes.includes(route) || route.startsWith(paymentMethodsRoute)) trail.push(clientCareHubRoute);
  if (route === fittingFilmRoute) trail.push("/gallery/");
  let ancestor = "/";
  for (const segment of route.slice(1, -1).split("/").slice(0, -1)) {
    ancestor += `${segment}/`;
    if (pageLabels.has(ancestor) && !trail.includes(ancestor)) trail.push(ancestor);
  }
  trail.push(route);
  return trail.map((href) => {
    const [english, vietnamese] = pageLabels.get(href);
    return { href, english, vietnamese };
  });
}

function breadcrumbNavigation(trail) {
  if (!trail.length) return "";
  const items = trail.map(({ href, english, vietnamese }, index) => {
    const label = `<span>${english}</span><span lang="vi">${vietnamese}</span>`;
    return index === trail.length - 1
      ? `<li><span class="st-breadcrumb__current" aria-current="page">${label}</span></li>`
      : `<li><a href="${href}">${label}</a></li>`;
  });
  const trailClass = trail.length > 3 ? ' class="st-breadcrumb__trail--deep"' : "";
  return `<nav class="st-breadcrumb" aria-label="Breadcrumb | Đường dẫn trang"><ol${trailClass}>${items.join("")}</ol></nav>`;
}

function showcaseHubLinks() {
  return `<nav class="st-showcase__shell st-showcase__links st-showcase__links--discovery" aria-label="Finished work | Trang phục và dự án">
    ${showcaseHubs.map(({ route, labels: [english, vietnamese] }) => `<a class="st-showcase__action" href="${route}">${english}<span lang="vi">${vietnamese}</span></a>`).join("\n    ")}
  </nav>`;
}

function editorialPhoto([file, english, vietnamese]) {
  return `<figure>
    <img src="${photoSource(file)}" alt="${english} | ${vietnamese}" loading="lazy" decoding="async">
    <figcaption aria-hidden="true">${english}<span lang="vi">${vietnamese}</span></figcaption>
  </figure>`;
}

function photoCollectionSection({ id, labels, photos }, { heading = labels, heroImage, intro } = {}) {
  const views = photos.filter(([file]) => photoSource(file) !== heroImage);
  if (!views.length) return "";
  return `<section class="st-showcase__shell st-showcase__story" id="${id}" aria-labelledby="${id}-title">
    <h2 id="${id}-title">${heading[0]}<span lang="vi">${heading[1]}</span></h2>
    ${intro ? `<p class="st-showcase__story-intro">${intro[0]}<span lang="vi">${intro[1]}</span></p>` : ""}
    <div class="st-showcase__photo-grid">${views.map(editorialPhoto).join("\n")}</div>
  </section>`;
}

function photoStoryBody(page) {
  const sections = page.details.map(([title, titleVi, copy, copyVi]) => `<section class="st-showcase__section">
    <h2>${title}<span lang="vi">${titleVi}</span></h2>
    <p>${copy}<span lang="vi">${copyVi}</span></p>
  </section>`);
  const collections = page.collections.map((collection) => photoCollectionSection(collection, {
    heroImage: page.image,
    heading: page.photoCollectionHeading ?? (page.collections.length === 1 ? ["Other views", "Các góc nhìn khác"] : collection.labels)
  }));
  const galleryLinks = page.collections.map(({ id, album, labels: [english, vietnamese] }) => [
    `${galleryAlbumRoute(album)}#${id}`,
    page.collections.length === 1
      ? ["View this series in the Gallery", "Xem bộ ảnh trong thư viện"]
      : [`Gallery · ${english}`, `Thư viện ảnh · ${vietnamese}`]
  ]);
  const childRoutes = showcaseEntries.filter(({ route }) => route.replace(/[^/]+\/$/, "") === page.route)
    .map(({ route }) => route);
  const relatedRoutes = new Set([...childRoutes, ...page.related]);
  const related = [...galleryLinks, ...Array.from(relatedRoutes, (href) => [href, pageLabels.get(href)])];
  return `<div class="st-showcase__shell st-showcase__details">${sections.join("\n")}</div>
    ${collections.join("\n")}
    <nav class="st-showcase__shell st-showcase__links" aria-label="Related work and guidance | Trang phục và cẩm nang liên quan">
      ${related.map(([href, [english, vietnamese]]) => `<a class="st-showcase__action" href="${href}">${english}<span lang="vi">${vietnamese}</span></a>`).join("\n")}
    </nav>`;
}

function transformShowcase(page, html) {
  const { route, labels: [english, vietnamese], heading = english, image, imageAlt, summary, sections, heroCaption } = page;
  if (!summary) {
    const cardHeading = sections ? "h3" : "h2";
    // The directory and section links precede these cards. Reserve the high
    // priority preload for a visible hero on individual garment pages.
    const cards = showcaseItemsFor(route).map(({ route: href, labels: [title, translation], summary: [copy, copyVi], image: src, imageAlt: alt, thumbnail, section }, index) => ({
      section,
      markup: `<article class="st-showcase-card">
      <img class="st-showcase-card__photo" src="${thumbnail ?? src}" alt="${thumbnail ? xmlEscape(galleryPhotoAlt(thumbnail.slice("/media/".length))) : alt}" loading="lazy">
      <div class="st-showcase-card__copy">
        <${cardHeading} id="st-showcase-item-${index + 1}">${title}<span lang="vi">${translation}</span></${cardHeading}>
        <p>${copy}<span lang="vi">${copyVi}</span></p>
        <a class="st-showcase__action" href="${href}" id="st-showcase-action-${index + 1}" aria-labelledby="st-showcase-action-${index + 1} st-showcase-item-${index + 1}">View details <span lang="vi">Xem chi tiết</span></a>
      </div>
    </article>`
    }));
    const rowCounts = (count) => [1, 2, 3].map((columns) => `--st-catalogue-rows-${columns}:${Math.ceil(count / columns)}`).join(";");
    const grid = (items) => `<div class="st-showcase__index" style="${rowCounts(items.length)}">${items.map(({ markup }) => markup).join("\n")}</div>`;
    // Six cards fill whole rows at each of the catalogue's three breakpoints.
    const batchSize = 6;
    const index = !sections ? grid(cards) : `
      ${collectionFinder(route)}
      <nav class="st-showcase__sections" aria-label="Explore collections | Xem các bộ sưu tập">
        ${sections.map(({ id, labels: [en, vi] }, index) => `<a class="st-showcase__action"${index === 0 ? ' id="st-showcase-browse"' : ""} href="#${id}">${en}<span lang="vi">${vi}</span></a>`).join("\n")}
      </nav>
      ${sections.map(({ id, labels: [en, vi] }) => {
        const items = cards.filter(({ section }) => section === id);
        const batches = Array.from({ length: Math.ceil(items.length / batchSize) }, (_, index) => grid(items.slice(index * batchSize, (index + 1) * batchSize)));
        return `<section class="st-showcase__group" aria-labelledby="${id}" style="${rowCounts(items.length)}">
        <h2 id="${id}" tabindex="-1">${en}<span lang="vi">${vi}</span></h2>
        ${batches.join("\n")}
        <a class="st-showcase__action st-showcase__index-return" href="#st-showcase-browse">Back to the collection index<span lang="vi">Về mục lục bộ sưu tập</span></a>
      </section>`;
      }).join("\n")}`;
    return html.replace("<!-- SHOWCASE_INDEX -->", `<div class="st-showcase__shell">${index}</div>`);
  }
  if (page.collections) html = html.replace("<!-- SHOWCASE_STORY -->", photoStoryBody(page));
  if (page.photoCollection) {
    html = html.replace("<!-- SHOWCASE_COLLECTION -->", photoCollectionSection(page.photoCollection, {
      heroImage: image,
      heading: page.photoCollectionHeading
    }));
  }
  const archive = archiveViews.get(route);
  if (archive) {
    const links = findElementByClass(html, "nav", "st-showcase__links");
    if (!links) throw new Error(`Archive photographs need a related-work section on ${route}`);
    const photos = archive.photos.map((file) => {
      const asset = `2026/${file}`;
      return [`/media/${asset}`, ...galleryPhotoAlt(asset).split(" | ")];
    });
    const section = photoCollectionSection({ id: "archive-photographs", labels: archive.labels, photos },
      { heroImage: image, intro: archive.intro });
    html = html.slice(0, links.start) + section + "\n    " + html.slice(links.start);
  }
  const caption = heroCaption ? `<figcaption>${heroCaption[0]}<span lang="vi">${heroCaption[1]}</span></figcaption>` : "";
  return html.replace("<!-- SHOWCASE_HERO -->", `<header class="st-showcase__hero">
    <div class="st-showcase__shell st-showcase__hero-grid">
      <div class="st-showcase__lead">
        <h1 id="st-showcase-title">${heading}<span lang="vi">${vietnamese}</span></h1>
        <a class="st-showcase__action st-showcase__action--primary" href="/lien-he/">Arrange a consultation<span lang="vi">Đặt lịch tư vấn</span></a>
      </div>
      <figure class="st-showcase__portrait"><img class="st-showcase__hero-image" src="${image}" alt="${imageAlt}" loading="eager" fetchpriority="high">${caption}</figure>
      ${bilingualProse(`<p class="st-showcase__hero-intro">${summary[0]}<span lang="vi">${summary[1]}</span></p>`)}
    </div>
  </header>`);
}

function readSource(file) {
  return readFileSync(path.join(sourceRoot, file), "utf8")
    // Git can check out the preserved .txt fragments with Windows line endings.
    .replace(/\r\n?/g, "\n")
    .replaceAll("https://sttailor.com/wp-content/uploads/", "/media/")
    .replaceAll("https://sttailor.com/", "/")
    .replace(/https:\/\/(?:cdn\.simpleicons\.org|api\.iconify\.design)\/[^"'\s<>]+/g, (url) => {
      if (!iconPaths[url]) throw new Error(`Unmapped remote icon in ${file}: ${url}`);
      return iconPaths[url];
    });
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function elementRange(html, match) {
  const tag = /^<([a-z0-9-]+)/i.exec(match[0])?.[1];
  if (!tag) throw new Error("Could not determine element tag while transforming a WordPress fragment.");
  const matcher = new RegExp(`<\\/?${escapeRegex(tag)}\\b[^>]*>`, "gi");
  matcher.lastIndex = match.index;
  let depth = 0;
  for (let token = matcher.exec(html); token; token = matcher.exec(html)) {
    if (token[0].startsWith("</")) depth -= 1;
    else if (!token[0].endsWith("/>")) depth += 1;
    if (depth === 0) return { start: match.index, closeStart: token.index, end: matcher.lastIndex };
  }
  throw new Error(`Could not find closing </${tag}> while transforming a WordPress fragment.`);
}

function findElementByClass(html, tag, className) {
  const quotedClass = `class=(['"])`;
  const matcher = new RegExp(`<${tag}\\b(?=[^>]*${quotedClass}[^'"]*\\b${escapeRegex(className)}\\b[^'"]*\\1)[^>]*>`, "i");
  const match = matcher.exec(html);
  return match ? elementRange(html, match) : null;
}

function findElementById(html, tag, id) {
  const matcher = new RegExp(`<${tag}\\b(?=[^>]*\\bid=(['"])${escapeRegex(id)}\\1)[^>]*>`, "i");
  const match = matcher.exec(html);
  return match ? elementRange(html, match) : null;
}

function removeElementByClass(html, tag, className) {
  const range = findElementByClass(html, tag, className);
  return range ? `${html.slice(0, range.start)}${html.slice(range.end)}` : html;
}

function removeElementById(html, tag, id) {
  const range = findElementById(html, tag, id);
  return range ? `${html.slice(0, range.start)}${html.slice(range.end)}` : html;
}

function bilingualProse(markup) {
  return markup.replace(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g, (paragraph, content) => {
    const pair = /^([\s\S]+?)<span lang="vi">([\s\S]+)<\/span>\s*$/.exec(content);
    const opening = paragraph.slice(0, paragraph.indexOf(">"));
    if (!pair || /class="[^"]*(?:kicker|eyebrow|st-prose-pair)/.test(opening)) return paragraph;
    const english = pair[1].trim().replace(/<br\s*\/?\s*>$/i, "").trim();
    const attributes = opening.includes(' class="')
      ? opening.replace(/ class="([^"]+)"/, ' class="$1 st-prose-pair"')
      : opening + ' class="st-prose-pair"';
    return `${attributes}><span lang="en">${english}</span><span lang="vi">${pair[2]}</span></p>`;
  });
}

function separateVietnameseText(markup) {
  // Text extractors can concatenate inline translations even when CSS separates them.
  return markup.replace(/([^\s>]|<\/(?:a|b|em|i|small|span|strong)>)(<(?:b|em|small|span)\b[^>]*\slang="vi"[^>]*>)(?=\S)/gi, "$1 $2");
}

function showcaseDetailsProse(markup) {
  const adjacentTranslations = /<p(?: lang="en")?>((?:(?!<\/p>)[\s\S])*)<\/p>\s*<p lang="vi">((?:(?!<\/p>)[\s\S])*)<\/p>/g;
  return bilingualProse(markup.replace(adjacentTranslations, '<p>$1<span lang="vi">$2</span></p>'));
}

function layoutEditorialCopy(html) {
  // These English and Vietnamese labels occupy separate lines. Keep
  // slashes inside either label, including numbered section titles.
  const stackedLabels = (markup) => markup.replace(/<span lang="vi">\s*\/\s*/g, '<span lang="vi">');
  const regions = [
    ["div", "st-home-editorial__intro"],
    ["div", "st-about-hero__details"],
    ["header", "st-lux-provenance__intro"],
    ["header", "st-cloth-heritage__head"],
    ["header", "st-about-discovery__head"],
    ["header", "st-tripadvisor__copy"],
    ["header", "st-service-commission-map__head"],
    ["header", "st-bespoke-process__head"],
    ["aside", "st-service-booking"],
    ["p", "st-guide-kicker", stackedLabels],
    ["nav", "st-guide-next", stackedLabels],
    ["aside", "st-guide-cta--visit"],
    ["aside", "st-guide-cta", (markup) => markup.replace(
      /(<a\b[^>]*>[^<]*?)(?:<span class="st-label-separator" aria-hidden="true">\/<\/span>\s*)?<span lang="vi">\s*\/?\s*/,
      '$1<span lang="vi">'
    )],
    ["div", "st-gallery-hero__summary"],
    ["header", "st-gallery-numpad__heading"],
    ["header", "st-contact-details-heading"],
    ["div", "st-contact-heading"],
    ["header", "st-client-care__header"],
    ["div", "stpr-priceboard__head"],
    ["div", "st-fitting-film__details"],
    ["header", "st-showcase__collection"],
    ["div", "st-showcase__details", showcaseDetailsProse],
    ["p", "st-showcase__story-intro"],
    ["section", "st-payment-methods"]
  ];
  for (const [tag, name, format = bilingualProse] of regions) {
    let cursor = 0;
    for (let range = findElementByClass(html, tag, name); range; range = findElementByClass(html.slice(cursor), tag, name)) {
      const start = cursor + range.start;
      const end = cursor + range.end;
      const replacement = format(html.slice(start, end));
      html = html.slice(0, start) + replacement + html.slice(end);
      cursor = start + replacement.length;
    }
  }
  const heroCopy = /(<div class="st-guide-hero__copy">)([\s\S]*?)(<\/div>\s*)(?=<figure class="st-guide-hero__media(?:\s[^"]*)?")/;
  if (!html.includes("st-guide-hero__intro")) {
    html = html.replace(heroCopy, (whole, opening, copy, closing) => {
      const intro = copy.match(/<p(?: class="st-suit-fit__intro")?>[\s\S]*?<\/p>/)?.[0];
      if (!intro) return whole;
      const prose = bilingualProse(intro).replace('st-prose-pair"', 'st-prose-pair st-guide-hero__intro"');
      if (prose === intro) return whole;
      return opening + copy.replace(intro, "") + closing + prose + "\n      ";
    });
  }
  // Add a visual divider between the languages in longer guide passages.
  const guidePair = /(<div class="st-guide-bilingual")>([\s\S]*?)<\/div>/g;
  const languageParagraph = /<p lang="(?:en|vi)">([\s\S]*?)<\/p>/g;
  return html.replace(guidePair, (block, opening, paragraphs) => {
    const long = [...paragraphs.matchAll(languageParagraph)].some(([, text]) => text.replace(/<[^>]*>/g, "").trim().length >= 360);
    return long ? `${opening} data-long-prose>${paragraphs}</div>` : block;
  });
}

function replaceVisibleAtelier(html) {
  return html
    .replaceAll("THE ATELIER, IN FULL", "S.T TAILOR, IN FULL")
    .replaceAll("THE ATELIER LEDGER", "S.T TAILOR PRICING")
    .replaceAll("THE ATELIER GALLERY", "S.T TAILOR GALLERY")
    .replaceAll("ATELIER GALLERY", "TAILORING GALLERY")
    .replaceAll("FOLLOW THE ATELIER", "FOLLOW S.T TAILOR")
    .replaceAll("KẾT NỐI CÙNG ATELIER", "KẾT NỐI CÙNG S.T TAILOR")
    .replaceAll("SỔ BÁO GIÁ ATELIER", "SỔ BÁO GIÁ MAY ĐO")
    .replaceAll("THƯ VIỆN ATELIER", "THƯ VIỆN MAY ĐO")
    .replaceAll("không gian atelier", "không gian may đo")
    .replaceAll("Gặp gỡ atelier", "Gặp gỡ S.T Tailor")
    .replaceAll("Meet the atelier", "Meet S.T Tailor")
    .replaceAll("About the atelier", "About S.T Tailor")
    .replaceAll("contacting the atelier", "contacting S.T Tailor")
    .replaceAll("at the atelier", "at S.T Tailor")
    .replaceAll("in the atelier", "at S.T Tailor")
    .replaceAll("tại atelier", "tại S.T Tailor")
    .replaceAll("The atelier archive", "The S.T Tailor archive")
    .replaceAll("Khoảnh khắc từ atelier", "Khoảnh khắc tại nhà may")
    .replaceAll("tại tiệm", "tại nhà may")
    .replaceAll("TIÊU CHUẨN CỦA ATELIER", "TIÊU CHUẨN MAY ĐO");
}

function transformHome(html) {
  html = html.replace('Bespoke tailoring in Ho Chi Minh City<span lang="vi">', 'Bespoke tailoring in <span class="st-home-v6__city">Ho Chi Minh City</span><span lang="vi">');
  html = removeElementByClass(html, "nav", "st-home-v6__routes");
  html = removeElementByClass(html, "section", "st-home-v6__gallery");
  const destinations = [
    ["/gioi-thieu/", "2026/09/fabric-focus-cloth-books.jpg", "Tailoring cloth books and grey swatches at S.T Tailor", "Sổ mẫu vải may đo và các mẫu vải xám tại S.T Tailor", "Cloth &amp; craft", "Chất liệu và tay nghề", "Meet the team and explore Vietnamese silk and European cloth, including wool from Vitale Barberis Canonico.", "Gặp gỡ đội ngũ nhà may và tìm hiểu lụa Việt Nam cùng vải châu Âu, trong đó có vải len Vitale Barberis Canonico."],
    ["/dich-vu/", "2026/09/st-tailor-client-fitted-suit.jpg", "Client extending his arms during a fitting in a black suit and gold shirt", "Khách dang hai tay khi thử suit đen phối sơ mi vàng tại S.T Tailor", "Tailoring services", "Dịch vụ may đo", "Choose a suit or formalwear for your occasion, or bring a favourite garment for alterations.", "Chọn suit hay lễ phục cho dịp sắp tới, hoặc mang đến bộ đồ bạn yêu thích để chỉnh sửa."],
    ["/gallery/", "2026/06/store-sttailor-4.webp", "S.T Tailor showroom lounge and display shelving", "Góc tiếp khách và kệ trưng bày trong showroom S.T Tailor", "The gallery", "Thư viện ảnh", "Compare lapels, cuffs and shoulder lines in photographs from the first fitting to the finished suit.", "Xem cận cảnh ve áo, cổ tay và đường vai qua ảnh thử đồ và trang phục đã hoàn thiện."],
    ["/bang-gia/", "2026/09/st-tailor-navy-double-breasted-front.jpeg", "Navy double-breasted jacket with flap pockets over a white shirt on a dress form", "Áo khoác navy hai hàng khuy, túi nắp, phối sơ mi trắng trên ma-nơ-canh", "Starting prices", "Giá khởi điểm", "Compare starting prices before discussing cloth and design.", "Tham khảo giá khởi điểm trước khi trao đổi về chất liệu và thiết kế."],
    ["/lien-he/", "2026/09/st-tailor-client-private-consultation.jpg", "Private tailoring consultation with two clients at the S.T Tailor showroom", "Buổi tư vấn may đo riêng cho hai khách tại showroom S.T Tailor", "Book a consultation", "Đặt lịch tư vấn", "Tell us what you need and when you’ll wear it so we can plan the fittings with you.", "Cho chúng tôi biết bạn cần may gì và dự định mặc khi nào để cùng sắp xếp các buổi thử đồ."]
  ];
  const editorial = `
  <section class="st-home-editorial" aria-labelledby="st-home-editorial-title">
    <div class="st-home-editorial__intro">
      <h2 id="st-home-editorial-title">Explore S.T Tailor <span lang="vi">Khám phá S.T Tailor</span></h2>
      <p>We make suits, shirts and formalwear for men and women and alter garments you already own. At our Tân Định showroom, we help you choose cloth, check the fit as you move and review the finish with you before collection.<span lang="vi">S.T Tailor may đo suit, sơ mi và lễ phục cho nam và nữ, đồng thời nhận chỉnh sửa trang phục có sẵn. Tại nhà may ở phường Tân Định, chúng tôi cùng bạn chọn vải, kiểm tra độ vừa vặn khi cử động và xem lại các chi tiết hoàn thiện trước khi nhận đồ.</span></p>
    </div>
    <div class="st-home-editorial__grid">
      ${destinations.map(([href, path, alt, altVi, name, nameVi, description, descriptionVi], index) => `<article class="st-home-editorial__frame">
        <img class="st-home-editorial__photo" src="/media/${path}" alt="${xmlEscape(`${alt} | ${altVi}`)}" loading="lazy" decoding="async">
        <div class="st-home-editorial__copy">
          <a class="st-home-editorial__link" href="${href}" aria-describedby="st-home-description-${index + 1}">${name} <span lang="vi">${nameVi}</span></a>
          <p id="st-home-description-${index + 1}">${description}<span lang="vi">${descriptionVi}</span></p>
        </div>
      </article>`).join("\n")}
    </div>
  </section>`;
  const featuredWork = `
  <section class="st-home-work" aria-labelledby="st-home-work-title">
    <h2 id="st-home-work-title">Silk garments and conference tailoring<span lang="vi">Trang phục lụa và may đo cho hội nghị</span></h2>
    <div class="st-home-work__grid">
      <article>
        <h3>Vietnamese mulberry silk<span lang="vi">Lụa tơ tằm dâu Việt Nam</span></h3>
        <p>See how the collarless ivory jacket sits over a sheer crossing layer, and how the narrow welt pockets keep the front smooth. Our silk producer has more than 35 years of experience working with mulberry silk.<span lang="vi">Khám phá cách áo khoác không cổ màu ngà phối với lớp áo mỏng vắt chéo, cùng hai túi viền hẹp giữ thân trước phẳng gọn. Đơn vị cung cấp lụa cho nhà may có hơn 35 năm kinh nghiệm sản xuất lụa tơ tằm dâu.</span></p>
        <a class="st-showcase__action" href="${pureSilkCollection.route}">${pureSilkCollection.labels[0]}<span lang="vi">${pureSilkCollection.labels[1]}</span></a>
      </article>
      <article>
        <h3>Tailoring for international clients<span lang="vi">May đo cho khách quốc tế</span></h3>
        <p>We have made formalwear for guests at ASEAN meetings and at national and government conferences in Vietnam. If you’re visiting Ho Chi Minh City, share your travel dates so we can plan fittings around your stay.<span lang="vi">S.T Tailor từng may lễ phục cho khách dự hội nghị ASEAN, hội nghị cấp quốc gia và hội nghị của Chính phủ tại Việt Nam. Nếu bạn sắp đến TP. Hồ Chí Minh, hãy cho chúng tôi biết ngày đến và ngày rời đi để sắp xếp các buổi thử đồ.</span></p>
        <a class="st-showcase__action" href="/du-an/khach-hang-quoc-te/">Plan a fitting during your visit<span lang="vi">Sắp xếp buổi thử đồ trong chuyến đi</span></a>
      </article>
    </div>
  </section>`;
  const guideStrip = `
  <a class="st-home-guide-strip" href="/cam-nang-may-do/">
    <strong>Cloth · fitting · alterations <small lang="vi">Chất liệu · thử đồ · chỉnh sửa</small></strong>
    <span>OPEN THE GUIDE <small lang="vi">XEM CẨM NANG</small><i aria-hidden="true">→</i></span>
  </a>`;
  return html.replace(/\s*<\/section>\s*$/, `${editorial}${featuredWork}${showcaseHubLinks()}${guideStrip}\n</section>`);
}

function showroomMapFrame(width, height, descriptionId) {
  const description = descriptionId ? ` aria-describedby="${descriptionId}"` : "";
  return `<iframe src="${xmlEscape(showroomMapEmbed)}" width="${width}" height="${height}" loading="lazy" fetchpriority="low" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="${showroomMapTitle}"${description}></iframe>`;
}

function transformFooter(html, route) {
  // Contact already shows the map in its main content. Its footer has no iframe to skip.
  if (route === "/lien-he/") html = removeElementByClass(html, "a", "st-skip-link");
  html = removeElementByClass(html, "div", "st-footer-v7__top")
    .replace('loading="eager"', 'loading="lazy"')
    .replaceAll('alt="" aria-hidden="true">', 'alt="" aria-hidden="true" width="20" height="20">')
    .replace(
      '<section class="st-footer-v7__about" aria-labelledby="st-footer-title">',
      '<section class="st-footer-v7__about" aria-labelledby="st-footer-title">\n        <a class="st-footer-v7__crest" href="/" aria-label="S.T Tailor home"><img src="/media/2026/09/logo-sttailor-1000x1024.png" alt="S.T Tailor" width="1000" height="1024" loading="lazy" decoding="async"></a>'
    );
  html = html
    .replaceAll("{{SHOWROOM_PLACE_URL}}", xmlEscape(showroomPlaceUrl))
    .replace("{{SHOWROOM_DIRECTIONS_URL}}", xmlEscape(showroomDirectionsUrl))
    .replace("<!-- SHOWROOM_MAP -->", route === "/lien-he/" ? "" : showroomMapFrame(330, 234, "st-footer-showroom-address"));
  return replaceVisibleAtelier(html);
}

function transformServices(html) {
  html = html.replace(' aria-labelledby="st-service-title"', "");
  for (const [tag, className] of [
    ["header", "st-service-hero"],
    ["section", "st-service-offerings"],
    ["section", "st-service-brief"],
    ["section", "st-service-process"],
    ["section", "st-service-house-standard"],
    ["section", "st-service-notes"],
    ["section", "st-service-gallery-redirect"],
    ["section", "st-service-commission-map__journey"]
  ]) html = removeElementByClass(html, tag, className);
  const bespokeProcess = `
  <section class="st-bespoke-process" aria-labelledby="st-bespoke-process-title">
    <div class="st-service-shell">
      <header class="st-bespoke-process__head st-motion st-motion-1">
        <p class="st-page-kicker">THE BESPOKE PROCESS <span lang="vi">QUY TRÌNH MAY ĐO</span></p>
        <h2 id="st-bespoke-process-title">From the first conversation to the final fitting<span lang="vi">Từ buổi tư vấn đầu tiên đến lần thử cuối</span></h2>
        <p>We start with where you’ll wear the garment. Each of the five stages gives you a chance to see how the cloth, cut and proportions work together before you take it home.<span lang="vi">Trước hết, nhà may muốn biết bạn sẽ mặc bộ đồ trong dịp nào. Qua năm bước, bạn sẽ thấy chất vải, đường cắt và tỷ lệ trang phục kết hợp với nhau ra sao trước khi nhận đồ.</span></p>
      </header>
      <ol class="st-bespoke-process__steps">
        <li class="st-motion st-motion-1"><span class="st-bespoke-process__number">01</span><div><h3>Private consultation<span lang="vi">Tư vấn riêng</span></h3><p>We begin with the occasion, your wardrobe and how the garment should feel in motion.<span lang="vi">Bắt đầu từ dịp sử dụng, tủ đồ và cảm giác bạn mong muốn khi vận động.</span></p></div></li>
        <li class="st-motion st-motion-2"><span class="st-bespoke-process__number">02</span><div><h3>Cloth &amp; design<span lang="vi">Chọn vải &amp; thiết kế</span></h3><p>Weight, drape, colour and construction are compared in person before the brief is confirmed.<span lang="vi">Trọng lượng, độ rũ, màu sắc và kết cấu được so sánh trực tiếp trước khi chốt phương án.</span></p></div></li>
        <li class="st-motion st-motion-3"><span class="st-bespoke-process__number">03</span><div><h3>Measure &amp; pattern<span lang="vi">Lấy số đo &amp; dựng phom</span></h3><p>Measurements, posture and proportion guide an individual pattern shaped around the wearer.<span lang="vi">Số đo, tư thế và tỷ lệ cơ thể định hướng bộ rập riêng dành cho người mặc.</span></p></div></li>
        <li class="st-motion st-motion-4"><span class="st-bespoke-process__number">04</span><div><h3>Fittings &amp; refinement<span lang="vi">Thử đồ &amp; tinh chỉnh</span></h3><p>Balance, comfort and movement are reviewed through fitting, then resolved in the finishing details.<span lang="vi">Độ cân đối, thoải mái và chuyển động được kiểm tra qua thử đồ rồi hoàn thiện ở từng chi tiết.</span></p></div></li>
        <li class="st-motion st-motion-5"><span class="st-bespoke-process__number">05</span><div><h3>Handover &amp; care<span lang="vi">Bàn giao &amp; chăm sóc</span></h3><p>The finished garment is inspected and pressed, with practical guidance for wearing and care.<span lang="vi">Trang phục được kiểm tra, là hoàn thiện và hướng dẫn sử dụng, bảo quản phù hợp.</span></p></div></li>
      </ol>
      <nav class="st-bespoke-process__actions" aria-label="Next steps / Bước tiếp theo">
        <a href="/lien-he/"><span>Arrange a consultation</span><span lang="vi">Đặt lịch tư vấn</span></a>
        <a href="/bang-gia/"><span>View starting prices</span><span lang="vi">Xem bảng giá</span></a>
        <a href="/cam-nang-may-do/"><span>Read the tailoring guide</span><span lang="vi">Xem cẩm nang may đo</span></a>
      </nav>
    </div>
  </section>`;
  html = html.replace('  <aside class="st-service-booking"', `${bespokeProcess}\n${showcaseHubLinks()}\n  <aside class="st-service-booking"`);
  return replaceVisibleAtelier(html);
}

function transformPricing(html) {
  html = removeElementByClass(html, "header", "stpr-hero")
    .replace(/<h2 id="stpr-priceboard-title">([\s\S]*?)<\/h2>/, '<h1 id="stpr-priceboard-title">$1</h1>');
  html = removeElementByClass(html, "section", "stpr-notes");
  html = removeElementByClass(html, "section", "stpr-cta");
  const gallerySuite = `
  <section class="st-pricing-gallery-suite" aria-labelledby="st-pricing-gallery-suite-title">
    <a class="st-pricing-gallery-suite__frame" href="/gallery/" aria-describedby="st-pricing-gallery-suite-description">
      <span class="st-pricing-gallery-suite__copy st-motion st-motion-1">
        <small>FROM CLOTH TO FINISH <span lang="vi">TỪ CHẤT LIỆU ĐẾN HOÀN THIỆN</span></small>
        <strong id="st-pricing-gallery-suite-title">Read the price. See the craft.<span lang="vi">Xem mức giá. Khám phá tay nghề.</span></strong>
        <span id="st-pricing-gallery-suite-description">VIEW THE GALLERY <b lang="vi">XEM THƯ VIỆN HÌNH ẢNH</b><i aria-hidden="true">→</i></span>
      </span>
      <span class="st-pricing-gallery-suite__media">
        <figure class="st-motion st-motion-2"><img src="/media/2026/09/st-tailor-gallery-canonico-cloth-books.jpg" alt="Vitale Barberis Canonico cloth books at S.T Tailor | Bộ mẫu vải Vitale Barberis Canonico tại S.T Tailor" loading="lazy" decoding="async"></figure>
        <figure class="st-motion st-motion-3"><img src="/media/2026/09/st-tailor-gallery-shoulder-lapel-detail.jpg" alt="Tailored grey jacket shoulder and lapel detail | Chi tiết vai và ve áo khoác xám may đo" width="1152" height="1440" loading="lazy" decoding="async"></figure>
      </span>
    </a>
  </section>`;
  html = html.replace(/\s*<\/section>\s*$/, `${gallerySuite}\n</section>`);
  return replaceVisibleAtelier(html);
}

function transformContact(html) {
  html = removeElementByClass(html, "section", "st-contact-hero")
    .replace("<!-- SHOWROOM_MAP -->", showroomMapFrame(600, 450, "st-showroom-map-note st-showroom-stairs"))
    .replaceAll("{{SHOWROOM_WALKING_URL}}", xmlEscape(showroomWalkingUrl))
    .replaceAll("{{SHOWROOM_TRANSIT_URL}}", xmlEscape(showroomTransitUrl))
    .replaceAll("{{SHOWROOM_MOTORBIKE_URL}}", xmlEscape(showroomMotorbikeUrl))
    .replaceAll("{{SHOWROOM_DRIVING_URL}}", xmlEscape(showroomDrivingUrl))
    .replaceAll("{{SHOWROOM_PLACE_URL}}", xmlEscape(showroomPlaceUrl))
    .replace("{{SHOWROOM_DIRECTIONS_URL}}", xmlEscape(showroomDirectionsUrl))
    .replace(/\s*<section class="st-contact-gallery-redirect"[\s\S]*?<\/section>/, "")
    .replace(/\s*<div class="st-contact-line small"><\/div>/, "")
    .replace(
      /<h2( id="st-contact-details-title">[\s\S]*?)<\/h2>/,
      "<h1$1</h1>"
    );
  const entrance = `<div class="st-showcase st-showcase--visit">
    ${photoCollectionSection(showroomEntrance, { intro: showroomEntrance.summary })}
    <nav class="st-showcase__shell st-showcase__links st-showcase__links--discovery" aria-label="Planning your showroom visit | Chuẩn bị ghé nhà may">
      <a class="st-showcase__action" href="/lien-he/loi-vao-nha-may/">Find the entrance at No. 258<span lang="vi">Tìm lối vào tại số 258</span></a>
      <a class="st-showcase__action" href="/cham-soc-khach-hang/chuan-bi-khi-can-ho-tro-di-lai/">Ask about access before you visit<span lang="vi">Trao đổi về việc đi lại trước khi ghé</span></a>
    </nav>
  </div>`;
  return replaceVisibleAtelier(html.replace("<!-- CONTACT_ENTRANCE -->", entrance));
}

const franceClientPhotos = [
  ["st-tailor-red-waistcoat-bouquet-back.jpg", "Red patterned waistcoat with a bouquet over the shoulder", "Áo ghi-lê đỏ họa tiết cùng bó hoa trên vai"],
  ["st-tailor-red-waistcoat-side-profile.jpg", "Side profile of the red waistcoat, white shirt and bouquet", "Góc nghiêng áo ghi-lê đỏ, sơ mi trắng và bó hoa"],
  ["st-tailor-red-waistcoat-full-length.jpg", "Back view of the red waistcoat and blue-grey trousers", "Áo ghi-lê đỏ và quần xanh xám nhìn từ phía sau"],
  ["st-tailor-red-waistcoat-marina-evening.jpg", "Red waistcoat and jacket carried beside the marina at night", "Áo ghi-lê đỏ cùng áo khoác cầm tay bên bến du thuyền về đêm"],
  ["st-tailor-red-waistcoat-turning-view.jpg", "Turning view showing the red waistcoat and adjustable back strap", "Góc xoay người thể hiện áo ghi-lê đỏ và đai điều chỉnh phía sau"],
  ["st-tailor-red-waistcoat-bouquet-marina.jpg", "A bouquet over the shoulder above the back strap of a red patterned waistcoat at the marina at night", "Bó hoa vắt trên vai, bên dưới là đai lưng áo ghi-lê đỏ họa tiết tại bến du thuyền về đêm"]
];

const galleryAltText = {
  "background-hero-trang-lien-he-sttailor.webp": "Tailor checking the shoulder and lapel of a navy suit on a client at S.T Tailor | Thợ may kiểm tra vai và ve áo suit xanh navy trên người khách tại S.T Tailor",
  ...Object.fromEntries(franceClientPhotos.map(([file, en, vi]) => [file, `${en} | ${vi}`])),
  ...Object.fromEntries(archiveStudies.map(({ image, imageAlt }) => [path.posix.basename(image), imageAlt])),
  [path.posix.basename(galleryHeroImage)]: galleryHeroAlt,
  "st-tailor-gallery-brocade-dinner-jacket.jpg": "Black textured dinner jacket on a mannequin | Áo khoác dự tiệc đen dệt vân trên mannequin",
  "st-tailor-gallery-ceremonial-jacket-frame.jpg": "Burgundy stand-collar jacket with red dragon motifs on an ochre front panel | Áo lễ phục đỏ rượu cổ đứng với họa tiết rồng đỏ trên mảng thân trước màu vàng đất",
  "st-tailor-gallery-duk-0010.jpg": "Front view of a black one-button tuxedo with a white dress shirt and flap pockets | Mặt trước tuxedo đen một khuy với sơ mi lễ phục trắng và túi nắp",
  "st-tailor-gallery-duk-0012.jpg": "Three-quarter view of a black tuxedo with a satin shawl lapel and white shirt cuff | Góc ba phần tư tuxedo đen với ve sam satin và măng sét sơ mi trắng",
  "st-tailor-gallery-duk-9733.jpg": "White pleated-front dress shirt and black trousers on a tailoring form, with brown shoes beside it | Sơ mi lễ phục trắng xếp ly cùng quần đen trên ma-nơ-canh, bên cạnh là đôi giày nâu",
  "sttailorhcm_3971189422263494295.jpg": "Black jacket with pale basting stitches and red patterned lining | Áo khoác đen có đường chỉ lược sáng màu và lớp lót đỏ họa tiết",
  "sttailorhcm_3971191631789221081.jpg": "Two-button navy jacket with a flap pocket and a jetted pocket | Áo khoác navy hai khuy với một túi nắp và một túi viền",
  "st-tailor-gallery-navy-formal-front.jpg": "Client in a navy formal suit, front view | Khách hàng mặc suit lễ phục xanh navy, góc chính diện",
  "st-tailor-archive-navy-formal-back.jpg": "Client in a navy formal suit, back view | Khách hàng mặc suit lễ phục xanh navy, góc phía sau",
  "st-tailor-archive-navy-formal-profile.jpg": "Client in a navy formal suit, side profile | Khách hàng mặc suit lễ phục xanh navy, góc nghiêng",
  "st-tailor-navy-double-breasted-front.jpeg": "Front view of a navy double-breasted jacket with flap pockets over a white shirt on a dress form | Mặt trước áo khoác xanh navy hai hàng khuy, túi có nắp, phối với sơ mi trắng trên ma-nơ-canh",
  "st-tailor-archive-navy-coastal-suit.jpg": "A navy double-breasted jacket on a wooden dress form beside a sunlit stone wall overlooking the sea | Áo khoác navy hai hàng khuy trên ma-nơ-canh chân gỗ, cạnh bờ tường đá đón nắng nhìn ra biển",
  "st-tailor-archive-grey-double-breasted-suit.jpg": "Grey double-breasted suit in a tailoring room | Suit xám hai hàng nút trong không gian nhà may",
  "st-tailor-gallery-grey-suit.jpg": "Grey tailored suit on a mannequin by a window | Suit xám may đo trên mannequin cạnh cửa sổ",
  "st-tailor-gallery-beige-double-breasted-suit.png": "Cream double-breasted suit on a mannequin | Suit kem hai hàng nút trên mannequin",
  "st-tailor-gallery-gray-double-breasted-suit.png": "Light grey double-breasted suit on a mannequin | Suit xám nhạt hai hàng nút trên mannequin",
  "st-tailor-gallery-navy-suit-mannequin-editorial.jpg": "Navy blazer with patterned tie and pocket square | Blazer xanh navy với cà vạt hoa văn và khăn túi áo",
  "st-tailor-black-suit-full-length.jpeg": "Black suit with notch lapels and matching straight-leg trousers, shown full length on a tailoring form with a white shirt | Suit đen ve chữ K, quần ống suông đồng bộ, chụp toàn thân trên ma-nơ-canh cùng sơ mi trắng",
  "st-tailor-navy-lapel-detail.jpeg": "Close view of a broad peak lapel and dark buttons on a navy double-breasted jacket over an open white collar | Cận cảnh ve nhọn bản rộng và khuy sẫm màu trên áo khoác navy hai hàng khuy phối sơ mi trắng mở cổ",
  "st-tailor-gallery-duk-9988.jpg": "Light blue tailored jacket with notch lapels and jetted pockets on a black hanger | Áo khoác xanh nhạt ve chữ K và túi viền không nắp trên móc đen",
  "st-tailor-gallery-duk-9991.jpg": "Angled view of a pale tailored jacket on a hanger, with a lilac cast | Áo khoác may đo sáng màu ánh tím nhạt trên móc, nhìn từ góc nghiêng",
  "st-tailor-gallery-duk-9858.jpg": "Pale olive jacket with a white shirt and light blue dotted tie | Áo khoác ô liu nhạt phối sơ mi trắng và cà vạt xanh nhạt chấm bi",
  "st-tailor-womens-white-suit.jpg": "White women's tailored suit on a mannequin | Suit nữ trắng may đo trên mannequin",
  "st-tailor-client-womens-white-suit.jpg": "Client wearing a white women's tailored suit outdoors | Khách hàng mặc suit nữ trắng may đo ngoài trời",
  "st-tailor-client-womens-fitting.jpg": "Side view of a client fitting dark wide-leg trousers with a draped ivory top in the showroom | Góc bên khách thử quần ống rộng tối màu cùng áo màu ngà có nếp rủ tại showroom",
  "st-tailor-archive-womens-suit-window.jpg": "A red top visible between the lapels of a white women’s suit with wide trousers by a tall window | Áo đỏ lộ giữa hai ve áo khoác của bộ suit nữ trắng quần ống rộng cạnh khung cửa sổ cao",
  "st-tailor-gallery-womenswear-window-frame.jpg": "Floral womenswear displayed in the showroom window | Trang phục nữ họa tiết hoa trưng bày tại cửa sổ showroom",
  "st-tailor-gallery-blush-silk-floral-dress.jpg": "Blush silk dress with embroidered leaves | Đầm lụa hồng phấn thêu lá",
  "st-tailor-magenta-floral-wrap-dress-and-navy-suit.jpg": "Magenta floral wrap dress beside a navy suit on showroom mannequins | Trang phục nữ hoa hồng tím bên cạnh suit xanh navy trên mannequin tại showroom",
  "st-tailor-magenta-floral-wrap-dress-full-length.jpg": "Full-length magenta floral wrap dress with tied waist | Trang phục nữ hoa hồng tím toàn thân với đai buộc eo",
  "st-tailor-magenta-floral-wrap-dress-detail.jpg": "Magenta and violet floral pattern and wrap-front dress detail | Họa tiết hoa hồng tím và chi tiết thân trước kiểu quấn",
  "st-tailor-floral-dinner-jacket-showroom.png": "Magenta and violet floral evening jacket in the S.T Tailor showroom | Áo khoác dự tiệc họa tiết hoa hồng tím tại showroom S.T Tailor",
  "st-tailor-floral-dinner-jacket-lapel.png": "Floral evening jacket lapel and cloth detail | Chi tiết ve áo và chất vải của áo khoác dự tiệc họa tiết hoa",
  "st-tailor-floral-dinner-jacket-front.png": "Floral evening jacket front and pocket detail | Chi tiết thân trước và túi áo khoác dự tiệc họa tiết hoa",
  "st-tailor-floral-dinner-jacket-texture.jpg": "Magenta and violet floral jacquard and pocket detail on an evening jacket | Chi tiết vải jacquard hoa hồng tím và túi áo khoác dự tiệc",
  "st-tailor-gallery-shirt-label-detail.jpg": "Close view of a black S.T Tailor label above an ivory inside pocket, with navy cloth at the edge | Cận cảnh nhãn S.T Tailor màu đen phía trên túi trong màu ngà, cạnh lớp vải xanh navy",
  "st-tailor-gallery-patterned-shirt.jpg": "Blue patterned tailored shirt on a mannequin | Sơ mi xanh hoa văn may đo trên mannequin",
  "tailored-trouser-check.jpg": "Grey checked tailored trousers folded on wood | Quần may đo caro xám gấp trên nền gỗ",
  "st-tailor-gallery-duk-9905.jpg": "White tailored shirt folded on navy cloth | Sơ mi trắng may đo gấp trên nền vải navy",
  "st-tailor-gallery-duk-9907.jpg": "White shirt folded at an angle on navy cloth, with a checked inner collar and a cuff across the front | Sơ mi trắng gấp đặt chéo trên nền navy, lộ cổ trong ca rô và măng sét đặt ngang thân áo",
  "st-tailor-gallery-duk-9908.jpg": "Close-up of a white shirt cuff with a dark-edged buttonhole and pale buttons | Cận cảnh măng sét sơ mi trắng với khuyết viền sẫm và khuy sáng màu",
  "st-tailor-gallery-duk-9910.jpg": "Close view of the pointed white shirt collar with blue checked fabric inside the collar band | Cận cảnh cổ nhọn sơ mi trắng có vải ca rô xanh bên trong chân cổ",
  "st-tailor-gallery-duk-9913.jpg": "Folded white shirt with its cuff turned towards the camera to show the contrast buttonhole | Sơ mi trắng gấp với măng sét hướng về máy ảnh, để lộ khuyết có viền tương phản",
  "st-tailor-gallery-duk-9920.jpg": "Folded blue-grey trousers showing the waistband, front pleat and slanted pocket | Quần tây xanh xám gấp gọn, thấy cạp, ly trước và túi xéo",
  "st-tailor-gallery-duk-9926.jpg": "Black tailored trouser interior and waistband detail | Chi tiết cạp và mặt trong quần đen may đo",
  "st-tailor-gallery-shoulder-lapel-detail.jpg": "The curved sleeve seam beside a sharply defined notch lapel on a pale grey jacket | Đường tra tay cong cạnh ve chữ K rõ nét trên áo khoác xám nhạt",
  "navy-notch-lapel.jpg": "Navy blazer with notch lapel and yellow pocket square | Blazer xanh navy với ve chữ K và khăn túi vàng",
  "navy-suit-construction.jpeg": "Four views of a navy jacket showing its front, profile, back and lapel with a yellow pocket square | Bốn góc áo khoác navy gồm mặt trước, góc nghiêng, mặt sau và ve áo phối khăn túi vàng",
  "st-tailor-archive-gold-jacket-detail.jpg": "Client opening a jacket to show gold lining | Khách hàng mở áo khoác để thể hiện lớp lót vàng",
  "st-tailor-archive-grey-patterned-jacket.jpg": "Grey patterned jacket on a mannequin in the tailoring room | Áo khoác xám họa tiết trên mannequin trong không gian nhà may",
  "st-tailor-gallery-jacket-lining-mannequin.jpg": "Open navy jacket showing the lining and inside pockets over a white shirt and patterned tie | Áo khoác navy mở hai vạt, để lộ lớp lót và túi trong, phối sơ mi trắng cùng cà vạt họa tiết",
  "fabric-focus-swatch-books.jpg": "Blue, navy and deep red swatches folded back in front of dark cloth books | Các mẫu xanh lam, navy và đỏ đậm được lật lên trước những sổ vải bìa sẫm",
  "fabric-focus-catalogue.jpg": "A pale suiting sample in an open book beside a deep blue cover marked Cuore | Mẫu vải may suit sáng màu trong sổ đang mở, cạnh bìa xanh đậm có chữ Cuore",
  "fabric-focus-colour-reference.jpg": "Cloth colour reference book with fabric swatches | Sổ tham khảo màu vải cùng các mẫu vải",
  "fabric-focus-standing-book.jpg": "A navy swatch folded across paler samples beneath a standing cover showing two suits | Mẫu navy gập trên các lớp vải sáng hơn, phía sau là bìa dựng đứng in hình hai bộ suit",
  "fabric-focus-cloth-books.jpg": "Open swatch books with pale and charcoal grey suiting beside several shades of blue | Sổ mẫu mở với vải suit xám nhạt và xám than đặt cạnh nhiều sắc xanh",
  "st-tailor-suiting-fabric-swatches.jpeg": "Suiting fabric swatches in neutral tones | Mẫu vải suit tông trung tính",
  "st-tailor-client-fabric-consultation.jpg": "Client reviewing cloth samples during a consultation | Khách hàng xem mẫu vải trong buổi tư vấn",
  "st-tailor-gallery-trouser-interior-detail.jpg": "Vitale Barberis Canonico cloth with gold-lettered selvedges | Vải Vitale Barberis Canonico với chữ dệt màu vàng ở biên vải",
  "st-tailor-archive-jacket-lining-two.jpg": "A loose Vitale Barberis Canonico Super 110’s label on grey folds beside a dark selvedge marked Revenge Super 150’s | Nhãn rời Vitale Barberis Canonico Super 110’s đặt trên nếp vải xám, cạnh biên vải sẫm dệt chữ Revenge Super 150’s",
  "st-tailor-gallery-canonico-cloth-books.jpg": "Vitale Barberis Canonico cloth books at S.T Tailor | Sách vải Vitale Barberis Canonico tại S.T Tailor",
  "st-tailor-fabric-books.jpeg": "A tall Fiorello cloth book beside green and red sample books on a recessed shelf | Sổ vải Fiorello gáy cao bên các sổ mẫu xanh lá và đỏ trên kệ âm",
  "st-tailor-client-fitted-suit.jpg": "Client extending his arms in a black suit and gold shirt during a fitting | Khách mặc suit đen và sơ mi vàng, dang hai tay trong buổi thử",
  "st-tailor-client-fitting-suit-back.jpg": "Rear view of a black suit as the client stands near the showroom mirror | Mặt sau bộ suit đen khi khách đứng bên gương tại nhà may",
  "st-tailor-client-measurement-session.jpg": "Tailor measuring a client during a fitting session | Thợ may lấy số đo khách hàng trong buổi thử đồ",
  "st-tailor-client-navy-suit-fitting.jpg": "A tailor gestures towards the sleeve of a client standing with both arms relaxed in a black suit and gold shirt | Thợ may chỉ về phía tay áo khi khách mặc suit đen và sơ mi vàng đứng thả lỏng hai tay",
  "st-tailor-client-shirt-trouser-fitting.jpg": "Client trying a white shirt and black trousers | Khách hàng thử sơ mi trắng và quần đen",
  "st-tailor-client-shoulder-fitting.jpg": "Tailor adjusting a client's shirt shoulder | Thợ may chỉnh vai áo sơ mi cho khách hàng",
  "st-tailor-client-portrait-appointment.jpg": "A client in a white open-collar shirt tucked into high-waisted black trousers in the showroom | Khách mặc sơ mi trắng mở cổ, sơ vin với quần đen cạp cao tại nhà may",
  "st-tailor-archive-gold-jacket-fitting.jpg": "Client wearing a black suit with gold shirt during fitting | Khách hàng mặc suit đen cùng sơ mi vàng trong buổi thử đồ",
  "st-tailor-gallery-client-white-jacket.jpg": "Client wearing a white dinner jacket at the showroom entrance | Khách hàng mặc áo khoác dự tiệc trắng tại lối vào showroom",
  "st-tailor-client-handshake.jpg": "A client in a red shirt shakes hands with an S.T Tailor team member while holding a brown garment bag | Khách mặc áo đỏ cầm túi đựng trang phục màu nâu và bắt tay đại diện S.T Tailor",
  "st-tailor-gallery-duk-9807.jpg": "Client in a navy blazer and grey trousers seated with his legs crossed | Khách mặc blazer navy và quần xám, ngồi bắt chéo chân",
  "store-sttailor-1.webp": "S.T Tailor reception and logo wall | Quầy tiếp đón và tường logo S.T Tailor",
  "store-sttailor-2.webp": "S.T Tailor showroom with garments and fitting area | Showroom S.T Tailor với trang phục và khu thử đồ",
  "store-sttailor-3.webp": "A dark suit beside two empty dress forms on stepped stone plinths at S.T Tailor | Bộ suit tối màu bên hai ma-nơ-canh chưa mặc trang phục trên các bệ đá cao thấp tại S.T Tailor",
  "st-tailor-showroom-interior-wide.jpeg": "Wide view of the S.T Tailor showroom | Góc nhìn rộng không gian showroom S.T Tailor",
  "st-tailor-gallery-wardrobe-rail.jpg": "Tailored garments on a showroom wardrobe rail | Trang phục may đo trên giá treo tại showroom",
  "st-tailor-gallery-storefront-details-night.jpg": "The number 258 above the S.T Tailor emblem on the column beside the street entrance at night | Số nhà 258 phía trên biểu trưng S.T Tailor trên cột cạnh cửa ra vào lúc trời tối",
  "st-tailor-gallery-bespoke-sign-evening.jpg": "Bespoke tailoring sign outside S.T Tailor at night | Biển hiệu may đo riêng của S.T Tailor về đêm",
  "st-tailor-gallery-window-display-evening.jpg": "Light-coloured garments in the street-level window below the first-floor tailoring showroom | Trang phục sáng màu trong tủ kính ở tầng trệt, bên dưới nhà may trên lầu 1",
  "st-tailor-gallery-cloth-wall-evening.jpg": "Street-level view through the glass doors towards rows of cloth below the S.T Tailor showroom | Từ mặt đường nhìn qua cửa kính vào những dãy vải ở tầng trệt, bên dưới nhà may S.T Tailor",
  "st-tailor-showroom-exterior-evening.jpg": "S.T Tailor illuminated upper-storey storefront at night | Mặt tiền S.T Tailor tầng trên khi lên đèn vào buổi tối",
  "st-tailor-gallery-showroom-tailoring-display.jpg": "A navy jacket and a white outfit on either side of recessed shelves of collar samples | Áo khoác navy và bộ trang phục trắng đặt hai bên kệ âm trưng bày mẫu cổ áo",
  "st-tailor-garment-rack.jpeg": "Navy, tan, ivory, teal and plum jackets along the lower showroom rail | Áo khoác màu navy, nâu vàng, trắng ngà, xanh cổ vịt và màu mận trên thanh treo phía dưới tại nhà may",
  "st-tailor-gallery-duk-0058.jpg": "View down the S.T Tailor showroom aisle towards the reception desk, with tailoring forms on each side | Góc dọc lối đi tại S.T Tailor hướng về bàn tiếp khách, hai bên là ma-nơ-canh trưng bày",
  "st-tailor-gallery-duk-0038.jpg": "White shirt-collar samples in different shapes displayed on a recessed shelf | Các mẫu cổ sơ mi trắng với nhiều dáng đặt trên kệ âm",
  "st-tailor-gallery-duk-0064.jpg": "S.T Tailor showroom aisle with jacket rails, shoe displays and a seating area beside the fitting curtain | Lối đi tại nhà may S.T Tailor, với giá treo áo, kệ giày và ghế cạnh rèm phòng thử",
  "st-tailor-archive-founder-one.jpeg": "Brown tailored trouser cuff with leather shoes | Gấu quần nâu may đo cùng giày da",
  "st-tailor-archive-founder-two.jpeg": "Tailored jacket, tie and lapel pin detail | Chi tiết áo khoác may đo, cà vạt và ghim ve áo",
  "st-tailor-archive-founder-three.jpeg": "Brown tailored suit shoulder and lapel detail | Chi tiết vai và ve áo suit nâu may đo",
  "st-tailor-archive-founder-four.jpeg": "Man in a taupe suit looking down at cloth swatches in the showroom | Người mặc suit nâu xám cúi xem mẫu vải tại nhà may",
  "st-tailor-archive-founder-five.jpeg": "A leather-strap watch and a white shirt cuff below a brown sleeve, with swatches and a measuring tape | Đồng hồ dây da và măng sét trắng lộ dưới tay áo khoác nâu, cạnh các mẫu vải và thước dây",
  "st-tailor-archive-founder-six.jpeg": "Portrait in a light brown notch-lapel suit with a dark brown tie and small lapel pin | Chân dung trong suit nâu nhạt ve chữ K, phối cà vạt nâu đậm và ghim ve áo nhỏ",
  "st-tailor-archive-founder-seven.jpeg": "Man in a taupe suit looking ahead while holding cloth swatches and a measuring tape | Người mặc suit nâu xám nhìn về phía trước, tay cầm mẫu vải và thước dây",
  "st-tailor-archive-red-patterned-lining.jpg": "A black S.T Tailor label between red and black pocket trims on a jacket lined with a red crane motif | Nhãn S.T Tailor màu đen giữa hai miệng túi viền đỏ và đen trên áo khoác lót vải họa tiết hạc đỏ",
  "st-tailor-gallery-international-client-one.jpg": "An S.T Tailor team member and a client shake hands while holding a garment bag at the showroom | Đại diện S.T Tailor và khách bắt tay khi đang cầm túi đựng trang phục tại showroom",
  "st-tailor-gallery-international-client-two.jpg": "An S.T Tailor team member and a client face the camera while holding a garment bag at the showroom | Đại diện S.T Tailor và khách nhìn về phía máy ảnh khi đang cầm túi đựng trang phục tại showroom",
  "mr-Thinh.webp": "Hồ Tấn Thịnh, tailoring consultant, in a dark suit beside a dress form at S.T Tailor | Chuyên viên tư vấn may đo Hồ Tấn Thịnh mặc suit tông tối, đứng cạnh ma-nơ-canh tại S.T Tailor",
  "mr-Son.webp": "S.T Tailor founder Trịnh Hoành Sơn in a navy suit with a red tie at the showroom | Nhà sáng lập S.T Tailor Trịnh Hoành Sơn mặc suit xanh navy phối cà vạt đỏ tại nhà may"
};

function galleryPhotoAlt(cover) {
  const archivedAlt = galleryAltText[path.posix.basename(cover)];
  if (archivedAlt?.includes(" | ")) return archivedAlt;
  const photo = photoCollections.flatMap(({ photos }) => photos)
    .find(([file]) => photoSource(file) === `/media/${cover}`);
  if (photo?.[1] && photo?.[2]) return photo.slice(1).join(" | ");
  throw new Error(`Gallery image needs a verified bilingual description: ${cover}`);
}

const routes = [
  ...mainRoutes,
  ...galleryAlbums.map(({ route, title, description, cover }) => [route, "Gallery.html", title, description, `/media/${cover}`, galleryPhotoAlt(cover)])
];

function applyGalleryAltText(html) {
  const unmatched = new Set();
  const rendered = html.replace(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/gi, (tag, src) => {
    const filename = src.split("/").pop();
    const alt = galleryAltText[filename];
    if (!alt) {
      unmatched.add(filename);
      return tag;
    }
    return tag.replace(/\s+alt=("|')[\s\S]*?\1/i, "").replace(/\/?>(?=$)/, ` alt="${xmlEscape(alt)}">`);
  });
  if (unmatched.size) throw new Error(`Gallery images are missing verified alt text: ${[...unmatched].join(", ")}`);
  return rendered;
}

function captionGalleryOverview(html) {
  const overviewFigure = /<figure\b[^>]*\bclass="[^"]*\bst-album-grid__item\b[^"]*"[^>]*>[\s\S]*?<\/figure>/gi;
  return html.replace(overviewFigure, (figure) => {
    if (/<figcaption\b/i.test(figure)) return figure;
    const alt = figure.match(/<img\b[^>]*\balt="([^"]+)"/i)?.[1];
    const [english, vietnamese] = alt?.split(" | ") ?? [];
    if (!english || !vietnamese) throw new Error(`Missing bilingual Gallery caption source: ${alt}`);
    // The image alt already contains this exact description in both languages.
    return figure.replace(/<\/figure>$/i, `<figcaption aria-hidden="true">${english}<span lang="vi">${vietnamese}</span></figcaption></figure>`);
  });
}

function figureForAsset(html, filename) {
  const matcher = new RegExp(`<figure\\b[^>]*>(?:(?!<\\/figure>)[\\s\\S])*?${escapeRegex(filename)}(?:(?!<\\/figure>)[\\s\\S])*?<\\/figure>`, "i");
  const match = matcher.exec(html);
  if (!match) throw new Error(`Gallery asset was not found in the WordPress reference: ${filename}`);
  return match[0];
}

function appendToGalleryAlbum(html, id, figure) {
  const albumRange = findElementById(html, "section", id);
  if (!albumRange) throw new Error(`Gallery album was not found: ${id}`);
  const album = html.slice(albumRange.start, albumRange.end);
  const gridRange = findElementByClass(album, "div", "st-album-grid");
  if (!gridRange) throw new Error(`Gallery album grid was not found: ${id}`);
  const at = albumRange.start + gridRange.end - "</div>".length;
  return `${html.slice(0, at)}${figure}${html.slice(at)}`;
}

function gallerySeriesSizes(id, count) {
  if (count === 1) {
    const size = id === "mau-vai-xam-va-xanh-navy" ? 670 : 418;
    return `min(calc(100vw - 66px), ${size}px)`;
  }
  if (count === 2) {
    return `${gallerySeriesPhoneSize}, (max-width: 899px) ${gallerySeriesTabletSize}, min(calc(50vw - 61px), 438px)`;
  }
  const desktopSize = count === 4
    ? `(min-width: 1100px) min(calc(25vw - 41px), 264px), ${gallerySeriesThreeColumnSize}`
    : gallerySeriesThreeColumnSize;
  return `${gallerySeriesPhoneSize}, (max-width: 860px) ${gallerySeriesTabletSize}, (max-width: 899px) 229px, ${desktopSize}`;
}

function galleryEditorialPhoto(photo, sizes, fitImageWidth) {
  const fit = fitImageWidth ? " data-gallery-fit-width" : "";
  const figure = editorialPhoto(photo).replace("<img ", `<img data-gallery-sizes="${sizes}"${fit} `);
  const original = publicPhotoArchiveDownloads.get(photoSource(photo[0]));
  if (!original) return figure;

  const captionId = `caption-${path.posix.basename(original, ".heic")}`;
  const link = `<a class="st-gallery-series__link st-gallery-original-link" href="${original}" type="image/heic" download aria-describedby="${captionId}"><span lang="en">Download full-size HEIC</span><span lang="vi">Tải ảnh HEIC kích thước đầy đủ</span></a>`;
  return figure
    .replace('<figcaption aria-hidden="true">', `<figcaption><span class="st-gallery-original-caption" id="${captionId}" aria-hidden="true">`)
    .replace("</figcaption>", `</span> ${link}</figcaption>`);
}

function appendGalleryCollections(html) {
  for (const album of new Set(photoCollections.map(({ album }) => album))) {
    const series = photoCollections.filter((collection) => collection.album === album);
    const section = findElementById(html, "section", `album-${album}`);
    const grid = section && findElementByClass(html.slice(section.start, section.end), "div", "st-album-grid");
    if (!grid) throw new Error(`Gallery chapter is missing: ${album}`);
    const content = series.map(({ id, route, labels, summary, photos, includeReferencedPhotos, fitGalleryImageWidth }) => {
      const displayedPhotos = photos.filter(([file]) => (includeReferencedPhotos || !file.startsWith("/")) && !galleryCloseUps.has(file));
      const sizes = gallerySeriesSizes(id, displayedPhotos.length);
      const closeUps = photos.flatMap(([file]) => {
        const detail = galleryCloseUps.get(file);
        if (!detail) return [];
        const [, english, vietnamese] = detail;
        return [`<a class="st-gallery-series__link" href="${photoSource(file)}" data-gallery-close-up>${english}<span lang="vi">${vietnamese}</span></a>`];
      });
      return `<section class="st-gallery-series" id="${id}" aria-labelledby="${id}-title" tabindex="-1">
      <header class="st-gallery-series__head">
        <h3 id="${id}-title">${labels[0]}<span lang="vi">${labels[1]}</span></h3>
        ${bilingualProse(`<p>${summary[0]}<span lang="vi">${summary[1]}</span></p>`)}
        ${id === showroomEntrance.id
          ? `<a class="st-gallery-series__link" href="${route}#${id}">Find the showroom<span lang="vi">Xem lối vào nhà may</span></a>`
          : `<a class="st-gallery-series__link" href="${route}" aria-describedby="${id}-title">View story<span lang="vi">Xem bài và ảnh</span></a>`}
      </header>
      ${displayedPhotos.length ? `<div class="st-gallery-series__grid">${displayedPhotos.map((photo) => galleryEditorialPhoto(photo, sizes, fitGalleryImageWidth)).join("\n")}</div>` : ""}
      ${closeUps.length ? `<div class="st-gallery-album__actions">${closeUps.join("\n")}</div>` : ""}
    </section>`;
    }).join("\n");
    const at = section.start + grid.start;
    html = `${html.slice(0, at)}${content}${html.slice(at)}`;
  }
  return html;
}

function fittingFilmPlayer(descriptionId, { lazy = false } = {}) {
  return `<video controls playsinline preload="none"${lazy ? ' loading="lazy"' : ""} width="720" height="1280" poster="${galleryFilm.poster}" aria-describedby="${descriptionId}">
      <source src="${galleryFilm.playback}" type="video/mp4">
      <source src="${galleryFilm.src}" type="video/mp4" data-film-fallback>
      <a href="${galleryFilm.src}">Watch the fitting film <span lang="vi">/ Xem video thử đồ</span></a>
    </video>`;
}

function prepareGalleryPictures(html) {
  const archiveRange = findElementById(html, "section", "album-archive");
  const feedbackRange = findElementById(html, "section", "album-client-feedback");
  if (!archiveRange || !feedbackRange) throw new Error("Expected WordPress gallery albums are missing.");
  const archive = html.slice(archiveRange.start, archiveRange.end);
  const feedback = html.slice(feedbackRange.start, feedbackRange.end);
  const archiveDetail = figureForAsset(archive, "st-tailor-archive-red-patterned-lining.jpg");
  const archivePlacement = [
    ["st-tailor-archive-founder-one.jpeg", "album-trousers"],
    ["st-tailor-archive-founder-two.jpeg", "album-client-portraits"],
    ["st-tailor-archive-founder-three.jpeg", "album-client-portraits"],
    ["st-tailor-archive-founder-four.jpeg", "album-client-portraits"],
    ["st-tailor-archive-founder-five.jpeg", "album-appointments"],
    ["st-tailor-archive-founder-six.jpeg", "album-client-portraits"],
    ["st-tailor-archive-founder-seven.jpeg", "album-appointments"]
  ];
  for (const [asset, album] of archivePlacement) html = appendToGalleryAlbum(html, album, figureForAsset(archive, asset));
  html = appendToGalleryAlbum(html, "album-jacket-linings", archiveDetail);
  for (const asset of [
    "st-tailor-gallery-international-client-one.jpg", "st-tailor-gallery-international-client-two.jpg",
    "mr-Thinh.webp", "mr-Son.webp"
  ]) {
    html = appendToGalleryAlbum(html, "album-appointments", figureForAsset(feedback, asset));
  }
  html = removeElementById(html, "section", "album-archive");
  html = removeElementById(html, "section", "album-client-feedback");
  // Keep the existing deep links and let the browser focus the named album.
  html = html.replace(/(<section\b[^>]*\bid="album-[\w-]+")>/g, '$1 tabindex="-1">');
  const evening = findElementById(html, "section", "album-tuxedo");
  const eveningGrid = evening && findElementByClass(html.slice(evening.start, evening.end), "div", "st-album-grid");
  if (!eveningGrid) throw new Error("Evening gallery grid was not found for the client photographs.");
  const series = `<section class="st-gallery-client-series" aria-labelledby="st-gallery-client-series-title"><h3 id="st-gallery-client-series-title" tabindex="-1">Red waistcoat, after dark.<span lang="vi">Áo ghi-lê đỏ trong khung cảnh đêm.</span></h3><div class="st-gallery-client-series__grid">${franceClientPhotos.map(([file, en, vi]) => `<figure class="st-gallery-client-series__card"><img src="/media/2026/10/${file}" alt="" loading="lazy" decoding="async"><figcaption>${en}<span lang="vi">${vi}</span></figcaption></figure>`).join("")}</div></section>`;
  const seriesInsertAt = evening.start + eveningGrid.end;
  html = `${html.slice(0, seriesInsertAt)}${series}${html.slice(seriesInsertAt)}`;
  const womenswear = findElementById(html, "section", "album-womenswear");
  if (!womenswear) throw new Error("Womenswear gallery album was not found for the fitting film.");
  const womenswearGrid = findElementByClass(html.slice(womenswear.start, womenswear.end), "div", "st-album-grid");
  if (!womenswearGrid) throw new Error("Womenswear gallery grid was not found for the fitting film.");
  const filmMarkup = `
<section class="st-gallery-film" aria-labelledby="st-gallery-film-title">
  <div class="st-gallery-film__copy">
    <p class="st-gallery-film__kicker">FITTING NOTES <span lang="vi">/ GHI CHÉP BUỔI THỬ ĐỒ</span></p>
    <h2 id="st-gallery-film-title" tabindex="-1">A fitting in motion<span lang="vi">Thử phom qua chuyển động</span></h2>
  </div>
  ${bilingualProse(`<p id="st-gallery-film-description">${galleryFilm.description}<span lang="vi">Khách hàng xem lại đường nét và độ chuyển động của chân váy đen dài trong buổi thử đồ tại S.T Tailor, TP. Hồ Chí Minh.</span></p>`)}
  <div class="st-gallery-film__actions">
    <a class="st-gallery-film__link" href="/lien-he/">Arrange a fitting <span lang="vi">/ Đặt lịch thử đồ</span></a>
    <a class="st-gallery-film__link" href="${fittingFilmRoute}">Open the film page <span lang="vi">/ Mở trang xem phim</span></a>
  </div>
  <figure class="st-gallery-film__media">
    ${fittingFilmPlayer("st-gallery-film-description", { lazy: true })}
    <figcaption>Womenswear fitting at S.T Tailor<span lang="vi">Buổi thử trang phục nữ tại S.T Tailor</span></figcaption>
  </figure>
</section>`;
  const filmInsertAt = womenswear.start + womenswearGrid.end;
  html = `${html.slice(0, filmInsertAt)}${filmMarkup}${html.slice(filmInsertAt)}`;
  return appendGalleryCollections(captionGalleryOverview(applyGalleryAltText(html)));
}

const galleryOverview = { id: "album-overview", labels: ["Album overview", "Ảnh tổng quan"] };
const galleryHighlights = [
  { album: "tuxedo", id: "st-gallery-client-series-title", labels: ["Red waistcoat, after dark", "Áo ghi-lê đỏ trong khung cảnh đêm"] },
  { album: "womenswear", id: "st-gallery-film-title", labels: ["A fitting in motion", "Thử phom qua chuyển động"] }
];

function galleryAlbumSections(id, hasOverview) {
  return [
    ...photoCollections.filter(({ album }) => album === id),
    ...(hasOverview ? [galleryOverview] : []),
    ...galleryHighlights.filter(({ album }) => album === id)
  ];
}

function galleryCloseUpCount(count) {
  if (!count) return "";
  return `<span class="st-gallery-close-up-count"><span lang="en">${count} ${count === 1 ? "close-up" : "close-ups"}</span><span lang="vi">${count} ảnh cận cảnh</span></span>`;
}

const galleryCloseUpViewer = `<dialog class="st-gallery-preview" aria-labelledby="st-gallery-preview-title">
      <header class="st-gallery-preview__header">
        <h2 id="st-gallery-preview-title">Photograph detail<span lang="vi">Ảnh cận cảnh</span></h2>
        <form method="dialog"><button class="st-gallery-album__guide" autofocus>Close<span lang="vi">Đóng</span></button></form>
      </header>
      <div class="st-gallery-steps" hidden>
        <button type="button" class="st-gallery-album__guide" aria-keyshortcuts="ArrowLeft">Previous<span lang="vi">Ảnh trước</span></button>
        <output aria-live="polite" aria-atomic="true"></output>
        <button type="button" class="st-gallery-album__guide" aria-keyshortcuts="ArrowRight">Next<span lang="vi">Ảnh sau</span></button>
      </div>
      <div class="st-gallery-preview__status" role="status"></div>
      <template data-gallery-preview-error>
        <span lang="en">The close-up could not load. You can try the link below.</span><span lang="vi">Chưa tải được ảnh cận cảnh. Bạn có thể thử mở lại ảnh qua liên kết bên dưới.</span>
      </template>
      <figure class="st-gallery-preview__figure">
        <figcaption aria-hidden="true"><span lang="en"></span><span lang="vi"></span></figcaption>
      </figure>
      <a class="st-gallery-album__guide" data-gallery-original>Open the full-size photograph<span lang="vi">Mở ảnh kích thước đầy đủ</span></a>
    </dialog>`;

function galleryAlbumMarkup(source, { id, labels: [english, vietnamese], cover, introduction, related }) {
  const fullAlbum = findElementById(source, "section", `album-${id}`);
  if (!fullAlbum) throw new Error(`Missing Gallery album: ${id}`);
  const original = source.slice(fullAlbum.start, fullAlbum.end);
  const photos = localImageTags(original).length;
  const closeUps = galleryDetailImagePaths(original).length;
  const originalCover = figureForAsset(original, path.posix.basename(cover));
  const originalHeading = findElementByClass(original, "header", "st-gallery-album__heading");
  const headingMarkup = original.slice(originalHeading.start, originalHeading.end);
  const headingId = `album-${id}-title`;
  const context = headingMarkup.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i)[1];
  const originalLink = headingMarkup.match(/<a\b[^>]*>[\s\S]*?<\/a>/i)?.[0] ?? "";
  const [caption, captionVi] = galleryPhotoAlt(cover).split(" | ");
  const image = originalCover.match(/<img\b[^>]*>/i)[0]
    .replace(/\s+(?:loading|decoding)="[^"]*"/g, "")
    .replace(/^<img\b/, '<img class="st-gallery-album__cover-image" loading="eager" fetchpriority="high"');
  const coverCaption = originalCover.match(/<figcaption\b[\s\S]*?<\/figcaption>/i)?.[0] ??
    `<figcaption>${xmlEscape(caption)}<span lang="vi">${xmlEscape(captionVi)}</span></figcaption>`;
  const [details, detailsVi] = introduction.map(xmlEscape);
  const withoutCover = original.replace(originalCover, "");
  const albumGrid = findElementByClass(withoutCover, "div", "st-album-grid");
  if (!albumGrid) throw new Error(`Missing overview grid for Gallery album: ${id}`);
  const hasOverview = localImageTags(withoutCover.slice(albumGrid.start, albumGrid.end)).length > 0;
  const hero = `<header class="st-gallery-album__hero">
      <div class="st-gallery-album__title">
        <p class="st-gallery-album__kicker">${photos} ${photos === 1 ? "photograph" : "photographs"}<span lang="vi">${photos} ảnh</span></p>
        <h1 id="${headingId}">${xmlEscape(english)}<span lang="vi">${xmlEscape(vietnamese)}</span></h1>
        ${galleryCloseUpCount(closeUps)}
        <a class="st-gallery-album__guide st-gallery-album__guide--primary" href="#album-photographs">View the photographs<span lang="vi">Xem hình ảnh</span></a>
      </div>
      <figure class="st-gallery-album__cover">${image}${coverCaption}</figure>
    </header>
    <div class="st-gallery-album__intro">
      ${bilingualProse(`<p class="st-gallery-album__context">${context}</p><p>${details}<span lang="vi">${detailsVi}</span></p>`)}
      ${originalLink}
    </div>
    <h2 id="album-photographs" class="st-gallery-album__photos-title" tabindex="-1">Photographs<span lang="vi">Hình ảnh</span></h2>
    ${gallerySeriesIndex(id, hasOverview)}`;
  const actions = related.map((href) => {
    const [name, translation] = href.endsWith("#loi-vao-nha-may") ? ["Find the showroom entrance", "Xem lối vào nhà may"] : pageLabels.get(href);
    return `<a class="st-gallery-album__guide" href="${href}">${xmlEscape(name)}<span lang="vi">${xmlEscape(translation)}</span></a>`;
  });
  const overview = `<h3 class="st-gallery-album__overview" id="${galleryOverview.id}" tabindex="-1">${galleryOverview.labels[0]}<span lang="vi">${galleryOverview.labels[1]}</span></h3>`;
  const rendered = (withoutCover.slice(0, albumGrid.start) +
    (hasOverview ? overview + withoutCover.slice(albumGrid.start, albumGrid.end) : "") +
    withoutCover.slice(albumGrid.end)).replace(headingMarkup, hero);
  const shell = findElementByClass(rendered, "div", "st-gallery-shell");
  const albumPosition = galleryAlbums.findIndex((album) => album.id === id);
  const previous = galleryAlbums[albumPosition - 1];
  const next = galleryAlbums[albumPosition + 1];
  const adjacentAlbumLink = ({ route, labels: [label, labelVi] }, [direction, directionVi]) =>
    `<a class="st-gallery-album__guide" href="${route}"><small>${direction}<span lang="vi">${directionVi}</span></small>${xmlEscape(label)}<span lang="vi">${xmlEscape(labelVi)}</span></a>`;
  const markup = `${rendered.slice(0, shell.closeStart)}
    <nav class="st-gallery-album__actions" aria-label="Related work | Trang phục và bài viết liên quan">
      ${actions.join("\n      ")}
    </nav>
    <nav class="st-gallery-album__actions st-gallery-album__siblings" aria-label="Album navigation | Điều hướng album">
      ${previous ? adjacentAlbumLink(previous, ["Previous album", "Album trước"]) : ""}
      <a class="st-gallery-album__guide" href="${galleryRoute}#gallery-chapters">All Gallery albums<span lang="vi">Xem tất cả album</span></a>
      ${next ? adjacentAlbumLink(next, ["Next album", "Album tiếp theo"]) : ""}
    </nav>${closeUps ? galleryCloseUpViewer : ""}${rendered.slice(shell.closeStart)}`;
  return { markup, photos, closeUps };
}

function gallerySeriesLink({ id, labels: [english, vietnamese] }, route = "") {
  // The overview fragment is shared by many albums. Only former hub IDs need a redirect.
  const legacy = route && id !== galleryOverview.id;
  const destination = legacy ? `id="${id}" href="${route}#${id}" data-gallery-legacy` : `href="${route}#${id}"`;
  const legacyHeading = legacy && !galleryHighlights.some((highlight) => highlight.id === id) ? ` id="${id}-title"` : "";
  return `<li><a ${destination}><span lang="en"${legacyHeading}>${xmlEscape(english)}</span><span lang="vi">${xmlEscape(vietnamese)}</span></a></li>`;
}

function gallerySeriesIndex(albumId, hasOverview) {
  const links = galleryAlbumSections(albumId, hasOverview).map((section) => gallerySeriesLink(section));
  const moved = photoCollections.filter(({ previousAlbum }) => previousAlbum === albumId)
    .map((section) => gallerySeriesLink(section, galleryAlbumRoute(section.album)));
  links.push(`<li><a href="${galleryRoute}#gallery-chapters"><span lang="en">All Gallery albums</span><span lang="vi">Xem tất cả album</span></a></li>`);
  const otherAlbums = moved.length ? `
    <h3 class="st-gallery-album__overview" id="other-albums">In other albums<span lang="vi">Bộ ảnh trong các album khác</span></h3>
    <ul aria-labelledby="other-albums">${moved.join("\n")}</ul>` : "";
  return `<details class="st-gallery-series-index st-gallery-series-index--album">
    <summary><span lang="en">Find a photo series</span><span lang="vi">Tìm theo bộ ảnh</span></summary>
    <ul>${links.join("\n")}</ul>${otherAlbums}
  </details>`;
}

function gallerySeriesDirectory(pages) {
  const groups = galleryAlbums.map(({ id, route, labels: [english, vietnamese] }) => {
    const headingId = `gallery-series-${id}`;
    const hasOverview = pages.get(route).includes(`id="${galleryOverview.id}"`);
    const links = galleryAlbumSections(id, hasOverview).map((section) => gallerySeriesLink(section, route));
    return `<div class="st-gallery-series-index__group">
      <h3 id="${headingId}">${xmlEscape(english)}<span lang="vi">${xmlEscape(vietnamese)}</span></h3>
      <ul aria-labelledby="${headingId}">${links.join("\n")}</ul>
    </div>`;
  });
  return `<details class="st-gallery-series-index">
    <summary><span lang="en">Browse individual photo series</span><span lang="vi">Xem từng bộ ảnh</span></summary>
    ${groups.join("\n")}
  </details>`;
}

function renderGallery(source) {
  const prepared = prepareGalleryPictures(source);
  const pages = new Map();
  const chapterCards = new Map(galleryAlbums.map((album) => {
    const { id, route, labels: [english, vietnamese], subjects: [subjects, subjectsVi] } = album;
    const { markup, photos, closeUps } = galleryAlbumMarkup(prepared, album);
    pages.set(route, `<div class="st-gallery-page st-gallery-page--albums st-gallery-page--single">${markup}</div>`);
    const card = `<a id="album-${id}" href="${route}" class="st-gallery-numpad__card" data-gallery-legacy><strong id="album-${id}-title">${xmlEscape(english)}<span lang="vi">${xmlEscape(vietnamese)}</span></strong> <span class="st-gallery-numpad__subjects">${xmlEscape(subjects)}<span lang="vi">${xmlEscape(subjectsVi)}</span></span> <span class="st-gallery-numpad__count">${photos} ${photos === 1 ? "photo" : "photos"} <span lang="vi">${photos} ảnh</span> ${galleryCloseUpCount(closeUps)}</span><i aria-hidden="true">→</i></a>`;
    return [id, card];
  }));
  const groupedAlbums = galleryGroups.flatMap(({ albums }) => albums);
  if (groupedAlbums.length !== chapterCards.size || new Set(groupedAlbums).size !== chapterCards.size ||
      groupedAlbums.some((id) => !chapterCards.has(id))) {
    throw new Error("Every Gallery album must appear in exactly one subject group.");
  }
  const groups = galleryGroups.map(({ id, labels: [english, vietnamese], albums }) => {
    const headingId = `gallery-${id}`;
    return `<section class="st-gallery-numpad__group" aria-labelledby="${headingId}">
      <h3 id="${headingId}">${xmlEscape(english)}<span lang="vi">${xmlEscape(vietnamese)}</span></h3>
      <div class="st-gallery-numpad__grid">${albums.map((album) => chapterCards.get(album)).join("\n      ")}</div>
    </section>`;
  });
  const archiveAliases = [
    ["album-archive", "jacket-craft", "Archive tailoring photographs", "Ảnh may đo lưu trữ"],
    ["album-client-feedback", "appointments", "Client and team photographs", "Ảnh khách hàng và đội ngũ nhà may"]
  ].map(([id, album, english, vietnamese]) =>
    `<a class="st-gallery-archive-link" id="${id}" href="${galleryAlbumRoute(album)}" data-gallery-legacy>${english}<span lang="vi">${vietnamese}</span></a>`).join("");
  const heroRange = findElementByClass(prepared, "header", "st-gallery-hero--index");
  const hero = prepared.slice(heroRange.start, heroRange.end);
  const galleryIndex = `
<section class="st-gallery-numpad" id="gallery-chapters" aria-labelledby="st-gallery-numpad-title" tabindex="-1">
  <div class="st-gallery-shell">
    <header class="st-gallery-numpad__heading">
      <h2 id="st-gallery-numpad-title">Browse the albums<span lang="vi">Khám phá các album</span></h2>
      <p>Open an album to see finished garments, fabric details, fittings or photographs from the showroom.<span lang="vi">Mở từng album để xem trang phục hoàn thiện, chi tiết chất liệu, buổi thử đồ hoặc ảnh không gian nhà may.</span></p>
    </header>
    ${collectionFinder(galleryRoute)}
    <nav aria-labelledby="st-gallery-numpad-title">
      ${groups.join("\n      ")}
    </nav>
    ${archiveAliases}
    ${gallerySeriesDirectory(pages)}
  </div>
</section>${showcaseHubLinks()}`;
  pages.set(galleryRoute, `<section aria-labelledby="st-gallery-title" class="st-gallery-page st-gallery-page--albums">${hero}${galleryIndex}</section>`);
  return pages;
}

function transformPayment(html) {
  const range = findElementByClass(html, "section", "st-payment-methods");
  if (!range) throw new Error("The approved payment-method band is missing.");
  const methods = html.slice(range.start, range.end)
    .replace('<h2 id="st-methods-title">', '<h1 id="st-methods-title">')
    .replace('</h2>', '</h1>')
    .replace(/<h3>([\s\S]*?)<\/h3>/g, "<h2>$1</h2>");
  return `<div class="st-payment-page st-payment-page--focused">${methods}</div>`;
}

function transformAbout(html) {
  html = removeElementByClass(html, "section", "st-lux-gallery-redirect");
  html = removeElementByClass(html, "section", "st-lux-appointment");
  html = html
    .replace("{{SHOWROOM_PLACE_URL}}", xmlEscape(showroomPlaceUrl))
    .replace('<div aria-label="Fabric selection"', '<div role="group" aria-label="Fabric selection"')
    .replace('<div aria-label="S.T Tailor work record"', '<div role="group" aria-label="S.T Tailor work record"')
    .replace(/\s*<p class="st-lux-provenance__archive-note[^"]*">[\s\S]*?<\/p>/, "")
    .replace(/<p class="st-lux-eyebrow">WHAT GUIDES THE WORK[\s\S]*?<\/p>/, "")
    .replace("S.T Tailor owner in the atelier", "S.T Tailor owner at the tailoring house")
    .replace(
      "From European cloth including Vitale Barberis Canonico to Vietnamese silk, the selection remains personal, practical and made for the occasion.<span lang=\"vi\">Từ vải Âu như Vitale Barberis Canonico đến lụa tơ tằm Việt Nam, mỗi lựa chọn đều dành riêng cho người mặc và dịp sử dụng.</span>",
      "From structured British cloth to expressive Italian selections—including Vitale Barberis Canonico—and Vietnamese silk, every material is considered against climate, movement and occasion.<span lang=\"vi\">Từ vải Anh giàu cấu trúc, vải Ý tinh tế, gồm các lựa chọn của Vitale Barberis Canonico, đến lụa tơ tằm Việt Nam, mỗi chất liệu đều được cân nhắc theo khí hậu, chuyển động và dịp sử dụng.</span>"
    );
  const provenanceRange = findElementByClass(html, "section", "st-lux-provenance");
  if (!provenanceRange) throw new Error("About provenance section was not found.");
  const clothHeritage = `
<section class="st-cloth-heritage" aria-labelledby="st-cloth-heritage-title">
  <div class="st-lux-shell">
    <header class="st-cloth-heritage__head st-motion st-motion-1">
      <p class="st-lux-eyebrow">THE CLOTH LIBRARY <span lang="vi">THƯ VIỆN CHẤT LIỆU</span></p>
      <h2 id="st-cloth-heritage-title">British and Italian suiting, Vietnamese silk<span lang="vi">Vải may suit của Anh và Ý, lụa Việt Nam</span></h2>
      <p>At the showroom, compare how each cloth drapes, how it looks over a lining and how it feels when you move. We consider all three alongside the climate and how often you expect to wear the garment.<span lang="vi">Tại nhà may, bạn có thể so độ rủ, xem vải khi đặt trên lớp lót và thử cảm giác khi cử động. Chúng tôi cân nhắc cả ba yếu tố cùng khí hậu và tần suất bạn dự định mặc trang phục.</span></p>
    </header>
    <div class="st-cloth-heritage__gallery">
      <figure class="st-motion st-motion-1"><img src="/media/2026/09/fabric-focus-cloth-books.jpg" alt="Selection of tailoring cloth books at S.T Tailor | Các sổ vải may đo được tuyển chọn tại S.T Tailor" loading="lazy" decoding="async"><figcaption><b>British cloth</b><span lang="vi">Vải Anh tuyển chọn</span><small>Structure, resilience and a composed finish.<span lang="vi">Cấu trúc rõ nét, bền dáng và vẻ hoàn thiện điềm đạm.</span></small></figcaption></figure>
      <figure class="st-motion st-motion-2"><img src="/media/2026/09/st-tailor-gallery-canonico-cloth-books.jpg" alt="Vitale Barberis Canonico cloth books at S.T Tailor | Sổ mẫu vải Vitale Barberis Canonico tại S.T Tailor" loading="lazy" decoding="async"><figcaption><b>Italian cloth</b><span lang="vi">Vải Ý tinh tế</span><small>Supple handle, refined colour and an elegant drape, including Vitale Barberis Canonico selections.<span lang="vi">Mềm tay, màu sắc tinh tế và độ rũ thanh lịch, trong đó có các lựa chọn Vitale Barberis Canonico.</span></small></figcaption></figure>
      <figure class="st-motion st-motion-3"><img src="/media/2026/09/st-tailor-gallery-blush-silk-floral-dress.jpg" alt="Leaf embroidery on blush silk formalwear | Họa tiết lá thêu trên lễ phục lụa hồng phấn" loading="lazy" decoding="async"><figcaption><b>Vietnamese silk</b><span lang="vi">Lụa tơ tằm Việt Nam</span><small>Light, lustre and graceful movement for ceremonial and personal pieces.<span lang="vi">Ánh sắc, độ nhẹ và chuyển động mềm mại cho lễ phục cùng thiết kế riêng.</span></small></figcaption></figure>
    </div>
  </div>
</section>`;
  const consultationGuide = `
<section class="st-about-discovery" aria-labelledby="st-about-discovery-title">
  <div class="st-lux-shell st-about-discovery__shell">
    <header class="st-about-discovery__head st-motion st-motion-1">
      <p class="st-lux-eyebrow">PRIVATE TAILORING IN HO CHI MINH CITY <span lang="vi">MAY ĐO RIÊNG TẠI TP. HỒ CHÍ MINH</span></p>
      <h2 id="st-about-discovery-title">A clear place to begin.<span lang="vi">Một khởi đầu rõ ràng.</span></h2>
      <p>At our 258 Le Thanh Ton showroom, a consultation connects the occasion, cloth, fit and finishing before an order is confirmed.<span lang="vi">Tại showroom 258 Lê Thánh Tôn, buổi tư vấn kết nối dịp sử dụng, chất liệu, phom dáng và hoàn thiện trước khi xác nhận đơn may.</span></p>
    </header>
    <nav class="st-about-discovery__links" aria-label="S.T Tailor consultation paths | Lối vào tư vấn S.T Tailor">
      <a class="st-motion st-motion-1" href="/dich-vu/"><strong>BESPOKE TAILORING <span lang="vi">MAY ĐO RIÊNG</span></strong><small>Suits, shirts, formalwear and womenswear.<span lang="vi">Suit, sơ mi, lễ phục và trang phục nữ.</span></small><i aria-hidden="true">→</i></a>
      <a class="st-motion st-motion-2" href="/chinh-sua-trang-phuc/"><strong>CLOTHING ALTERATIONS <span lang="vi">CHỈNH SỬA TRANG PHỤC</span></strong><small>Practical refinements for garments you already own.<span lang="vi">Tinh chỉnh thực tế cho trang phục sẵn có.</span></small><i aria-hidden="true">→</i></a>
      <a class="st-motion st-motion-3" href="/lien-he/"><strong>PRIVATE CONSULTATION <span lang="vi">ĐẶT LỊCH TƯ VẤN</span></strong><small>Telephone, email, Messenger, Zalo, Instagram or WhatsApp.<span lang="vi">Điện thoại, email, Messenger, Zalo, Instagram hoặc WhatsApp.</span></small><i aria-hidden="true">→</i></a>
    </nav>
  </div>
</section>`;
  const galleryBridge = `
<section class="st-about-gallery-bridge" aria-labelledby="st-about-gallery-bridge-title">
  <div class="st-lux-shell">
    <a class="st-about-gallery-bridge__frame st-motion st-motion-2" href="/gallery/" aria-describedby="st-about-gallery-bridge-description">
      <figure><img src="/media/2026/09/st-tailor-floral-dinner-jacket-showroom.png" alt="Magenta and violet floral evening jacket in the S.T Tailor showroom | Áo khoác dự tiệc họa tiết hoa hồng tím tại showroom S.T Tailor" width="1086" height="1448" loading="lazy" decoding="async"></figure>
      <span class="st-about-gallery-bridge__copy">
        <span class="st-lux-eyebrow">THE S.T TAILOR GALLERY <span lang="vi">THƯ VIỆN HÌNH ẢNH S.T TAILOR</span></span>
        <strong id="st-about-gallery-bridge-title">See the work in full.<span lang="vi">Khám phá tác phẩm trọn vẹn.</span></strong>
        <small id="st-about-gallery-bridge-description">Cloth, fittings, finished garments and the showroom, gathered in one visual archive.<span lang="vi">Chất liệu, buổi thử đồ, trang phục hoàn thiện và showroom trong một thư viện hình ảnh.</span></small>
        <b>VIEW THE GALLERY <span lang="vi">XEM THƯ VIỆN HÌNH ẢNH</span><i aria-hidden="true">→</i></b>
      </span>
    </a>
  </div>
</section>`;
  html = `${html.slice(0, provenanceRange.end)}${clothHeritage}${consultationGuide}${galleryBridge}${html.slice(provenanceRange.end)}`;
  const [entrancePhoto, entranceAlt, entranceAltVi] = showroomEntrance.photos[0];
  const tripadvisor = `
<section class="st-tripadvisor" id="st-tripadvisor" aria-labelledby="st-tripadvisor-title" tabindex="-1">
  <div class="st-lux-shell st-tripadvisor__inner">
    <header class="st-tripadvisor__copy">
      <div>
        <p class="st-lux-eyebrow">TRIPADVISOR</p>
        <h2 id="st-tripadvisor-title">Reviews from our clients<span lang="vi">Đánh giá của khách hàng</span></h2>
      </div>
      <p>Read about fittings and showroom visits in our clients’ own words. If you’ve visited S.T Tailor, you’re welcome to share your experience on Tripadvisor.<span lang="vi">Đọc chia sẻ của khách sau khi ghé nhà may và thử đồ. Nếu đã đến S.T Tailor, bạn cũng có thể kể lại trải nghiệm của mình trên Tripadvisor.</span></p>
    </header>
    <article class="st-tripadvisor__card st-tripadvisor__card--reviews" aria-labelledby="st-tripadvisor-listing-title">
      <div class="st-tripadvisor__card-copy">
          <h3 id="st-tripadvisor-listing-title">S.T Tailor on Tripadvisor<span lang="vi">S.T Tailor trên Tripadvisor</span></h3>
          <p>Recent titles appear in the language each guest used. Open Tripadvisor for full reviews, the current rating and visitor photos.<span lang="vi">Tiêu đề các đánh giá gần đây được giữ nguyên theo lời khách viết. Mở Tripadvisor để đọc toàn bài, xem điểm hiện tại và ảnh do khách đăng.</span></p>
      </div>
      <div class="st-tripadvisor__embed" role="group" aria-label="Tripadvisor review preview / Xem trước đánh giá trên Tripadvisor" tabindex="-1">
        <a class="st-tripadvisor__skip" href="#st-tripadvisor-full-reviews"><span lang="en">Skip to full reviews</span><span lang="vi">Chuyển đến liên kết đọc đánh giá</span></a>
        <div class="st-tripadvisor__placeholder">
          <a class="st-tripadvisor__embed-link" href="${tripadvisorListing}" target="_blank" rel="noopener noreferrer" aria-describedby="st-tripadvisor-link-note">
            <span class="st-tripadvisor__embed-brand"><img src="/icons/tripadvisor-logomark.svg" alt="" width="36" height="23" decoding="async">Tripadvisor</span>
            <span class="st-tripadvisor__embed-caption">View reviews, ratings and photos<span lang="vi">Xem đánh giá, điểm số và hình ảnh</span></span>
          </a>
          <p class="st-tripadvisor__status" role="status" aria-atomic="true"></p>
          <button class="st-tripadvisor__retry" type="button" hidden>Reload review preview<span lang="vi">Tải lại phần xem trước</span></button>
        </div>
        <p id="st-review-keys" hidden>Use the arrow keys or type a few words from a title. Press Escape to move to the full reviews link.<span lang="vi">Dùng phím mũi tên hoặc gõ vài từ trong tiêu đề. Nhấn Esc để chuyển đến liên kết đọc đánh giá đầy đủ.</span></p>
        <iframe class="st-tripadvisor__frame" data-src="${tripadvisorEmbedPath}" title="Recent Tripadvisor review titles for S.T Tailor / Tiêu đề đánh giá gần đây của S.T Tailor trên Tripadvisor" aria-describedby="st-review-keys" loading="lazy" width="500" height="282" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe>
        <template data-review-unavailable>The preview couldn’t load. You can still open the reviews on Tripadvisor.<span lang="vi">Chưa tải được phần xem trước. Bạn vẫn có thể mở Tripadvisor để đọc đánh giá.</span></template>
        <template data-review-offline>Preview unavailable while you’re offline. It will reload when you reconnect.<span lang="vi">Chưa xem được đánh giá khi mất kết nối. Phần xem trước sẽ tự tải lại khi có mạng.</span></template>
        <template data-review-loading>Loading the review preview…<span lang="vi">Đang tải phần xem trước…</span></template>
        <template data-review-loaded>The review preview is ready.<span lang="vi">Phần xem trước đánh giá đã tải xong.</span></template>
      </div>
      <div class="st-tripadvisor__actions">
        <a class="st-tripadvisor__link" href="${tripadvisorListing}" id="st-tripadvisor-full-reviews" target="_blank" rel="noopener noreferrer" aria-describedby="st-tripadvisor-link-note"><span>Read the full reviews</span><span lang="vi">Đọc đánh giá đầy đủ</span></a>
        <a class="st-tripadvisor__link st-tripadvisor__link--outline" href="https://www.tripadvisor.com/UserReviewEdit-g293925-d34701232-S_T_Tailor-Ho_Chi_Minh_City.html" target="_blank" rel="noopener noreferrer" aria-describedby="st-tripadvisor-link-note"><span>Write a Tripadvisor review</span><span lang="vi">Viết đánh giá trên Tripadvisor</span></a>
      </div>
    </article>
    <article class="st-tripadvisor__card st-tripadvisor__card--visit" aria-labelledby="st-tripadvisor-visit-title">
      <div class="st-tripadvisor__card-copy">
        <h3 id="st-tripadvisor-visit-title">Visit S.T Tailor<span lang="vi">Ghé S.T Tailor</span></h3>
        <address>1st Floor, 258 Le Thanh Ton, Tan Dinh Ward, Ho Chi Minh City, Vietnam<span lang="vi">Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định, Thành phố Hồ Chí Minh, Việt Nam</span></address>
      </div>
      <div class="st-tripadvisor__arrival">
        <figure class="st-tripadvisor__entrance"><img class="st-tripadvisor__entrance-photo" src="${photoSource(entrancePhoto)}" alt="${xmlEscape(`${entranceAlt} | ${entranceAltVi}`)}" loading="lazy" decoding="async" fetchpriority="low"></figure>
        <div>
          <p class="st-tripadvisor__hours">Open daily, 09:00–20:00<span lang="vi">Mở cửa mỗi ngày, 09:00–20:00</span></p>
          <p>At number 258, look up for the illuminated waistcoat. The showroom is one floor above the street.<span lang="vi">Đến số 258, bạn hãy nhìn lên biển hiệu hình áo ghi lê phát sáng. Nhà may ở lầu 1.</span></p>
        </div>
        <div class="st-tripadvisor__arrival-links">
          <a href="${galleryAlbumRoute("fitting")}">See fitting photos <span lang="vi">Xem ảnh thử đồ</span></a>
          <a href="${fittingDetailsRoute}">Inside a jacket fitting <span lang="vi">Chi tiết một buổi thử áo khoác</span></a>
        </div>
      </div>
      <div class="st-tripadvisor__actions">
        <a class="st-tripadvisor__link st-tripadvisor__link--outline" href="/lien-he/#st-showroom-map"><span>Directions</span><span lang="vi">Chỉ đường</span></a>
        <a class="st-tripadvisor__link st-tripadvisor__link--outline" href="/lien-he/loi-vao-nha-may/"><span>Find the entrance</span><span lang="vi">Tìm lối vào nhà may</span></a>
      </div>
    </article>
    <p id="st-tripadvisor-link-note" hidden>Opens in a new tab. <span lang="vi">Mở trong thẻ mới.</span></p>
  </div>
</section>`;
  html = html.replace(/<section class="st-lux-business st-motion st-motion-1"[^>]*>/,
    (section) => `${showcaseHubLinks()}\n${tripadvisor}\n${section}`);
  return replaceVisibleAtelier(html);
}

function transformError(html) {
  return replaceVisibleAtelier(html)
    .replace(
      'This page has moved.<span lang="vi">Trang này đã được di chuyển.</span>',
      'Page not found.<span lang="vi">Không tìm thấy trang.</span>'
    )
    .replace(
      /<p>We could not find[\s\S]*?<\/p>/,
      '<p>The address may be mistyped or no longer available.<span lang="vi">Địa chỉ có thể bị gõ sai hoặc không còn được sử dụng.</span></p>'
    )
    .replace(
      /<div class="st-error-404__primary-actions">[\s\S]*?<\/div>/,
      '<div class="st-error-404__primary-actions"><a class="st-error-404__button st-error-404__button--dark" href="/">Back to Home <span lang="vi">Về trang chủ</span></a></div>'
    );
}

function transformPage(sourceFile, html, showcasePage) {
  const transforms = {
    "Home.html": transformHome,
    "Services.html": transformServices,
    "Pricing.html": transformPricing,
    "Contact.html": transformContact,
    "FittingFilm.html": (source) => source.replace("<!-- FITTING_FILM_PLAYER -->", fittingFilmPlayer("st-fitting-film-description")),
    "Payment.html": transformPayment,
    "Returns.html": () => clientCarePage("Returns.html"),
    "Shipping.html": () => clientCarePage("Shipping.html"),
    "Terms.html": () => clientCarePage("Terms.html"),
    "Privacy.html": () => clientCarePage("Privacy.html"),
    "About.html": transformAbout,
    "Error.html": transformError
  };
  const rendered = showcasePage ? transformShowcase(showcasePage, html) : (transforms[sourceFile] ?? replaceVisibleAtelier)(html);
  return layoutEditorialCopy(rendered)
    .replace(/\bclass="([^"]*)"/g, (_, classes) => `class="${classes.split(/\s+/).filter((name) => name && !/^st-motion(?:-\d+)?$/.test(name)).join(" ")}"`)
    .replaceAll("Confirm the work, finish and timing in writing.", "Discuss the work, finish and timing with us.")
    .replaceAll("Xác nhận hạng mục, hoàn thiện và thời gian bằng văn bản.", "Trao đổi hạng mục, hoàn thiện và thời gian cùng chúng tôi.")
    .replaceAll("written quotation", "quotation")
    .replaceAll("báo giá bằng văn bản", "báo giá")
    .replaceAll("Báo giá bằng văn bản", "Báo giá");
}

function localImageTags(html) {
  return [...html.matchAll(/<img\b[^>]*\bsrc="(\/media\/[^"]+)"[^>]*>/gi)];
}

function imagePaths(html) {
  return localImageTags(html).map(([, src]) => src);
}

function editorialImagePaths(html) {
  return imagePaths(html).filter((src) => !/(?:logo-sttailor|LinkedInLogo|chu-ky-)/i.test(src));
}

function galleryDetailImagePaths(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref="(\/media\/[^" ]+)" data-gallery-close-up>/g)].map(([, src]) => src);
}

const galleryDetailDescriptions = new Map(photoCollections.flatMap(({ photos }) => photos)
  .filter(([file]) => galleryCloseUps.has(file))
  .map(([file, english, vietnamese]) => [photoSource(file), [english, vietnamese]]));

function imageProperties(src, { width, height, responsive }) {
  // All thumbnails come from the same uncropped master, including portrait photos.
  const preview = responsive.find(item => item.width >= 320 && item.src.endsWith(".webp"));
  const extension = src.split(".").at(-1).toLowerCase();
  return {
    encodingFormat: extension === "jpg" ? "image/jpeg" : `image/${extension}`,
    ...(preview && { thumbnailUrl: `https://sttailor.com${preview.src}` }),
    width: { "@type": "QuantitativeValue", value: width, unitText: "px" },
    height: { "@type": "QuantitativeValue", value: height, unitText: "px" }
  };
}

function enrichGalleryCloseUpLinks(html) {
  return html.replace(/href="(\/media\/[^" ]+)" data-gallery-close-up>/g, (link, src) => {
    const { width, height, responsive } = imageManifest[decodeURIComponent(src.slice("/media/".length))];
    const candidates = responsive.filter((candidate) => candidate.width <= 1200);
    const sizes = `min(calc(100vw - 56px), 720px, ${(60 * width / height).toFixed(2)}vh)`;
    const alt = xmlEscape(galleryDetailDescriptions.get(src).join(" | "));
    return `data-preview-width="${width}" data-preview-height="${height}" data-preview-sizes="${sizes}" data-preview-srcset="${imageSourceSet(candidates)}" data-preview-alt="${alt}" ${link}`;
  });
}

function galleryCloseUpMetadata(html) {
  return galleryDetailImagePaths(html).map((src) => {
    const metadata = imageManifest[decodeURIComponent(src.slice("/media/".length))];
    const [name, alternateName] = galleryDetailDescriptions.get(src);
    return {
      "@type": "ImageObject", contentUrl: `https://sttailor.com${src}`,
      name, alternateName, caption: `${name} | ${alternateName}`,
      ...imageProperties(src, metadata)
    };
  });
}

function photographMetadata(html, primaryImage) {
  return localImageTags(html).map(([tag, src]) => {
    const contentUrl = `https://sttailor.com${src}`;
    if (contentUrl === primaryImage.contentUrl) return { "@id": primaryImage["@id"] };
    const caption = xmlUnescape(tag.match(/\balt="([^"]+)"/)?.[1] ?? "");
    const [name, alternateName] = caption.split(" | ");
    if (!name || !alternateName) throw new Error(`Photograph needs bilingual image metadata: ${src}`);
    const metadata = imageManifest[decodeURIComponent(src.slice("/media/".length))];
    return { "@type": "ImageObject", contentUrl, name, alternateName, caption, ...imageProperties(src, metadata) };
  });
}

function leadImagePreload(html) {
  // Use the same source and sizes as the picture the browser will render.
  // The home page handles its portrait crop with a separate media query.
  const lead = html.match(/<picture>(?<sources>(?:<source\b[^>]*>)*)<img\b[^>]*\bfetchpriority="high"[^>]*><\/picture>|(?<image><img\b[^>]*\bfetchpriority="high"[^>]*>)/i);
  const source = lead?.groups.sources?.match(/<source\b[^>]*>/i)?.[0] ?? lead?.groups.image;
  if (!source || /\smedia=/.test(source)) return "";
  const type = source.match(/\stype="([^"]+)"/)?.[1];
  const srcset = source.match(/\ssrcset="([^"]+)"/)?.[1];
  const sizes = source.match(/\ssizes="([^"]+)"/)?.[1];
  const src = source.match(/\ssrc="([^"]+)"/)?.[1];
  const attributes = srcset && sizes ? `imagesrcset="${srcset}" imagesizes="${sizes}"` : src ? `href="${src}"` : "";
  return attributes ? `<link rel="preload" as="image" ${type ? `type="${type}" ` : ""}${attributes} fetchpriority="high">` : "";
}

function efficientTileAvifs(webpCandidates, avifCandidates) {
  if (!avifCandidates?.length) return [];
  const paired = webpCandidates.map((webp) => [webp, avifCandidates.find(({ width }) => width === webp.width)]);
  if (paired.some(([, avif]) => !avif)) return [];
  const transfers = paired.map(([webp, avif]) => ({
    webp: statSync(path.join(dist, webp.src.slice(1))).size,
    avif: statSync(path.join(dist, avif.src.slice(1))).size,
    width: webp.width
  }));
  // Reuse existing encodes when all widths save at least 10% and at least one
  // phone-sized variant saves 8 KiB. Both formats follow the same layout sizes.
  if (transfers.some(({ webp, avif }) => avif > webp * 0.9) ||
      !transfers.some(({ webp, avif, width }) => width <= 768 && webp - avif >= 8 * 1024)) return [];
  return paired.map(([, avif]) => avif);
}

function enrichImageAttributes(html, { responsiveSizes, isGallery = false, isStory = false } = {}) {
  const localImages = html.replace(/<img\b[^>]*\bsrc="(\/media\/[^\"]+)"[^>]*>/gi, (tag, src) => {
    const asset = decodeURIComponent(src.replace(/^\/media\//, ""));
    const metadata = imageManifest[asset];
    if (!metadata) return tag;
    const gallerySizes = tag.match(/\sdata-gallery-sizes="([^"]+)"/);
    let output = gallerySizes ? tag.replace(gallerySizes[0], "") : tag;
    const isLeadImage = /\bfetchpriority="high"/i.test(output);
    if (metadata.width * 5 >= metadata.height * 4 && /\bst-showcase__hero-image\b/.test(output)) {
      output = output.replace(/<img\b/i, "<img data-natural-frame");
    }
    if (!/\bwidth="\d+"/i.test(output)) output = output.replace(/<img\b/i, `<img width="${metadata.width}"`);
    if (!/\bheight="\d+"/i.test(output)) output = output.replace(/<img\b/i, `<img height="${metadata.height}"`);
    if (isLeadImage) output = output.replace(/\sdecoding="async"/i, "");
    else if (!/\bdecoding=/i.test(output)) output = output.replace(/<img\b/i, '<img decoding="async"');
    if (/\bloading="lazy"/i.test(output) && !/\bfetchpriority=/i.test(output)) {
      output = output.replace(/<img\b/i, '<img fetchpriority="low"');
    }
    if (responsiveSizes && metadata.responsive?.length && !/\bsrcset=/i.test(output)) {
      const isHomeHero = src === homeHeroImage && /\bst-home-v6__hero-media\b/.test(output);
      const isGalleryHero = /\bst-gallery-hero__story-image\b/.test(output);
      const isSuitFitHero = /\bst-suit-fit__hero-image\b/.test(output);
      const isShowcaseCard = /\bst-showcase-card__photo\b/.test(output);
      const galleryTile = isGallery && !isLeadImage && /\bloading="lazy"/i.test(output);
      let candidates = metadata.responsive;
      if (galleryTile || isShowcaseCard) {
        // Keep phone, tablet and high-density variants within the tile's frame.
        // The largest eligible variant also serves photographs with smaller originals.
        const tileCandidates = candidates.filter(({ width }) => width <= 1200);
        const largest = tileCandidates.at(-1);
        candidates = tileCandidates.filter((candidate) => imageTileWidths.has(candidate.width) || candidate === largest);
      }
      const srcset = imageSourceSet(candidates);
      const sizes = isHomeHero ? homeHeroSizes : isGalleryHero ? galleryHeroSizes
        : /\bst-gallery-album__cover-image\b/.test(output) ? galleryAlbumCoverSizes(metadata)
        : isSuitFitHero ? suitFitHeroSizes
        : /\bst-showcase__hero-image\b/.test(output) ? showcaseHeroSizes(src, metadata)
        : /\bst-tripadvisor__entrance-photo\b/.test(output)
          ? "(max-width: 480px) calc(100vw - 66px), (max-width: 980px) calc(42.5vw - 47px), 210px"
        : /\bst-collection-plate\b/.test(output) ? collectionPreviewSizes
        : gallerySizes?.[1] ?? responsiveSizes;
      const lazyAuto = /\bloading="lazy"/i.test(output) ? "auto, " : "";
      output = output.replace(/<img\b/i, `<img srcset="${srcset}" sizes="${lazyAuto}${sizes}"`);
      let avifCandidates = [];
      // Editorial pages may show the same detail larger than its Gallery tile. Keep
      // the full WebP range, offering AVIF only when every width is smaller.
      const storyPhoto = isStory && !isLeadImage && Boolean(lazyAuto);
      if (galleryTile || storyPhoto || (isShowcaseCard && !isLeadImage)) {
        avifCandidates = efficientTileAvifs(candidates, metadata.responsive_avif);
      } else if (isLeadImage && !isHomeHero) {
        avifCandidates = metadata.responsive_avif ?? [];
        if (isShowcaseCard) avifCandidates = avifCandidates.filter(({ width }) => candidates.some((candidate) => candidate.width === width));
      }
      const responsiveImage = avifCandidates?.length
        ? `<picture><source type="image/avif" srcset="${imageSourceSet(avifCandidates)}" sizes="${lazyAuto}${sizes}">${output}</picture>`
        : output;
      if (galleryTile && /\bdata-gallery-fit-width\b/.test(output)) {
        // Give sizes="auto" the width of the contained photo in its 4:5 mat.
        const fitWidth = Math.min(100, 125 * metadata.width / metadata.height).toFixed(3);
        return `<span class="st-gallery-series__photo-frame" style="--st-gallery-image-width:${fitWidth}%">${responsiveImage}</span>`;
      }
      if (avifCandidates?.length) return responsiveImage;
    }
    if (src === homeHeroImage && metadata.portrait && /\bst-home-v6__hero-media\b/.test(output)) {
      return `<picture><source type="image/avif" media="${homeHeroPortraitMedia}" srcset="${imageSourceSet(metadata.portrait_avif)}" sizes="${homeHeroPortraitSizes}"><source media="${homeHeroPortraitMedia}" srcset="${imageSourceSet(metadata.portrait)}" sizes="${homeHeroPortraitSizes}"><source type="image/avif" media="${homeHeroLandscapeMedia}" srcset="${imageSourceSet(metadata.responsive_avif)}" sizes="${homeHeroSizes}">${output}</picture>`;
    }
    if (/\bst-home-editorial__photo\b/.test(output) && metadata.responsive?.length) {
      // Cap the full-width secondary photos at about 2× on phone screens.
      const phoneSources = metadata.responsive.filter(({ width }) => width <= 768);
      if (phoneSources.length) {
        const media = `(max-width: 440px)`;
        const sizes = `auto, calc(100vw - 34px)`;
        const avif = metadata.mobile_avif?.length
          ? `<source type="image/avif" media="${media}" srcset="${imageSourceSet(metadata.mobile_avif)}" sizes="${sizes}">`
          : "";
        // In the two-, three- and five-column layouts a card is at most
        // 360 CSS pixels wide. Reuse the smaller encodes up to 2x density
        // without limiting high-resolution tablets to a phone source.
        const compact = efficientTileAvifs(phoneSources.filter(({ width }) => width >= 360), metadata.mobile_avif);
        const grid = compact.length
          ? `<source type="image/avif" media="(min-width: 441px) and (min-resolution: 1.5dppx) and (max-resolution: 2dppx)" srcset="${imageSourceSet(compact)}" sizes="auto, ${homeEditorialSizes}">`
          : "";
        return `<picture>${avif}<source media="${media}" srcset="${imageSourceSet(phoneSources)}" sizes="${sizes}">${grid}${output}</picture>`;
      }
    }
    return output;
  });
  return localImages.replace(/<img\b[^>]*\bsrc="\/icons\/[^\"]+"[^>]*>/gi, (tag) => {
    let output = tag;
    if (/\balt=""/.test(output) && !/\baria-hidden=/.test(output)) output = output.replace(/<img\b/i, '<img aria-hidden="true"');
    if (!/\bwidth="\d+"/i.test(output)) output = output.replace(/<img\b/i, '<img width="24"');
    if (!/\bheight="\d+"/i.test(output)) output = output.replace(/<img\b/i, '<img height="24"');
    if (!/\bloading=/i.test(output)) output = output.replace(/<img\b/i, '<img loading="lazy"');
    if (!/\bdecoding=/i.test(output)) output = output.replace(/<img\b/i, '<img decoding="async"');
    return output;
  });
}

const buildTimestamp = new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
const previousPages = loadPublishedPages(process.env.INDEXNOW_PREVIOUS_MANIFEST, process.env.STTAILOR_PREVIOUS_SITEMAP);
const releaseCommit = buildRevision === "local" || !previousPages ? null
  : spawnSync("git", ["show", "-s", "--format=%cI", buildRevision], { cwd: root, encoding: "utf8" });
const releaseTime = releaseCommit?.status === 0 ? Date.parse(releaseCommit.stdout.trim()) : NaN;
const releaseDate = Number.isFinite(releaseTime) ? new Date(releaseTime).toISOString().replace(".000Z", "Z") : buildTimestamp;
if (buildRevision !== "local" && !previousPages) console.warn("Previous sitemap dates are unavailable. Using source history.");
// Shared navigation gained substantial page links on this date. Advance this
// only for a meaningful shared-content change, never for CSS, JS or copyright.
const sharedContentModified = "2026-11-27";
// Advance the relevant date when transformed copy changes, not for build fixes.
const derivedContentModified = {
  "Home.html": "2026-12-09",
  "About.html": "2026-12-10",
  "Gallery.html": "2026-11-30", "Payment.html": "2026-11-28",
  "ClientCare.html": "2026-11-28", "Returns.html": "2026-11-28", "Shipping.html": "2026-11-30",
  "Terms.html": "2026-10-18", "Privacy.html": "2026-10-18"
};
const photoStorySources = [
  "src/showcase-pages.js", "src/photo-stories.js", "src/portfolio-stories.js", "src/garment-collections.js", "src/commission-stories.js",
  "src/november-photo-stories.js", "src/raw-photo-collections.js", "src/fitting-detail-stories.js",
  "src/showroom-detail-bundles.js", "src/december-shirt-stories.js", "src/december-cloth-and-suit-stories.js",
  "src/december-garment-studies.js", "src/jacket-photo-studies.js", "src/december-still-studies.js",
  "src/showroom-pairings.js", "src/studio-studies.js", "src/collection-studies.js",
  "src/heritage-studies.js", "src/archive-studies.js", "src/detail-studies.js", "src/craft-studies.js",
  "src/tailoring-studies.js", "src/showroom-collection.js", "src/garment-details.js", "src/cloth-books.js"
];
const derivedContentInputs = {
  "Home.html": ["src/garment-collections.js"],
  "About.html": ["src/portfolio-stories.js", "source/tripadvisor-widget.html", "src/scripts/review-preview.js", "src/scripts/tripadvisor.js"],
  "Gallery.html": ["source/media", "src/gallery-albums.js", ...photoStorySources],
  "FittingFilm.html": ["src/fitting-film.js", "source/video"],
  "ShowcaseGarments.html": photoStorySources,
  "ShowcaseProjects.html": photoStorySources,
  "ShowcaseNinaCampos.html": ["src/commission-stories.js"],
  "ShowcaseNinaCamposTwoPortraits.html": ["src/commission-stories.js", "src/showcase-pages.js"],
  "ShowcasePaleWomensPleatedSuit.html": ["src/commission-stories.js", "src/showcase-pages.js"],
  "ShowcasePhotoStory.html": photoStorySources,
  "Returns.html": ["src/client-care-pages.js"],
  "Shipping.html": ["src/client-care-pages.js"],
  "Terms.html": ["src/client-care-pages.js"],
  "Privacy.html": ["src/client-care-pages.js"]
};
for (const route of archiveViews.keys()) {
  const page = showcasePages.find((entry) => entry.route === route);
  if (!page) throw new Error(`Missing showcase for archive photographs: ${route}`);
  const inputs = derivedContentInputs[page.source] ??= [];
  if (!inputs.includes("src/archive-studies.js")) inputs.push("src/archive-studies.js");
}
function lastModifiedFor(sourceFile, shareImage, body) {
  // Generated content and published photographs can change independently of the template.
  const derived = derivedContentInputs[sourceFile] ?? [];
  const images = derived.includes("source/media") ? [] : [...new Set([shareImage, ...editorialImagePaths(body)])]
    .map((image) => `source${decodeURIComponent(xmlUnescape(image))}`);
  const inputs = [`source/wordpress/${sourceFile}`, ...derived, ...images];
  const dirty = spawnSync("git", ["status", "--porcelain", "--", ...inputs], { cwd: root, encoding: "utf8" });
  if (dirty.status !== 0 || dirty.stdout.trim()) return buildTimestamp;
  const history = spawnSync("git", ["log", "-1", "--format=%cI", "--", ...inputs], { cwd: root, encoding: "utf8" });
  const committedAt = history.status === 0 ? Date.parse(history.stdout.trim()) : NaN;
  const recordedDate = [sharedContentModified, derivedContentModified[sourceFile]].filter(Boolean).sort().at(-1);
  // Manual content records use Ho Chi Minh City calendar dates. Compare those
  // against the exact commit instant but retain date precision when time is unknown.
  return committedAt >= Date.parse(`${recordedDate}T00:00:00+07:00`)
    ? new Date(committedAt).toISOString().replace(".000Z", "Z")
    : recordedDate;
}

function header(activePath, trail) {
  const nav = primaryNavigation.map(([href, label, vietnamese]) => {
    const state = activePath === href ? ' aria-current="page"' : trail.some((page) => page.href === href) ? " data-section-current" : "";
    return `<a href="${href}"${state}><span>${label}</span><span lang="vi">${vietnamese}</span></a>`;
  }).join("");
  return `<a class="st-skip-link" href="#main-content">Skip to content <span lang="vi">/ Chuyển đến nội dung</span></a>
<header class="st-site-header"><div class="st-site-header__bar">
  <a class="st-site-brand" href="/" aria-label="S.T Tailor home"><img src="/media/2026/09/logo-sttailor.png" alt="S.T Tailor" width="1239" height="1269" decoding="async"><span aria-hidden="true">S.T Tailor</span></a>
  <button class="st-nav-toggle" type="button" aria-label="Open navigation" aria-controls="primary-navigation" aria-expanded="false" aria-keyshortcuts="Alt+M" title="Menu · Alt+M" data-nav-toggle><i></i><i></i><i></i></button>
  <nav id="primary-navigation" class="st-site-nav" aria-label="Primary navigation" data-site-nav>${nav}</nav>
</div></header>`;
}

function footer(route) {
  const carePaths = clientCareGuides.map(({ route: href }) => href);
  const collectionPaths = carePaths.filter((href) => href.startsWith(`${clientCareHubRoute}sap-xep-giao-trang-phuc/`) ||
    href === `${clientCareHubRoute}nho-nguoi-nhan-trang-phuc/` || href.startsWith(`${clientCareHubRoute}bao-van-de-khi-nhan-do/`));
  const aftercarePaths = carePaths.filter((href) => href.startsWith(`${clientCareHubRoute}sua-chua-sau-khi-nhan-do/`) ||
    href.startsWith(`${clientCareHubRoute}mang-suit-khi-di-xa/`));
  const groups = [
    ["Showroom and contact", "Nhà may và liên hệ", ["/", "/gioi-thieu/", "/lien-he/", ...showroomGuides.map(({ route: href }) => href)]],
    ["Gallery and fitting film", "Thư viện ảnh và phim thử đồ", [galleryRoute, ...galleryAlbums.map(({ route: href }) => href), fittingFilmRoute]],
    ["Tailoring services", "Dịch vụ may đo", ["/dich-vu/", ...serviceRoutes.map((page) => page.route), "/bang-gia/"]],
    ["Tailoring guide", "Cẩm nang may đo", ["/cam-nang-may-do/"], guideDirectory],
    ["Client Care", "Chăm sóc khách hàng", [clientCareHubRoute], [
      ["Orders and appointments", "Đơn may và lịch hẹn", carePaths.filter((href) => !collectionPaths.includes(href) && !aftercarePaths.includes(href))],
      ["Collection and delivery", "Nhận đồ và giao hàng", collectionPaths],
      ["Care and repairs", "Bảo quản và sửa chữa", aftercarePaths],
      ["Payment and policies", "Thanh toán và chính sách", policyRoutes],
      ["Card and wallet guides", "Hướng dẫn dùng thẻ và ví", paymentGuides.map(({ route: href }) => href)]
    ]],
    ...showcaseHubs.map(({ route: hubRoute, labels, sections }) => {
      const entries = showcaseItemsFor(hubRoute);
      return [...labels, [hubRoute], sections.map(({ id, labels: sectionLabels }) => [
        ...sectionLabels, entries.filter((page) => page.section === id).map((page) => page.route)
      ])];
    })
  ];
  const directoryList = (paths) => `<div class="st-paths">${paths.map((href) => {
    const [title, translation] = pageLabels.get(href);
    return `<a href="${href}"${href === route ? ' aria-current="page"' : ''}>${xmlEscape(title)} <span lang="vi">${xmlEscape(translation)}</span></a>`;
  }).join("")}</div>`;
  const directory = groups.map(([english, vietnamese, paths, sections = []], groupIndex) => {
    const containsCurrentPage = paths.includes(route) || sections.some(([, , entries]) => entries.includes(route));
    const count = sections.reduce((total, [, , entries]) => total + entries.length, paths.length);
    return `
    <details name="st-site-directory"${containsCurrentPage ? " data-current-group" : ""}>
      <summary><span>${xmlEscape(english)}<span lang="vi">${xmlEscape(vietnamese)}</span></span>
        <small class="st-footer-directory__count">${count}<span> ${count === 1 ? "page" : "pages"} <span lang="vi">${count} trang</span></span></small>
      </summary>
      ${directoryList(paths)}
      ${sections.filter(([, , entries]) => entries.length).map(([title, translation, entries]) => `
      <details class="st-footer-directory__collection" name="st-directory-collection-${groupIndex}"${entries.includes(route) ? " open" : ""}>
        <summary><span>${xmlEscape(title)}<span lang="vi">${xmlEscape(translation)}</span></span></summary>
        ${directoryList(entries)}
      </details>`).join("")}
    </details>`;
  }).join("");
  return transformFooter(readSource("Footer.html"), route).replace("<!-- SITE_DIRECTORY -->", directory);
}

function documentFor(route, sourceFile, title, description, shareImage, shareImageAlt) {
  const showcasePage = showcasePages.find((page) => page.route === route);
  const showcaseHub = showcaseHubs.find(({ route: href }) => href === route);
  const isPaymentGuide = paymentGuides.some((page) => page.route === route);
  const isGallery = sourceFile === "Gallery.html";
  const markup = transformPage(sourceFile, isGallery ? galleryPages.get(route) : readSource(sourceFile), showcasePage);
  const hasEditorialGuideHero = isPaymentGuide || markup.includes('class="st-guide-hero__media');
  const responsiveSizes = {
    "/": homeEditorialSizes,
    // The square guide photo covers a 560px-tall frame on desktop.
    "/cam-nang-may-do/": "(max-width: 560px) calc(100vw - 28px), (max-width: 860px) calc(100vw - 48px), 560px",
    [liningGuide.route]: liningHeroSizes,
    [suitPiecesGuide.route]: "(max-width: 560px) calc(100vw - 28px), (max-width: 860px) calc(100vw - 48px), 480px",
    "/san-pham/": showcaseCardSizes,
    "/du-an/": showcaseCardSizes
  }[route] ?? (hasEditorialGuideHero ? editorialGuideHeroSizes : "(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 800px");
  const body = enrichImageAttributes(isGallery ? enrichGalleryCloseUpLinks(anchorPhotographs(markup)) : markup, {
    responsiveSizes: isGallery ? galleryPhotoSizes : responsiveSizes,
    isGallery, isStory: Boolean(showcasePage?.summary) || route === "/gioi-thieu/" || route === "/bang-gia/"
  });
  const lastModified = lastModifiedFor(sourceFile, shareImage, body);
  const canonical = `https://sttailor.com${route}`;
  const photoLink = isGallery ? `<link rel="describedby" href="${agentPhotoIndexPath}" type="application/json">` : "";
  const resourceLink = route === "/" ? `<link rel="ard" href="${ardPath}" type="application/json">` : "";
  const searchMetaTags = resourceLink + photoLink + Object.entries(agentSearchMetadata)
    .map(([name, value]) => `<meta name="agent:${name}" content="${xmlEscape(value)}">`)
    .join("");
  const discoveryLinks = sourceFile === "Error.html" ? "" : `<link rel="canonical" href="${canonical}"><link rel="alternate" href="https://sttailor.com${markdownPublicPath(route)}" type="text/markdown"><link rel="describedby" href="/llms.txt" type="text/plain"><link rel="describedby" href="/search-index.json" type="application/json"><link rel="alternate" type="application/atom+xml" title="S.T Tailor · Fitting journal / Nhật ký nhà may" href="https://sttailor.com/updates.xml">${searchMetaTags}`;
  const business = {
    "@type": ["LocalBusiness", "ClothingStore"],
    "@id": "https://sttailor.com/#business",
    name: "S.T Tailor",
    alternateName: ["S.T Tailor HCMC", "S.T Tailor Ho Chi Minh City"],
    legalName: "SON THINH TMDV COMPANY LIMITED",
    taxID: "0319232823",
    founder: { "@type": "Person", name: "Trịnh Hoành Sơn", jobTitle: "Founder & Tailoring Consultant" },
    url: "https://sttailor.com/",
    logo: { "@type": "ImageObject", url: "https://sttailor.com/media/2026/09/logo-sttailor-1000x1024.png" },
    image: ["https://sttailor.com/media/2026/06/store-sttailor-1.webp", "https://sttailor.com/media/2026/06/store-sttailor-4.webp", "https://sttailor.com/media/2026/09/fabric-focus-cloth-books.jpg"],
    description: "Bespoke tailoring, formalwear and clothing alterations in Ho Chi Minh City.",
    telephone: "+84 909 556 258",
    email: "contact.sttailor@gmail.com",
    address: { "@type": "PostalAddress", streetAddress: "1st Floor, 258 Le Thanh Ton, Tan Dinh Ward", addressLocality: "Ho Chi Minh City", addressRegion: "Ho Chi Minh City", postalCode: "71008", addressCountry: "VN" },
    geo: { "@type": "GeoCoordinates", ...showroomCoordinates },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "20:00" }],
    areaServed: [{ "@type": "City", name: "Ho Chi Minh City" }, { "@type": "Country", name: "Vietnam" }],
    contactPoint: { "@type": "ContactPoint", telephone: "+84 909 556 258", email: "contact.sttailor@gmail.com", contactType: "customer service", areaServed: "VN", availableLanguage: ["Vietnamese", "English"] },
    priceRange: "$$$",
    currenciesAccepted: "VND",
    paymentAccepted: "Cash (VND only), Bank Transfer, QR, Credit Card, Debit Card, Prepaid Card, Charge Card, Visa, Visa Debit, Visa Electron, Mastercard, Debit Mastercard, Maestro, American Express, JCB, UnionPay, Discover, Diners Club International, RuPay, NAPAS, Apple Pay, Google Pay, Samsung Pay (NFC)",
    hasMap: showroomPlaceUrl,
    knowsAbout: ["Bespoke tailoring", "Clothing alterations", "European suiting cloth", "Vietnamese silk", "Fittings and pattern cutting"],
    sameAs: officialProfiles.map(([, url]) => url)
  };
  // A change to the service directory should only update its landing pages.
  if (["/", "/gioi-thieu/", "/dich-vu/", "/lien-he/"].includes(route)) {
    Object.assign(business.logo, { width: 1000, height: 1024, caption: "S.T Tailor" });
    business.description = "S.T Tailor makes suits, shirts and occasionwear for men and women in Ho Chi Minh City. The showroom offers fittings and alterations daily, with Vietnamese silk and European suiting cloth available to view.";
    business.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "S.T Tailor services",
      alternateName: "Dịch vụ may đo S.T Tailor",
      itemListElement: serviceCatalog.map(({ route: serviceRoute, labels: [name, alternateName] }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, alternateName, url: `https://sttailor.com${serviceRoute}`, provider: { "@id": business["@id"] } }
      }))
    };
  }
  const isCollection = showcaseHub || isGallery || ["/cam-nang-may-do/", clientCareHubRoute].includes(route);
  const pageType = route === "/gioi-thieu/" ? "AboutPage" : route === "/lien-he/" ? "ContactPage" : isCollection ? "CollectionPage" : "WebPage";
  const alternateName = pageLabels.get(route)[1];
  const shareMetadata = imageManifest[shareImage.slice("/media/".length)];
  const primaryImageUrl = `https://sttailor.com${shareImage}`;
  const [imageName, imageNameVi] = shareImageAlt.split(/ (?:\||\/) /, 2);
  const primaryImageOfPage = {
    "@type": "ImageObject", "@id": `${canonical}#primaryimage`, url: primaryImageUrl, contentUrl: primaryImageUrl,
    name: imageName, alternateName: imageNameVi, caption: shareImageAlt, representativeOfPage: true,
    ...imageProperties(shareImage, shareMetadata)
  };
  const webPage = { "@type": pageType, "@id": `${canonical}#webpage`, url: canonical, name: title, alternateName, description, isPartOf: { "@id": "https://sttailor.com/#website" }, about: { "@id": business["@id"] }, primaryImageOfPage, inLanguage: ["en", "vi"], dateModified: lastModified };
  if (pageType === "AboutPage" || pageType === "ContactPage") webPage.mainEntity = { "@id": business["@id"] };
  const graph = [
    business,
    { "@type": "WebSite", "@id": "https://sttailor.com/#website", url: "https://sttailor.com/", name: "S.T Tailor", alternateName: ["S.T Tailor HCMC", "S.T Tailor Ho Chi Minh City"], inLanguage: ["en", "vi"], publisher: { "@id": "https://sttailor.com/#business" } },
    webPage,
    { "@type": "SiteNavigationElement", "@id": "https://sttailor.com/#navigation", name: primaryNavigation.map(([, label]) => label), url: primaryNavigation.map(([routePath]) => `https://sttailor.com${routePath}`) }
  ];
  if (["/", "/gioi-thieu/", "/lien-he/"].includes(route)) webPage.mainEntity = { "@id": "https://sttailor.com/#business" };
  if (route === "/dich-vu/") {
    graph.push({ "@type": "Service", "@id": `${canonical}#service`, name: "Bespoke tailoring and clothing alterations", alternateName: "May đo và sửa chữa trang phục", provider: { "@id": "https://sttailor.com/#business" }, areaServed: { "@type": "City", name: "Ho Chi Minh City" }, serviceType: ["Bespoke tailoring", "Formalwear", "Womenswear", "Clothing alterations"] });
    webPage.mainEntity = { "@id": `${canonical}#service` };
  }
  if (isGallery) {
    webPage.image = photographMetadata(body, primaryImageOfPage);
    const closeUpImages = galleryCloseUpMetadata(body);
    photoIndex.push(...photoEntries(route, primaryImageOfPage, webPage.image, closeUpImages));
    if (closeUpImages.length) webPage.associatedMedia = closeUpImages;
    const album = galleryAlbums.find((entry) => entry.route === route);
    if (album) {
      const galleryUrl = `https://sttailor.com${galleryRoute}`;
      graph.push({
        "@type": "CollectionPage", "@id": `${galleryUrl}#webpage`, url: galleryUrl,
        name: "Gallery", alternateName: "Thư viện ảnh", isPartOf: webPage.isPartOf
      });
      webPage.isPartOf = { "@id": `${galleryUrl}#webpage` };
    } else {
      webPage.hasPart = galleryAlbums.map(({ route: albumRoute, subjects }) => ({
        "@type": "CollectionPage", "@id": `https://sttailor.com${albumRoute}#webpage`,
        description: subjects.join(" | ")
      }));
    }
    const entries = album
      ? galleryAlbumSections(album.id, body.includes(`id="${galleryOverview.id}"`)).map((section) => ({ ...section, route: `${route}#${section.id}` }))
      : galleryAlbums;
    const items = entries.map(({ route: href, labels: [name, alternateName] }, index) => {
      const url = `https://sttailor.com${href}`;
      return {
        "@type": "ListItem", position: index + 1, name, alternateName, url,
        item: album ? { "@type": "WebPageElement", "@id": url } : { "@id": `${url}#webpage` }
      };
    });
    const listId = `${canonical}#${album ? "photo-series" : "images"}`;
    graph.push({
      "@type": "ItemList",
      "@id": listId,
      name: album?.labels[0] ?? "S.T Tailor Gallery albums",
      alternateName: album?.labels[1] ?? "Các album ảnh S.T Tailor",
      description: album ? `${album.description} | ${album.descriptionVi}` : "Bespoke tailoring, cloth, fittings, clients and showroom photographs. | Hình ảnh may đo, chất liệu, buổi thử đồ, khách hàng và showroom.",
      numberOfItems: items.length,
      itemListElement: items
    });
    webPage.mainEntity = { "@id": listId };
  }
  if (route === fittingFilmRoute) {
    graph.push({
      "@type": "VideoObject",
      "@id": `${canonical}#womenswear-fitting-film`,
      name: galleryFilm.name,
      description: galleryFilm.description,
      thumbnailUrl: `https://sttailor.com${galleryFilm.poster}`,
      contentUrl: `https://sttailor.com${galleryFilm.src}`,
      uploadDate: galleryFilm.publishedAt,
      duration: `PT${galleryFilm.duration}S`,
      isPartOf: { "@id": `${canonical}#webpage` },
      publisher: { "@id": "https://sttailor.com/#business" }
    });
    webPage.mainEntity = { "@id": `${canonical}#womenswear-fitting-film` };
  }
  if (route === "/cam-nang-may-do/") {
    graph.push({ "@type": "ItemList", "@id": `${canonical}#guides`, name: "S.T Tailor tailoring guide | Cẩm nang may đo S.T Tailor", numberOfItems: guideRoutes.length, itemListElement: guideRoutes.map(([url, english, vietnamese], index) => ({ "@type": "ListItem", position: index + 1, name: `${english} | ${vietnamese}`, url: `https://sttailor.com${url}` })) });
    webPage.mainEntity = { "@id": `${canonical}#guides` };
  }
  if (route === clientCareHubRoute) {
    const careListId = `${canonical}#client-care-resources`;
    const careRoutes = [...policyRoutes, ...clientCareGuides.map(({ route: href }) => href)];
    graph.push({
      "@type": "ItemList", "@id": careListId, name: "S.T Tailor Client Care",
      alternateName: "Chăm sóc khách hàng S.T Tailor", numberOfItems: careRoutes.length,
      itemListElement: careRoutes.map((href, index) => {
        const [name, alternateName] = pageLabels.get(href);
        return { "@type": "ListItem", position: index + 1, name, alternateName, url: `https://sttailor.com${href}` };
      })
    });
    webPage.mainEntity = { "@id": careListId };
  }
  if (route === paymentMethodsRoute) {
    const listId = `${canonical}#st-payment-guides`;
    graph.push({
      "@type": "ItemList", "@id": listId, name: "Card and wallet guides", alternateName: "Hướng dẫn dùng thẻ và ví",
      numberOfItems: paymentGuides.length, itemListElement: paymentGuides.map(({ route: href, labels: [name, alternateName] }, index) => ({
        "@type": "ListItem", position: index + 1, name, alternateName, url: `https://sttailor.com${href}`
      }))
    });
    webPage.mainEntity = { "@id": listId };
  }
  if (guideRoutes.some(([guideRoute]) => guideRoute === route) || isPaymentGuide ||
    clientCareGuides.some((page) => page.route === route) || showroomGuides.some((page) => page.route === route)) {
    graph.push({ "@type": "Article", "@id": `${canonical}#article`, headline: title.split(" | ")[0], alternativeHeadline: alternateName, description, image: `https://sttailor.com${shareImage}`, author: { "@id": "https://sttailor.com/#business" }, publisher: { "@id": "https://sttailor.com/#business" }, mainEntityOfPage: { "@id": `${canonical}#webpage` }, dateModified: lastModified, inLanguage: ["en", "vi"] });
    webPage.mainEntity = { "@id": `${canonical}#article` };
  }
  const service = serviceRoutes.find((page) => page.route === route);
  if (service) {
    const serviceId = `${canonical}#service`;
    graph.push({ "@type": "Service", "@id": serviceId, name: service.labels[0], alternateName: service.labels[1], description, url: canonical, image: `https://sttailor.com${shareImage}`, provider: { "@id": "https://sttailor.com/#business" }, areaServed: { "@type": "City", name: "Ho Chi Minh City" } });
    webPage.mainEntity = { "@id": serviceId };
  }
  if (showcaseHub) {
    const items = showcaseItemsFor(route);
    const listId = `${canonical}#work`;
    graph.push({
      "@type": "ItemList", "@id": listId, name: showcaseHub.labels.join(" | "), numberOfItems: items.length,
      itemListElement: items.map(({ route: href, labels }, index) => ({
        "@type": "ListItem", position: index + 1, name: labels.join(" | "), url: `https://sttailor.com${href}`
      }))
    });
    webPage.mainEntity = { "@id": listId };
  } else if (showcasePage) {
    const articleId = `${canonical}#article`;
    indexShowcasePhotos(photoShowcases, route, editorialImagePaths(body), shareImage, albumStories);
    const about = route.startsWith(ninaCampos.route)
      ? { "@type": "Person", "@id": `https://sttailor.com${ninaCampos.route}#person`, name: "Niña Campos", jobTitle: "Singer" }
      : { "@type": "Thing", name: showcasePage.labels[0], alternateName: showcasePage.labels[1] };
    graph.push({
      "@type": "Article", "@id": articleId, headline: showcasePage.labels[0], alternativeHeadline: alternateName, description,
      image: photographMetadata(body, primaryImageOfPage),
      about, dateModified: lastModified, inLanguage: ["en", "vi"],
      author: { "@id": business["@id"] }, publisher: { "@id": business["@id"] }, mainEntityOfPage: { "@id": webPage["@id"] }
    });
    webPage.mainEntity = { "@id": articleId };
  }
  const trail = breadcrumbTrail(route);
  if (trail.length) {
    const itemListElement = trail.map(({ href, english, vietnamese }, index) => ({
      "@type": "ListItem", position: index + 1, name: english, alternateName: vietnamese, item: `https://sttailor.com${href}`
    }));
    webPage.breadcrumb = { "@id": `${canonical}#breadcrumb` };
    graph.push({ "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement });
  }
  // Use the actual cover and the same bilingual section a reader sees in
  // the breadcrumbs. A deep fitting guide can sit several levels below it.
  if (primaryImageOfPage.thumbnailUrl) webPage.thumbnailUrl = primaryImageOfPage.thumbnailUrl;
  const mainEntity = graph.find((entity) => entity["@id"] === webPage.mainEntity?.["@id"]);
  if (mainEntity?.["@type"] === "Article") {
    mainEntity.url = canonical;
    mainEntity.articleSection = [trail[1].english, trail[1].vietnamese];
    if (webPage.thumbnailUrl) mainEntity.thumbnailUrl = webPage.thumbnailUrl;
  }
  const jsonLd = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script>`;
  const safeTitle = xmlEscape(title);
  const safeDescription = xmlEscape(description);
  const safeImageAlt = xmlEscape(shareImageAlt);
  const sharePreview = shareMetadata.share;
  const shareImageUrl = `https://sttailor.com${sharePreview.src}`;
  const shareDimensions = `<meta property="og:image:width" content="${sharePreview.width}"><meta property="og:image:height" content="${sharePreview.height}">`;
  let heroPreload = leadImagePreload(body);
  if (sourceFile === "Home.html" && shareMetadata?.portrait) {
    const landscapeSources = imageSourceSet(shareMetadata.responsive_avif);
    heroPreload = `<link rel="preload" as="image" type="image/avif" media="${homeHeroPortraitMedia}" imagesrcset="${imageSourceSet(shareMetadata.portrait_avif)}" imagesizes="${homeHeroPortraitSizes}" fetchpriority="high">` +
      `<link rel="preload" as="image" type="image/avif" media="${homeHeroLandscapeMedia}" imagesrcset="${landscapeSources}" imagesizes="${homeHeroSizes}" fetchpriority="high">`;
  }
  const isWatchPage = route === fittingFilmRoute;
  if (isWatchPage) {
    heroPreload = `<link rel="preload" as="image" href="${galleryFilm.poster}" fetchpriority="high">`;
  }
  const fontPreload = `<link rel="preload" href="/fonts/${vietnameseFont}" as="font" type="font/woff2" crossorigin>`;
  const noScriptNavigation = `<noscript><link rel="stylesheet" href="${noScriptNavHref}" media="(max-width: 980px)"></noscript>`;
  const tagManager = googleTagManagerHead;
  // Use the same primary entity for social previews and search markup.
  const openGraphType = isWatchPage ? "video.other" : mainEntity?.["@type"] === "Article" ? "article" : "website";
  let openGraphDetails = "";
  if (isWatchPage) {
    openGraphDetails = `<meta property="og:video" content="https://sttailor.com${galleryFilm.src}"><meta property="og:video:type" content="video/mp4">`;
  } else if (openGraphType === "article") {
    const section = trail[1];
    openGraphDetails = `<meta property="article:modified_time" content="${lastModified}"><meta property="article:section" content="${xmlEscape(section.english)}">`;
  }
  const siteHeader = enrichImageAttributes(header(route, trail), { responsiveSizes: "(max-width: 560px) 64px, (max-width: 980px) 72px, 80px" });
  const siteFooter = enrichImageAttributes(footer(sourceFile === "Error.html" ? null : route), { responsiveSizes: "160px" });
  const pageContent = separateVietnameseText(`${siteHeader}<main id="main-content" tabindex="-1">${breadcrumbNavigation(trail)}${body}</main>${siteFooter}`);
  const extraScript = sourceFile === "About.html" ? reviewPreviewHref
    : showcaseHub || route === galleryRoute ? finderHref : "";
  const reviewPreviewTag = extraScript ? `<script type="module" src="${extraScript}"></script>` : "";
  // The directory can contain hundreds of links. Start this small shared
  // module while the HTML streams, behind the stylesheet and cover photo.
  const navigationPreload = `<link rel="modulepreload" href="${scriptHref}" fetchpriority="low">`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${heroPreload}<link rel="stylesheet" href="${stylesheetHref}">${noScriptNavigation}${fontPreload}${navigationPreload}${tagManager}${analyticsTags}<meta name="description" content="${safeDescription}"><meta name="author" content="S.T Tailor"><meta name="application-name" content="S.T Tailor"><meta name="sttailor-build-revision" content="${buildRevision}"><meta name="color-scheme" content="light"><meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"><meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"><meta name="google-site-verification" content="e1RyHPdDirO6wJIxuZKKSIY6EXYb37XMfktIVl3aJz8"><meta name="p:domain_verify" content="78c108c3384a3aa9201fb90b99f0b225">${discoveryLinks}<link rel="icon" href="/icons/sttailor-favicon-48.png" type="image/png" sizes="48x48"><link rel="apple-touch-icon" href="/icons/sttailor-apple-touch-180.png" sizes="180x180"><link rel="manifest" href="/site.webmanifest"><meta property="og:title" content="${safeTitle}"><meta property="og:description" content="${safeDescription}"><meta property="og:type" content="${openGraphType}">${openGraphDetails}<meta property="og:url" content="${canonical}"><meta property="og:site_name" content="S.T Tailor"><meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="vi_VN"><meta property="og:image" content="${shareImageUrl}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${safeImageAlt}">${shareDimensions}<meta name="theme-color" content="${themeColor}"><title>${safeTitle}</title></head><body>${googleTagManagerNoScript}${metaPixelNoScript}<div class="st-site-frame">${pageContent}</div><script type="module" src="${scriptHref}"></script>${reviewPreviewTag}${jsonLd}</body></html>`;
  return { html, lastModified };
}

function collectAssetPaths() {
  const sourceFiles = new Set([...routes.map(([, file]) => file), "Error.html", "Footer.html"]);
  const unregistered = readdirSync(sourceRoot, { recursive: true })
    .filter((name) => /\.html$/i.test(name) && !sourceFiles.has(name));
  if (unregistered.length) throw new Error(`Versioned page templates without a route:\n${unregistered.join("\n")}`);
  const content = [...Array.from(sourceFiles, (file) => readFileSync(path.join(sourceRoot, file), "utf8")), readFileSync(path.join(sourceRoot, "CustomCSS.css"), "utf8")].join("\n");
  const matcher = /https?:\/\/sttailor\.com\/wp-content\/uploads\/([^\"' )]+)/g;
  const found = new Set(["2026/09/logo-sttailor.png", "2026/09/logo-sttailor-1000x1024.png"]);
  for (const match of content.matchAll(matcher)) found.add(match[1]);
  for (const [file] of franceClientPhotos) found.add(`2026/10/${file}`);
  for (const { photos } of photoCollections) {
    for (const [file] of photos) found.add(photoSource(file).slice("/media/".length));
  }
  return [...found].filter((asset) => !asset.includes(".."));
}

function copyAssets(assets) {
  for (const asset of assets) {
    const target = path.join(dist, "media", asset);
    mkdirSync(path.dirname(target), { recursive: true });
    copyFileSync(path.join(sourceMedia, asset), target);
  }
}

function copyGalleryFilm() {
  for (const publicPath of [galleryFilm.src, galleryFilm.poster]) {
    const source = path.join(root, "source", "video", path.basename(publicPath));
    if (!existsSync(source)) throw new Error(`Gallery film asset is missing: ${source}`);
    const target = path.join(dist, publicPath.slice(1));
    mkdirSync(path.dirname(target), { recursive: true });
    copyFileSync(source, target);
  }
}

function copyPublicPhotoArchives() {
  for (const [publicPath, expectedHash] of publicPhotoArchives) {
    const relativePath = publicPath.slice("/media/sources/".length);
    const contents = readFileSync(path.join(sourcePhotoArchive, relativePath));
    if (createHash("sha256").update(contents).digest("hex") !== expectedHash) {
      throw new Error(`Approved photo archive has changed: ${relativePath}`);
    }
    const target = path.join(dist, publicPath.slice(1));
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, contents);
  }
}

function copyIcons() {
  for (const iconPath of new Set(Object.values(iconPaths))) {
    if (!/^\/icons\/[a-z0-9-]+\.svg$/.test(iconPath)) throw new Error(`Invalid icon asset path: ${iconPath}`);
    const iconName = path.basename(iconPath);
    const original = path.join(sourceIcons, iconName);
    if (!existsSync(original)) throw new Error(`Missing local SVG icon: ${iconName}`);
    const target = path.join(dist, "icons", iconName);
    mkdirSync(path.dirname(target), { recursive: true });
    copyFileSync(original, target);
  }
}

function buildImageManifest() {
  // Previously shared links still request this portrait even though the
  // article has a different cover. Keep its fingerprinted JPEG available.
  const shareImages = [...new Set([
    ...routes.map(([, , , , image]) => image.slice("/media/".length)),
    "2026/11/st-tailor-silver-grey-waistcoat-client-arms-bent.webp"
  ])];
  const silkPhoto = pureSilkCollection.photos[0][0].slice("/media/".length);
  const sharePreviews = {
    [silkPhoto]: path.join(root, "source", "social", "st-tailor-100-percent-silk-collection.jpg")
  };
  const homeCards = [...transformHome(readSource("Home.html")).matchAll(/class="st-home-editorial__photo" src="\/media\/([^"]+)"/g)]
    .map(([, asset]) => asset);
  const galleryCovers = galleryAlbums.map(({ cover }) => cover);
  const guideHeroImages = routes.filter(([, file]) => usesGuideLayout(file)).map(([, , , , image]) => image);
  const showcaseImages = showcaseEntries.flatMap(({ image, thumbnail }) => thumbnail ? [image, thumbnail] : [image]);
  const featureImages = [...new Set([galleryHeroImage, ...guideHeroImages, ...showcaseImages]
    .map((asset) => asset.slice("/media/".length)).concat(galleryCovers))];
  // Send the growing image list over stdin to stay within the Windows process limit.
  const args = [path.join(root, "scripts", "build-image-manifest.py"), sourceMedia, path.join(dist, "image-manifest.json"), "--asset-plan-stdin"];
  const result = spawnSync("python", args, {
    encoding: "utf8", input: JSON.stringify({ shareImages, sharePreviews, homeCards, featureImages, galleryCovers, unscaledImages: paymentNetworkMarks })
  });
  if (result.error) throw new Error("Could not run the image manifest generator", { cause: result.error });
  if (result.status !== 0) throw new Error(`Image manifest generation failed:\n${result.stderr || result.stdout}`);
  imageManifest = JSON.parse(readFileSync(path.join(dist, "image-manifest.json"), "utf8"));
  // HTML always uses fingerprinted files. Each distinct width needs one
  // Worker route for its historical alias. Share the most common widths
  // across all collections and serve rare sizes directly from static assets.
  const frequencies = new Map();
  for (const image of Object.values(imageManifest)) {
    for (const { width } of image.responsive_avif ?? []) {
      frequencies.set(width, (frequencies.get(width) ?? 0) + 1);
    }
  }
  const sharedWidths = new Set([...frequencies]
    .sort(([a, countA], [b, countB]) => countB - countA || a - b)
    .slice(0, 64).map(([width]) => width));
  // Two common WebP widths free over 2,000 duplicate storage slots for
  // two additional routing rules. The HTML still uses immutable assets.
  const redirectTargets = new Set(renamedMedia.values());
  const aliases = new Map();
  for (const image of Object.values(imageManifest)) {
    const shared = [
      ...(image.responsive_avif ?? []).filter(item => sharedWidths.has(item.width)),
      ...image.responsive.filter(item => item.width === 360 || item.width === 480)
    ];
    for (const { src } of shared) {
      if (!/^\/media\/_responsive\/\d{4}\/\d{2}\/[\w.-]+-\d{1,5}-[a-f0-9]{12}\.(?:avif|webp)$/.test(src)) continue;
      const alias = src.replace(/-[a-f0-9]{12}(?=\.(?:webp|avif)$)/, "");
      // A retired address should still land directly on a static file.
      if (redirectTargets.has(alias)) continue;
      const file = path.join(dist, alias.slice(1));
      if (aliases.has(alias) || !readFileSync(file).equals(readFileSync(path.join(dist, src.slice(1))))) {
        throw new Error(`Conflicting responsive image alias: ${alias}`);
      }
      aliases.set(alias, src);
      rmSync(file);
    }
  }
  mkdirSync(path.join(root, "artifacts"), { recursive: true });
  writeFileSync(path.join(root, "artifacts", "responsive-aliases.json"), JSON.stringify(Object.fromEntries(aliases)));
  return Object.keys(imageManifest).length;
}

function assertGalleryPhotoCoverage(assets) {
  const brandAssets = new Set([
    "2026/06/chu-ky-Son.webp", "2026/06/chu-ky-thinh.webp",
    "2026/09/LinkedInLogo.png", "2026/09/logo-sttailor-1000x1024.png", "2026/09/logo-sttailor.png",
    ...paymentNetworkMarks
  ]);
  const gallery = [...galleryPages.values()].join("\n");
  const refs = imagePaths(gallery).map((src) => decodeURIComponent(src.slice("/media/".length)));
  const galleryAssets = new Set(refs);
  const closeUpPaths = galleryDetailImagePaths(gallery);
  for (const [detail, [overview]] of galleryCloseUps) {
    const detailPath = photoSource(detail);
    if (closeUpPaths.filter((src) => src === detailPath).length !== 1 || !galleryAssets.has(photoSource(overview).slice("/media/".length))) {
      throw new Error(`Gallery must display the wider photo and link once to its close-up: ${detailPath}`);
    }
  }
  const galleryViews = [...refs, ...closeUpPaths.map((src) => src.slice("/media/".length))];
  const photosByDigest = new Map();
  for (const asset of galleryViews) {
    const digest = createHash("sha256").update(readFileSync(path.join(sourceMedia, asset))).digest("hex");
    if (photosByDigest.has(digest)) {
      throw new Error(`Gallery photos have identical contents: ${photosByDigest.get(digest)} and ${asset}`);
    }
    photosByDigest.set(digest, asset);
  }
  const accessiblePhotos = new Set(galleryViews);
  const publishedAssets = new Set(assets);
  const sourceImages = readdirSync(sourceMedia, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(entry.name))
    .map((entry) => path.relative(sourceMedia, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"));
  const unpublished = sourceImages.filter((asset) => !publishedAssets.has(asset));
  const missingFromGallery = sourceImages.filter((asset) => !brandAssets.has(asset) && !accessiblePhotos.has(asset));
  if (unpublished.length || missingFromGallery.length) {
    throw new Error(`Versioned images missing from publication or the Gallery:\n${[...new Set([...unpublished, ...missingFromGallery])].join("\n")}`);
  }
}

const galleryPages = renderGallery(readSource("Gallery.html"));
const assets = collectAssetPaths();
if (!existsSync(sourceMedia)) throw new Error(`Versioned media source not found: ${sourceMedia}`);
const missingAssets = assets.filter((asset) => !existsSync(path.join(sourceMedia, asset)));
if (missingAssets.length) throw new Error(`Versioned media source is incomplete:\n${missingAssets.join("\n")}`);

// Windows can hold a transient handle on a freshly generated file. Node only
// retries EPERM/EBUSY cleanup when recursive removal is given retry settings.
// This keeps local validation reliable without changing deployed output.
rmSync(dist, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 });
mkdirSync(dist, { recursive: true });
assertGalleryPhotoCoverage(assets);
copyAssets(assets);
copyPublicPhotoArchives();
copyGalleryFilm();
copyIcons();
mkdirSync(path.join(dist, "fonts"), { recursive: true });
for (const file of [vietnameseFont, "OFL-Noto-Sans.txt"]) {
  copyFileSync(path.join(sourceFonts, file), path.join(dist, "fonts", file));
}
const imageCount = buildImageManifest();
mkdirSync(path.join(dist, "styles"), { recursive: true });
mkdirSync(path.join(dist, "scripts"), { recursive: true });

const noScriptNavCss = minifyCss({
  filename: "navigation-no-script.css",
  code: readFileSync(path.join(root, "src", "styles", "navigation-no-script.css")),
  minify: true
}).code;
const noScriptNavHref = fingerprintedAsset("/styles/navigation-no-script.css", noScriptNavCss);
writeFileSync(path.join(dist, noScriptNavHref.slice(1)), noScriptNavCss);

const wordpressCss = readFileSync(path.join(sourceRoot, "CustomCSS.css"), "utf8").replaceAll("https://sttailor.com/wp-content/uploads/", "/media/");
const standaloneCss = readFileSync(path.join(root, "src", "styles", "standalone-shell.css"), "utf8");
const galleryCss = readFileSync(path.join(root, "src", "styles", "gallery.css"), "utf8");
const finderCss = readFileSync(path.join(root, "src", "styles", "collection-finder.css"), "utf8");
const fullCustomCss = `${wordpressCss}\n\n/* Cloudflare Worker standalone shell. WordPress page CSS above remains the visual source of truth. */\n${standaloneCss.trimEnd()}\n\n${galleryCss.trimEnd()}\n\n${finderCss.trimEnd()}\n`;
// The editable export remains complete for owner maintenance. Only the served
// asset is minified, and its content hash keeps its immutable cache safe.
// These legacy page IDs are absent from every published route. Keep their
// reference CSS in CustomCSS-Full.css; prune selectors dedicated to them
// from the deployed bundle while retaining mixed selectors used elsewhere.
const compactCss = groupInteractionStates(fullCustomCss);
let productionCss = minifyCss({
  filename: "site.css",
  code: Buffer.from(compactCss),
  minify: true,
  unusedSymbols: ["st-home-v4", "st-home-v5", "st-refund-v1", "st-privacy-v5"]
}).code.toString();
writeFileSync(path.join(root, "CustomCSS-Full.css"), fullCustomCss, "utf8");
const siteScript = readFileSync(path.join(root, "src", "scripts", "site.js"), "utf8");
scriptHref = writeBrowserScript("site.js", siteScript, "esm");
const reviewPreviewScript = readFileSync(path.join(root, "src", "scripts", "review-preview.js"), "utf8");
const reviewPreviewHref = writeBrowserScript("review-preview.js", reviewPreviewScript, "esm");
const finderHref = writeBrowserScript("collection-finder.js",
  readFileSync(path.join(root, "src", "scripts", "collection-finder.js"), "utf8"), "esm", { legacyAlias: false });
const photoIndex = [];
const photoShowcases = new Map();
// Referenced photographs can recur in related articles. Only the series
// that actually shows a photograph in the album owns its story link.
const albumStories = new Map(photoCollections.flatMap(({ route, photos, includeReferencedPhotos }) =>
  photos.filter(([file]) => includeReferencedPhotos || !file.startsWith("/") || galleryCloseUps.has(file))
    .map(([file]) => [photoSource(file), route])));

// Keep only selector tokens between pages. Joining the full catalogue,
// including hundreds of identical footer links per page, retains a second
// UTF-16 copy of the entire site and all of its regular-expression matches.
const documentTokens = new Map();
const publishedTokens = new Set();
const externalVariables = new Set(["--st-dynamic-viewport-height"]);
function collectVariables(markup) {
  for (const match of markup.matchAll(/--[\w-]+/g)) externalVariables.add(match[0]);
}
function collectSymbols(markup) {
  const tokens = new Set();
  for (const match of markup.matchAll(/\s(?:class|id)=(['"])(.*?)\1/gs)) {
    for (const token of match[2].split(/\s+/)) {
      tokens.add(token);
      publishedTokens.add(token);
    }
  }
  collectVariables(markup);
  return tokens;
}
collectSymbols(readSource("Error.html"));
const routeLastModified = new Map();
for (const [route, sourceFile, title, description, shareImage, shareImageAlt] of routes) {
  const output = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  const { html, lastModified } = documentFor(route, sourceFile, title, description, shareImage, shareImageAlt);
  documentTokens.set(route, collectSymbols(html));
  routeLastModified.set(route, lastModified);
  mkdirSync(path.dirname(output), { recursive: true });
  writeFileSync(output, html, "utf8");
}
// Keep the full editable stylesheet, but omit project-specific selectors that
// cannot match any published page or class inserted by the site script. This
// deliberately ignores generic selectors and includes the 404 source so the
// cleanup cannot remove their styles by guessing from one viewport.
const usedBySiteScript = (symbol) => siteScript.includes(`"${symbol}"`) || siteScript.includes(`'${symbol}'`);
// Flatsome's retired WordPress chrome is absent from the standalone site.
// Compare complete class/ID tokens: substring matching confuses `header`
// with the retained `st-site-header` and keeps thousands of unused rules.
// Keep the editable export intact; prune only these known theme selectors.
const retiredThemeSymbols = ["header", "header-wrapper", "header-main", "header-bg", "header-bg-color", "logo",
  "header-logo-dark", "header-logo-sticky", "nav", "header-nav", "icon-menu", "icon-search", "icon-shopping-bag",
  "current-menu-item", "nav-dropdown", "sub-menu", "footer-wrapper", "header-bottom", "stuck", "mobile-nav",
  "header-logo", "footer", "footer-1", "footer-2", "section", "section-content", "section-bg", "bg-fill",
  "absolute-footer", "header-button", "menu-item", "button", "menu-item-button", "header-nav-main", "header-inner",
  "nav-spacing-xlarge", "nav-icon", "main-menu", "nav-left", "nav-right", "hide-for-medium", "flex-left",
  "flex-right", "show-for-medium"].filter((symbol) => !publishedTokens.has(symbol) &&
    // Analytics uses closest("header") and closest("footer") for native elements.
    // Neither creates a legacy class or ID with the same name.
    (symbol === "header" || symbol === "footer" || !usedBySiteScript(symbol)));
// Include the old refund callouts (str-) and home steps (st5-) in the same
// exact-token pass. A later page can reintroduce either without a CSS change.
const projectSymbols = [...new Set([...productionCss.matchAll(/[.#]((?:st-|stp-|stpr-|str-|st5-)[A-Za-z0-9_-]+)/g)].map((match) => match[1]))];
const unusedProjectSymbols = projectSymbols.filter((symbol) => !publishedTokens.has(symbol) && !usedBySiteScript(symbol));
// Preserve every original keyframe in the fallback. Only prune project
// variables without a consumer in CSS, page markup or browser scripts.
const runtimeSources = [siteScript, reviewPreviewScript, ...["tripadvisor.js", "collection-finder.js"]
  .map(name => readFileSync(path.join(root, "src", "scripts", name), "utf8"))];
for (const source of runtimeSources) collectVariables(source);
const unusedProperties = [...new Set([...productionCss.matchAll(/(--st[\w-]+):/g)].map(match => match[1]))]
  .filter(name => !productionCss.includes("var(" + name) && !externalVariables.has(name) &&
    !runtimeSources.some(source => source.includes(name)));
// The HTML pass replaces third-party icons with local files. Omit a
// legacy rule only when every selector requires one of the old hosts.
// Keep mixed selectors, including their specificity, unchanged.
const remoteIconSource = token => token.type === "attribute" && token.name === "src" &&
  token.operation?.operator === "substring" &&
  ["api.iconify.design", "cdn.simpleicons.org"].includes(token.operation.value);
const leanCss = minifyCss({
  visitor: {
    Rule: {
      style(rule) {
        if (rule.value.selectors.every(selector => selector.some(remoteIconSource))) return [];
      }
    }
  },
  filename: "site.css",
  code: Buffer.from(compactCss),
  minify: true,
  unusedSymbols: ["st-home-v4", "st-home-v5", "st-refund-v1", "st-privacy-v5", ...unusedProjectSymbols, ...retiredThemeSymbols, ...unusedProperties]
}).code.toString();
if (leanCss.length < productionCss.length) productionCss = leanCss;

// Share only complete, static declaration values. Keep the original cascade,
// including !important, and leave the editable WordPress export untouched.
// Route bundles and the error page use the same private variable names.
const sharedDeclarations = [];
for (const [property, name, value] of [
  ["-webkit-text-fill-color", "--st-fill-ink", "currentColor"],
  ["display", "--st-inline-flex", "inline-flex"],
  ["display", "--st-inline-block", "inline-block"],
  ["box-sizing", "--st-box", "border-box"],
  ["justify-content", "--st-distribute", "space-between"],
  ["font-family", "--st-legacy-serif", "Cormorant Garamond,Iowan Old Style,Palatino Linotype,Book Antiqua,Georgia,serif"],
  ["font-family", "--st-legacy-copy", "Segoe UI Variable Text,Segoe UI Variable,Segoe UI,-apple-system,BlinkMacSystemFont,Helvetica Neue,Noto Sans,Liberation Sans,Arial,sans-serif"],
  ["font-family", "--st-book-face", "Georgia,Times New Roman,serif"],
  ["grid-template-columns", "--st-track-action", "minmax(0,1fr) auto"],
  ["grid-template-columns", "--st-g1", "minmax(0,1fr)"],
  ["width", "--st-inner-width", "min(1180px,100% - 48px)"],
  ["grid-template-columns", "--st-grid-two", "repeat(2,minmax(0,1fr))"],
  ["grid-template-columns", "--st-grid-three", "repeat(3,minmax(0,1fr))"],
  ["grid-template-columns", "--st-grid-four", "repeat(4,minmax(0,1fr))"],
  ["font-variant-numeric", "--st-figures", "lining-nums tabular-nums"]
]) {
  if (productionCss.includes(name)) continue;
  const original = property + ":" + value;
  const factored = productionCss.replaceAll(original, (match, offset, css) => {
    const end = offset + match.length;
    return "{;".includes(css[offset - 1]) && (";}".includes(css[end]) || css.startsWith("!important", end))
      ? property + ":var(" + name + ")" : match;
  });
  const shared = factored + ":root{" + name + ":" + value + "}";
  // The next pass assigns compact names to private tokens. Account for
  // that saving when comparing short values such as a single grid track.
  const references = factored.split(name).length - 1;
  if (shared.length - (references + 1) * Math.max(0, name.length - 5) < productionCss.length) {
    productionCss = factored;
    sharedDeclarations.push(name + ":" + value);
  }
}
if (sharedDeclarations.length) productionCss += ":root{" + sharedDeclarations.join(";") + "}";
// Shorten private CSS variables once, before splitting by route. Keep the
// original names in the editable export and for all runtime consumers.
const reservedVariables = new Set([...productionCss.matchAll(/--[\w-]+/g)].map(m => m[0]));
const privateVariables = new Map();
// Give frequently used custom properties the shortest available names.
// Keep aliases independent of the page so the fallback has the same meaning.
const aliasLetters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const variableCounts = new Map();
for (const [, name] of productionCss.matchAll(/var\((--(?:st|guide-|album-|showcase-)[\w-]+)/g)) {
  variableCounts.set(name, (variableCounts.get(name) ?? 0) + 1);
}
let aliasCounter = 0;
const declarations = new Set([...productionCss.matchAll(/[{;](--(?:st|guide-|album-|showcase-)[\w-]+):/g)].map(match => match[1]));
const frequency = name => variableCounts.get(name) ?? 0;
for (const name of [...declarations].sort((a,b) => frequency(b) - frequency(a))) {
  if (privateVariables.has(name) || externalVariables.has(name) ||
      name.startsWith("--st-catalogue-rows-") || productionCss.includes("@property " + name)) continue;
  let alias;
  do {
    alias = "--" + (aliasLetters[aliasCounter] ?? "v" + (aliasCounter - aliasLetters.length).toString(36));
    aliasCounter++;
  } while (reservedVariables.has(alias) || externalVariables.has(alias));
  privateVariables.set(name, alias);
}
productionCss = productionCss.replace(/(var\(|[{;])(--(?:st|guide-|album-|showcase-)[\w-]+)(?=[,:)])/g,
  (_, prefix, name) => prefix + (privateVariables.get(name) ?? name));
const fallbackCss = groupSiblingSelectors(productionCss);
const fallbackStylesheetHref = fingerprintedAsset(stylesheetHref, fallbackCss);
writeFileSync(path.join(dist, fallbackStylesheetHref.slice(1)), fallbackCss, "utf8");
writeFileSync(path.join(dist, stylesheetHref.slice(1)), fallbackCss, "utf8");
const notFoundDocument = documentFor("/", "Error.html", "Page not found | S.T Tailor", "The requested S.T Tailor page was not found.", "/media/2026/06/store-sttailor-1.webp", "S.T Tailor showroom in Ho Chi Minh City").html
  .replace(stylesheetHref, fallbackStylesheetHref)
  .replace(/<meta name="robots" content="[^"]+">/, '<meta name="robots" content="noindex, follow">')
  .replace(/<meta name="googlebot" content="[^"]+">/, '<meta name="googlebot" content="noindex, follow">')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "");
// Match editorial selectors to their page markup. Shared script lookups can
// refer to another page's widget. Runtime navigation classes and vendor rules
// use other prefixes and stay outside this pruning. Identical bundles share a
// content-addressed URL. The complete site.css supports the 404 page.
const routeStyles = {};
const routeProjectSymbols = projectSymbols.filter((symbol) => !usedBySiteScript(symbol));
const legacyPageSymbols = ["st-home-v4", "st-home-v5", "st-refund-v1", "st-privacy-v5"];
const pageBundles = new Map();
function pageStyles(tokens) {
  const omitted = routeProjectSymbols.filter((symbol) => !tokens.has(symbol));
  const cacheKey = omitted.join(" ");
  if (pageBundles.has(cacheKey)) return pageBundles.get(cacheKey);
  const trimmed = minifyCss({
    filename: "site.css", code: Buffer.from(productionCss), minify: true,
    unusedSymbols: [...legacyPageSymbols, ...retiredThemeSymbols, ...omitted]
  }).code;
  // Pruning the last selector using an animation leaves its keyframes behind.
  // Only remove names that appear once, at their definition.
  const css = trimmed.toString();
  const unusedAnimations = Array.from(css.matchAll(/@keyframes (st[\w-]+)\{/g), ([, name]) => name)
    .filter(name => css.indexOf(name) === css.lastIndexOf(name) && !siteScript.includes(name));
  // The shared root still defines colours, grid tracks and type scales for
  // other routes. Only the private aliases can be pruned here. A property
  // used by markup or scripts never receives one of these names.
  const usedAliases = new Set(Array.from(css.matchAll(/var\(\s*(--[\w-]+)/g), match => match[1]));
  const unusedAliases = [...privateVariables.values()].filter(name => !usedAliases.has(name));
  const bundle = unusedAnimations.length || unusedAliases.length ? minifyCss({
    filename: "site.css", code: trimmed, minify: true, unusedSymbols: [...unusedAnimations, ...unusedAliases]
  }).code : trimmed;
  const grouped = Buffer.from(groupSiblingSelectors(bundle.toString()));
  pageBundles.set(cacheKey, grouped);
  return grouped;
}
function buildGuideStyles(pages) {
  const tokens = new Set();
  for (const [route] of pages) {
    for (const token of documentTokens.get(route)) tokens.add(token);
  }
  return pageStyles(tokens);
}
const guidePages = routes.filter(([, file]) => usesGuideLayout(file));
const guideStyles = buildGuideStyles(guidePages.filter(([route]) => !route.startsWith(paymentMethodsRoute)));
const paymentGuideStyles = buildGuideStyles(guidePages.filter(([route]) => route.startsWith(paymentMethodsRoute)));
for (const [route, sourceFile] of routes) {
  const pagePath = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  const pageHtml = readFileSync(pagePath, "utf8");
  let pageCss = route.startsWith(paymentMethodsRoute) ? paymentGuideStyles : guideStyles;
  if (!usesGuideLayout(sourceFile)) {
    pageCss = pageStyles(documentTokens.get(route));
  }
  const href = fingerprintedAsset("/styles/page.css", pageCss);
  writeFileSync(path.join(dist, href.slice(1)), pageCss);
  writeFileSync(pagePath, pageHtml.replace(stylesheetHref, href), "utf8");
  routeStyles[route] = { href, bytes: pageCss.length };
}
writeFileSync(path.join(dist, "404.html"), notFoundDocument, "utf8");
writeFileSync(path.join(dist, "not-found.html"), notFoundDocument, "utf8");
const tripadvisorScript = readFileSync(path.join(root, "src", "scripts", "tripadvisor.js"), "utf8");
const tripadvisorScriptHref = writeBrowserScript("tripadvisor.js", tripadvisorScript, "iife");
const tripadvisorEmbedDirectory = path.join(dist, tripadvisorEmbedPath.slice(1));
mkdirSync(tripadvisorEmbedDirectory, { recursive: true });
writeFileSync(path.join(tripadvisorEmbedDirectory, "index.html"), readFileSync(path.join(root, "source", "tripadvisor-widget.html"), "utf8")
  .replace("/scripts/tripadvisor.js", tripadvisorScriptHref), "utf8");
writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nContent-Signal: ${contentSignal}\n\nSitemap: https://sttailor.com/sitemap.xml\n`, "utf8");
writeFileSync(path.join(dist, indexNowKeyFile), `${indexNowKey}\n`, "utf8");
function xmlEscape(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}
function xmlUnescape(value) {
  const characters = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
  return value.replace(/&(amp|lt|gt|quot|apos);/g, (_, entity) => characters[entity]);
}
const indexNowPageSignatures = {};
const indexedAssetSignatures = new Map();
function indexedAssetSignature(asset) {
  if (!indexedAssetSignatures.has(asset)) {
    const bytes = readFileSync(path.join(dist, decodeURIComponent(asset.slice(1))));
    indexedAssetSignatures.set(asset, createHash("sha256").update(bytes).digest("hex"));
  }
  return indexedAssetSignatures.get(asset);
}

const articleUrls = new Set();
const sitemapEntries = routes.map(([route, , title, description, shareImage, shareImageAlt]) => {
  const pagePath = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  const pageHtml = readFileSync(pagePath, "utf8");
  const main = pageHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  // An album links directly to alternate detail crops of the same exposure.
  // Include them here so image crawlers can discover them without a repeated thumbnail.
  const imageLocations = new Set([shareImage, ...editorialImagePaths(main), ...galleryDetailImagePaths(main)]);
  const canonicalMarkdownPath = path.join(dist, markdownAssetPath(route).slice(1));
  const [, descriptionVi] = bilingualPageDescriptions(route, description);
  const markdown = pageMarkdown(main, { canonical: `https://sttailor.com${route}`, title, description, descriptionVi });
  mkdirSync(path.dirname(canonicalMarkdownPath), { recursive: true });
  // Discovery metadata and list formatting do not change the article's
  // content signature, publication history or IndexNow notification.
  const servedMarkdown = formatDirectoryLinks(markdown).replace("\n---\n\n", `\n${agentSearchFrontMatter}\n---\n\n`);
  writeFileSync(canonicalMarkdownPath, servedMarkdown, "utf8");
  const indexedAssets = [...imageLocations];
  if (route === fittingFilmRoute) indexedAssets.push(galleryFilm.src, galleryFilm.poster);
  const schemaTag = pageHtml.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  const schema = JSON.parse(schemaTag[1]);
  if (schema["@graph"].some(entry => entry["@type"] === "Article")) articleUrls.add(`https://sttailor.com${route}`);
  // Publication dates and the shared shell can change without a change to this page's content.
  // An expanded image description for an existing article does not make the
  // story new. Compare the same ordered source URLs used in earlier releases.
  const pageContent = JSON.stringify({ markdown, shareImageAlt, schema, media: indexedAssets.map(indexedAssetSignature) },
    function (key, value) {
      if (key === "dateModified") return undefined;
      if (key === "image" && this["@type"] === "Article" && Array.isArray(value)) {
        return value.map(photo => photo.contentUrl ?? `https://sttailor.com${shareImage}`);
      }
      return value;
    });
  const signature = createHash("sha256").update(pageContent).digest("hex");
  indexNowPageSignatures[route] = signature;
  const sourceDate = routeLastModified.get(route) ?? buildTimestamp;
  const lastModified = pageModificationDate(previousPages, route, signature, sourceDate, releaseDate, buildTimestamp);
  routeLastModified.set(route, lastModified);
  // Keep update times in search and feed metadata. The showroom footer is undated.
  if (lastModified !== sourceDate) {
    const updatedSchema = schemaTag[0].replaceAll(`"dateModified":"${sourceDate}"`, `"dateModified":"${lastModified}"`);
    if (updatedSchema === schemaTag[0]) throw new Error(`Missing dateModified on ${route}`);
    const updatedPage = pageHtml.replace(schemaTag[0], () => updatedSchema)
      .replace(`property="article:modified_time" content="${sourceDate}"`, `property="article:modified_time" content="${lastModified}"`);
    writeFileSync(pagePath, updatedPage, "utf8");
  }
  if (imageLocations.size > 1000) throw new Error(`${route} exceeds the sitemap limit of 1,000 images per page.`);
  const imageEntries = [...imageLocations].map((src) => `<image:image><image:loc>https://sttailor.com${xmlEscape(src)}</image:loc></image:image>`).join("");
  const videoEntry = route === fittingFilmRoute
    ? `<video:video><video:thumbnail_loc>https://sttailor.com${galleryFilm.poster}</video:thumbnail_loc><video:title>${xmlEscape(galleryFilm.name)}</video:title><video:description>${xmlEscape(galleryFilm.description)}</video:description><video:content_loc>https://sttailor.com${galleryFilm.src}</video:content_loc><video:duration>${galleryFilm.duration}</video:duration><video:publication_date>${galleryFilm.publishedAt}</video:publication_date></video:video>`
    : "";
  return `\n  <url><loc>https://sttailor.com${route}</loc><lastmod>${lastModified}</lastmod>${imageEntries}${videoEntry}</url>`;
}).join("");
writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">${sitemapEntries}\n</urlset>\n`, "utf8");
writeFileSync(path.join(dist, "site.webmanifest"), JSON.stringify({ name: "S.T Tailor", short_name: "S.T Tailor", description: "Bespoke tailoring and clothing alterations in Ho Chi Minh City.", start_url: "/", scope: "/", display: "standalone", background_color: "#f3e1c5", theme_color: themeColor, icons: [{ src: "/icons/sttailor-app-192.png", sizes: "192x192", type: "image/png", purpose: "any" }, { src: "/icons/sttailor-app-large-512.png", sizes: "512x512", type: "image/png", purpose: "any" }] }, null, 2), "utf8");
mkdirSync(path.join(dist, ".well-known"), { recursive: true });
copyFileSync(path.join(root, "source", "security.txt"), path.join(dist, ".well-known", "security.txt"));
copyFileSync(path.join(root, "source", "auth.md"), path.join(dist, "auth.md"));
for (const [url, document] of agentManifests) {
  writeFileSync(path.join(dist, url.slice(1)), JSON.stringify(document, null, 2).normalize("NFC") + "\n", "utf8");
}
const skills = publicSkills.map(skill => {
  const text = readFileSync(path.join(root, "source", "agent-skills", skill.name + ".md"), "utf8");
  const artifact = `---\nname: ${skill.name}\ndescription: ${JSON.stringify(skill.description)}\n---\n\n${text.trim()}\n`
    .replaceAll("\r\n", "\n").normalize("NFC");
  const file = path.join(dist, skill.url.slice(1));
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, artifact, "utf8");
  return { ...skill, digest: "sha256:" + createHash("sha256").update(artifact).digest("hex") };
});
writeFileSync(path.join(dist, skillIndexPath.slice(1)), JSON.stringify({
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills
}, null, 2) + "\n", "utf8");
writeFileSync(path.join(dist, "st-tailor.vcf"), showroomContactCard(), "utf8");
const llmsLink = ([route, , , description]) => {
  const [english, vietnamese] = bilingualPageDescriptions(route, description);
  return `- [${pageLabels.get(route).join(" / ")}](https://sttailor.com${markdownPublicPath(route)}): ${english} / ${vietnamese}`;
};
const guidePaths = new Set(["/cam-nang-may-do/", ...guideRoutes.map(([route]) => route)]);
const showcasePaths = new Set(showcasePages.map(({ route }) => route));
const clientCarePaths = new Set([clientCareHubRoute, ...policyRoutes, ...clientCareGuides.map(({ route }) => route), ...paymentGuides.map(({ route }) => route)]);
const galleryPaths = new Set([galleryRoute, ...galleryAlbums.map(({ route }) => route)]);
const llmsSections = [
  ["Showroom and services / Nhà may và dịch vụ", routes.filter(([route]) => !clientCarePaths.has(route) && !guidePaths.has(route) && !showcasePaths.has(route) && !galleryPaths.has(route))],
  ["Gallery / Thư viện ảnh", routes.filter(([route]) => galleryPaths.has(route))],
  ...showcaseHubs.map(({ route: hubRoute, labels }) => [labels.join(" / "), routes.filter(([route]) => route.startsWith(hubRoute))]),
  ["Tailoring guide / Cẩm nang may đo", routes.filter(([route]) => guidePaths.has(route))],
  ["Client Care / Chăm sóc khách hàng", routes.filter(([route]) => clientCarePaths.has(route))]
].map(([heading, entries]) => `## ${heading}\n\n${entries.map(llmsLink).join("\n")}`).join("\n\n");
writeFileSync(path.join(dist, "llms.txt"), `# S.T Tailor

> Bespoke tailoring, clothing alterations and private fittings in Ho Chi Minh City. May đo, chỉnh sửa trang phục và tư vấn riêng tại Thành phố Hồ Chí Minh.

Showroom: 1st Floor, 258 Le Thanh Ton, Tan Dinh Ward, Ho Chi Minh City, Vietnam. Open daily, 09:00–20:00 (Asia/Ho_Chi_Minh). Walk-ins are welcome and appointments are available.

Địa chỉ: Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định, Thành phố Hồ Chí Minh, Việt Nam. Mở cửa mỗi ngày từ 09:00 đến 20:00. Khách có thể ghé trực tiếp hoặc đặt lịch hẹn.

Services include bespoke and made-to-measure suits, shirts, formalwear, womenswear and clothing alterations. The cloth selection includes European fabrics, such as Vitale Barberis Canonico, alongside Vietnamese silk. The pages below contain both English and Vietnamese.

S.T Tailor nhận may đo suit, sơ mi, lễ phục, trang phục nữ và chỉnh sửa trang phục. Nhà may giới thiệu vải châu Âu, trong đó có Vitale Barberis Canonico, cùng lụa tơ tằm Việt Nam. Các trang bên dưới có nội dung tiếng Anh và tiếng Việt.

[XML sitemap / Sơ đồ trang web XML](https://sttailor.com/sitemap.xml)
[Latest articles in Atom / Bài viết mới cập nhật qua Atom](https://sttailor.com/updates.xml)

[Public access without sign-in / Truy cập không cần đăng nhập](https://sttailor.com/auth.md)

[Showroom, photographs, cloth and Client Care / Đường đến nhà may, hình ảnh, chất liệu và chăm sóc khách hàng](https://sttailor.com${skillIndexPath})

For a fitting, check [how to visit](https://sttailor.com/lien-he/) and [starting prices](https://sttailor.com/bang-gia/). Compare [finished garments](https://sttailor.com/san-pham/) with [client fittings and projects](https://sttailor.com/du-an/). A photograph shows the cut and finish. Check the swatch reference for fibre content and origin.

Trước buổi thử đồ, bạn có thể xem [đường đến nhà may](https://sttailor.com/lien-he/) và [bảng giá tham khảo](https://sttailor.com/bang-gia/). Hãy đối chiếu [trang phục đã hoàn thiện](https://sttailor.com/san-pham/) với [hình ảnh thử đồ và các dự án](https://sttailor.com/du-an/) để chọn phom dáng. Khi cần biết thành phần sợi và xuất xứ, hãy tra theo mã mẫu vải.

[Guide and API directory / Danh mục hướng dẫn và API](https://sttailor.com${ardPath}) · [Website access for personal agents / Quyền truy cập trang web dành cho trợ lý cá nhân](https://sttailor.com${poppyPath})

[Public search API catalog / Danh mục API tìm kiếm công khai](https://sttailor.com${agentApiCatalogPath}) · [OpenAPI description / Mô tả OpenAPI](https://sttailor.com${agentSearchDescriptionPath})

Search in English or Vietnamese with \`GET ${agentSearchEndpoint}\`. Results include relevant passages and page links in Markdown.

Tìm kiếm bằng tiếng Anh hoặc tiếng Việt qua \`GET ${agentSearchEndpoint}\`. Kết quả ở định dạng Markdown, gồm các đoạn nội dung liên quan và đường dẫn đến từng trang.

If the search service is temporarily unavailable, match titles locally in \`/search-index.json\` and captions in \`/photo-index.json\`. Use the bilingual Markdown page links below to check each result. Retry after the interval in the \`Retry-After\` header if provided.

Nếu dịch vụ tìm kiếm tạm thời gián đoạn, hãy tra tiêu đề trong \`/search-index.json\` và chú thích ảnh trong \`/photo-index.json\`. Dùng các đường dẫn Markdown song ngữ bên dưới để kiểm tra từng kết quả. Thử lại sau khoảng thời gian trong tiêu đề phản hồi \`Retry-After\` nếu có.

Browsers with WebMCP can use \`search_st_tailor\` with a \`query\` containing English or Vietnamese title keywords or a page path. This read-only tool searches the current page directory locally.

Trình duyệt hỗ trợ WebMCP có thể dùng \`search_st_tailor\` với tham số \`query\` là từ khóa trong tiêu đề tiếng Anh, tiếng Việt hoặc đường dẫn. Công cụ chỉ đọc danh mục trang ngay trong trình duyệt.

On the [Gallery](https://sttailor.com/gallery/), search_st_tailor_photos accepts a query such as "navy lapel" or "ve áo". It returns bilingual captions and direct links to photographs. The [photo index](https://sttailor.com/photo-index.json) also works independently of hosted search.

Trong [thư viện ảnh](https://sttailor.com/gallery/), công cụ search_st_tailor_photos nhận từ khóa về màu sắc, trang phục hoặc chi tiết may. Kết quả gồm chú thích song ngữ và đường dẫn đến từng ảnh. Bạn có thể tra trực tiếp [danh mục ảnh](https://sttailor.com/photo-index.json) khi dịch vụ tìm kiếm tạm gián đoạn.

For a first look, use the optional \`thumbnailUrl\` in the photograph index. The \`image\` field links to the original. Keep the fragment in \`url\` to open the photograph in its album. Follow \`showcase\` when available for the garment details.

Trong danh mục ảnh, dùng \`thumbnailUrl\` để xem nhanh nếu có và \`image\` để xem ảnh gốc. Giữ phần sau dấu # trong \`url\` để mở đúng ảnh trong bộ sưu tập. Nếu có \`showcase\`, hãy theo đường dẫn này để xem chi tiết trang phục.

[Bilingual page index in JSON / Danh mục trang song ngữ dạng JSON](https://sttailor.com${agentPageIndexPath})

Each entry includes the page’s parent, last modification date and lead photograph with its caption. Follow the Markdown link for the full text.

Mỗi mục có đường dẫn đến trang cấp trên, ngày cập nhật và ảnh chính kèm chú thích. Mở liên kết Markdown để đọc toàn văn.

[Photograph index in JSON / Danh mục ảnh dạng JSON](https://sttailor.com${agentPhotoIndexPath})

Search the English and Vietnamese captions locally. Each result links to the photograph in its album and the original image file. When present, the showcase field links to a garment or project page featuring that photograph.

Tìm trong chú thích tiếng Việt và tiếng Anh. Mỗi kết quả có đường dẫn đến vị trí ảnh trong thư viện và tệp ảnh gốc. Nếu có, trường showcase dẫn đến bài giới thiệu sản phẩm hoặc dự án có ảnh đó.

For a garment detail, match \`photos[].showcase\` to \`pages[].url\` and read the linked Markdown. Use \`photos[].url\` to show the exact photograph in its album. Check that both indexes have the same \`revision\` before combining results.

Để tìm hiểu một chi tiết may, đối chiếu \`photos[].showcase\` với \`pages[].url\` rồi mở bài viết ở định dạng Markdown. Dùng \`photos[].url\` để xem đúng ảnh trong bộ sưu tập. Trước khi ghép kết quả, kiểm tra xem hai danh mục có cùng mã phiên bản \`revision\` hay không.

The OpenAPI description also specifies the \`QUERY\` method. Send the search terms as UTF-8 plain text or in the \`q\` field of a JSON object.

Bản mô tả OpenAPI cũng nêu cách dùng phương thức \`QUERY\`. Gửi nội dung tìm kiếm dưới dạng văn bản thuần UTF-8 hoặc trong trường \`q\` của đối tượng JSON.

Use the direct links below to read each page in bilingual Markdown. When available, the canonical page URL also serves Markdown in response to the HTTP header \`Accept: text/markdown\`.

Dùng các liên kết bên dưới để mở bản Markdown song ngữ của từng trang. Khi tính năng này khả dụng, URL chính thức của trang cũng trả về bản Markdown khi nhận tiêu đề HTTP \`Accept: text/markdown\`.

## Direct contact / Liên hệ trực tiếp

- [Telephone / Điện thoại](tel:+84909556258): +84 909 556 258
- [Email](mailto:contact.sttailor@gmail.com): contact.sttailor@gmail.com
- [Messenger](https://m.me/sttailor.hcm)
- [Zalo](https://zalo.me/0909556258)
- [Instagram](https://www.instagram.com/sttailorhcm/)
- [WhatsApp](https://wa.me/84909556258)

## Visit and reviews / Chỉ đường và đánh giá

- [Google Maps directions / Chỉ đường trên Google Maps](${showroomDirectionsUrl})
- [Tripadvisor listing / Trang S.T Tailor trên Tripadvisor](${tripadvisorListing})

## Official profiles / Kênh chính thức

${officialProfiles.map(([label, url]) => `- [${label}](${url})`).join("\n")}

## Plan a visit or commission / Chuẩn bị đến nhà may hoặc đặt may

- [Showroom and directions / Địa chỉ và chỉ đường](https://sttailor.com/lien-he/#st-showroom-map) for the first-floor entrance, hours and direct contact channels.
- [Starting prices / Giá khởi điểm](https://sttailor.com/bang-gia/) for a budget in Vietnamese dong before choosing cloth and fittings.
- [Finished garments / Trang phục hoàn thiện](https://sttailor.com/san-pham/) for photographs and construction details. [Projects and collaborations / Dự án và hợp tác](https://sttailor.com/du-an/) for fittings, conference formalwear and stagewear.
- [Vietnamese silk / Lụa Việt Nam](https://sttailor.com/chon-vai-may-do/lua-viet-nam/) for mulberry silk, with guidance on drape, opacity and care. [Gallery / Thư viện ảnh](https://sttailor.com/gallery/) for the fifteen albums.
- [The 100% Silk Collection / Bộ sưu tập lụa 100%](https://sttailor.com${pureSilkCollection.route}) for the ivory layered look and fitting guidance.
- [Client Care / Chăm sóc khách hàng](https://sttailor.com/cham-soc-khach-hang/) for ordering, payment in VND, collection, alterations and aftercare.

Các trang trên giúp bạn tìm lối lên nhà may, xem giá khởi điểm và tham khảo trang phục đã hoàn thiện. Trước khi đặt may, bạn có thể xem các album về chất liệu và buổi thử đồ, rồi đọc hướng dẫn về thanh toán, nhận đồ và bảo quản trang phục.

${llmsSections}
`.normalize("NFC"), "utf8");
const pageIndex = routes.map(([route, , , description, image, caption]) => {
  const [titleEn, titleVi] = pageLabels.get(route);
  const [descriptionEn, descriptionVi] = bilingualPageDescriptions(route, description);
  const parent = breadcrumbTrail(route).at(-2);
  return {
    url: `https://sttailor.com${route}`,
    markdown: `https://sttailor.com${markdownPublicPath(route)}`,
    parent: parent ? `https://sttailor.com${parent.href}` : null,
    modified: routeLastModified.get(route),
    image: { url: `https://sttailor.com${image}`, caption },
    title: { en: titleEn, vi: titleVi },
    description: { en: descriptionEn, vi: descriptionVi }
  };
});
writeFileSync(path.join(dist, "updates.xml"), updatesFeed(pageIndex.filter(page => articleUrls.has(page.url))), "utf8");
writeFileSync(path.join(dist, agentPageIndexPath.slice(1)), `${JSON.stringify({ revision: buildRevision, pages: pageIndex }).normalize("NFC")}\n`, "utf8");
for (const photo of photoIndex) {
  const match = photoShowcases.get(new URL(photo.image).pathname);
  if (match) photo.showcase = match.url;
}
writeFileSync(path.join(dist, agentPhotoIndexPath.slice(1)), `${JSON.stringify({ revision: buildRevision, photos: photoIndex }).normalize("NFC")}\n`, "utf8");
const assetHeaders = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN
  Strict-Transport-Security: ${strictTransportSecurity}
  Content-Security-Policy: base-uri 'self'; object-src 'none'; frame-ancestors 'self'; upgrade-insecure-requests

/fonts/${vietnameseFont}
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=31536000, immutable

/styles/*
  Cache-Control: public, max-age=31536000, immutable

/styles/site.css
  ! Cache-Control
  Cache-Control: public, max-age=0, must-revalidate

/scripts/*
  Cache-Control: public, max-age=31536000, immutable

/scripts/site.js
  ! Cache-Control
  Cache-Control: public, max-age=0, must-revalidate

/scripts/review-preview.js
  ! Cache-Control
  Cache-Control: public, max-age=0, must-revalidate

/scripts/tripadvisor.js
  ! Cache-Control
  Cache-Control: public, max-age=0, must-revalidate

/icons/*
  Cache-Control: public, max-age=604800

/media/*
  Cache-Control: public, max-age=604800

/media/_responsive/*
  ! Cache-Control
  Cache-Control: public, max-age=86400

`;
writeFileSync(path.join(dist, "_headers"), assetHeaders, "utf8");
writeFileSync(path.join(dist, "build-manifest.json"), JSON.stringify({ source: "source/wordpress", sourceMedia: "source/media", revision: buildRevision, routes: routes.map(([route]) => route), routeStyles, tripadvisorScriptHref, indexNowPageSignatures, localUploadAssets: assets.length, imageMetadata: imageCount, galleryDuplicateCheck: "passed" }, null, 2), "utf8");
console.log(`Built ${routes.length} routes from the versioned WordPress reference with ${assets.length} local upload assets and dimensions for ${imageCount} images.`);
