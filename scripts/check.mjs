import { clientCareFailures } from "./client-care-contract.mjs";
import { businessProfileFailures, hasContactIntroduction, hasOfficialDiscoveryProfiles, showroomMapFailures } from "./business-profile-contract.mjs";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { createHash, webcrypto } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";
import { indexNowKey, indexNowKeyFile } from "../src/indexnow.js";
import { legacyRoutes } from "../src/legacy-routes.js";
import { fittingFilm } from "../src/fitting-film.js";
import { inlineScriptHashes, strictTransportSecurity, tripadvisorEmbedPath } from "../src/security-policy.js";
import { paymentNetworkMarks, tailoringPages } from "../src/tailoring-pages.js";
import { showcaseHubs, showcasePages, showcaseThumbnailKey } from "../src/showcase-pages.js";
import { ninaCampos } from "../src/commission-stories.js";
import { galleryCloseUps, photoCollections, photoSource } from "../src/photo-stories.js";
import { galleryAlbumRoute, galleryAlbums, galleryGroups, galleryRoute, gallerySeriesMoves } from "../src/gallery-albums.js";
import { showroomDetailCollections } from "../src/showroom-detail-bundles.js";
import { decemberShirtCollections } from "../src/december-shirt-stories.js";
import { clientCareHubRoute } from "../src/client-care-pages.js";
import { publicPhotoArchiveDownloads, publicPhotoArchives } from "../src/public-photo-archives.js";
import { agentApiCatalogPath, agentPageIndexPath, agentPhotoIndexPath, agentSearchDescriptionPath, agentSearchEndpoint, agentSearchFrontMatter, contentSignal, inspectAgentSearchMetadata, markdownAssetPath, markdownPublicPath } from "../src/agent-discovery.js";
import { showroomDirectionsUrl } from "../src/showroom-map.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(root, "source", "wordpress");
const dist = path.join(root, "dist");
const manifest = JSON.parse(readFileSync(path.join(dist, "build-manifest.json"), "utf8"));
const imageManifest = JSON.parse(readFileSync(path.join(dist, "image-manifest.json"), "utf8"));
const failures = [];
const expectedRoutes = ["/", "/gioi-thieu/", "/dich-vu/", galleryRoute, "/phim-thu-do/", "/bang-gia/", "/phuong-thuc-thanh-toan/", "/lien-he/", "/cam-nang-may-do/", "/chon-vai-may-do/", "/quy-trinh-thu-do/", "/chinh-sua-trang-phuc/", "/bao-quan-giat-la/", clientCareHubRoute, "/doi-tra-hoan-tien/", "/chinh-sach-van-chuyen/", "/dieu-khoan-dieu-kien/", "/chinh-sach-bao-mat/", ...[...tailoringPages, ...showcasePages, ...galleryAlbums].map(({ route }) => route)];
const contextualLinks = new Map(expectedRoutes.map((route) => [route, new Set()]));
const utf8 = new TextDecoder("utf-8", { fatal: true });
const pageTitles = new Set();
const pageDescriptions = new Set();
const escapedMetadataCharacter = /&(?:amp|lt|gt|quot|apos);/g;
const decodedMetadataCharacter = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'" };
const decodeAttributes = (value) => value?.replace(escapedMetadataCharacter, (entity) => decodedMetadataCharacter[entity]);
const missingTranslationSpace = /(?:[^\s>]|<\/(?:a|b|em|i|small|span|strong)>)<(?:b|em|small|span)\b[^>]*\slang="vi"[^>]*>(?=\S)/i;
const pageEditorialImages = new Map();
const pageDiscovery = new Map();
const anchorIds = new Map();
const noScriptNavigationPattern = /<noscript><link rel="stylesheet" href="(\/styles\/navigation-no-script-[a-f0-9]{12}\.css)" media="\(max-width: 980px\)"><\/noscript>/;
const expectedCatalogRoutes = [
  ...tailoringPages.filter(({ source }) => source.startsWith("Service")).map(({ route }) => route),
  "/chinh-sua-trang-phuc/", "/chon-vai-may-do/"
];
const siteCssSymbols = new Set([...readFileSync(path.join(dist, "styles", "site.css"), "utf8").matchAll(/[.#]((?:st-|stp-|stpr-)[A-Za-z0-9_-]+)/g)].map((match) => match[1]));

function visibleAndAccessibleText(html) {
  const alts = [...html.matchAll(/\balt=(['"])([\s\S]*?)\1/gi)].map((match) => match[2]);
  const text = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  return `${text} ${alts.join(" ")}`;
}

function matchesPublishedImage(photo) {
  const asset = photo?.contentUrl?.match(/^https:\/\/sttailor\.com\/media\/([^?#]+)$/)?.[1];
  const metadata = asset && imageManifest[decodeURIComponent(asset)];
  if (!metadata) return false;
  const mime = { jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", png: "image/png" };
  if (photo.encodingFormat !== mime[asset.split(".").at(-1).toLowerCase()]) return false;
  const thumbnails = metadata.responsive.filter(item => item.width >= 320 && item.src.endsWith(".webp"));
  if (thumbnails.length ? photo.thumbnailUrl !== "https://sttailor.com" + thumbnails[0].src : photo.thumbnailUrl != null) return false;
  return ["width", "height"].every((axis) => {
    const size = photo[axis];
    return size?.["@type"] === "QuantitativeValue" && size.unitText === "px" &&
      Number.isInteger(size.value) && size.value > 0 && size.value === metadata[axis];
  });
}

if (manifest.source !== "source/wordpress" || manifest.sourceMedia !== "source/media") failures.push("Build did not use the versioned WordPress and media source.");
if (!manifest.revision || !/^(local|[0-9a-f]{40})$/i.test(manifest.revision)) failures.push("Build manifest does not contain a valid deployment revision.");
if (JSON.stringify(manifest.routes) !== JSON.stringify(expectedRoutes)) failures.push("Published route set does not match the approved site map.");
const expectedHtml = new Set([...expectedRoutes, tripadvisorEmbedPath].map((route) => `${route.slice(1)}index.html`));
expectedHtml.add("404.html");
expectedHtml.add("not-found.html");
const generatedHtml = readdirSync(dist, { recursive: true }).map((file) => file.split(path.sep).join("/")).filter((file) => file.endsWith(".html"));
if (generatedHtml.length !== expectedHtml.size || generatedHtml.some((file) => !expectedHtml.has(file))) {
  failures.push("Generated HTML must match the canonical route inventory, Tripadvisor embed and 404 documents.");
}
const tripadvisorEmbed = readFileSync(path.join(dist, tripadvisorEmbedPath.slice(1), "index.html"), "utf8");
if (!tripadvisorEmbed.includes('name="robots" content="noindex, follow"') || !tripadvisorEmbed.includes('class="st-tripadvisor__fallback"') || !tripadvisorEmbed.includes('<template data-review-provider="https://www.jscache.com/wejs?wtype=selfserveprop') || !tripadvisorEmbed.includes("&amp;nreviews=4")) failures.push("The Tripadvisor embed needs its official review snippets, fallback and noindex directive.");
const fingerprints = new Map();
for (const asset of ["/scripts/site.js", "/scripts/review-preview.js", "/scripts/tripadvisor.js", "/styles/site.css"]) {
  const contents = readFileSync(path.join(dist, asset.slice(1)));
  const version = createHash("sha256").update(contents).digest("hex").slice(0, 12);
  const extension = path.posix.extname(asset);
  const fingerprinted = `${asset.slice(0, -extension.length)}-${version}${extension}`;
  const file = path.join(dist, fingerprinted.slice(1));
  if (!existsSync(file) || !contents.equals(readFileSync(file))) failures.push(`Missing or mismatched fingerprinted asset: ${fingerprinted}`);
  if (extension === ".js" && contents.length >= statSync(path.join(root, `src${asset}`)).size) {
    failures.push(`The published browser script was not reduced: ${asset}`);
  }
  fingerprints.set(asset, fingerprinted);
}
if (manifest.tripadvisorScriptHref !== fingerprints.get("/scripts/tripadvisor.js") ||
    !tripadvisorEmbed.includes(`<script defer src="${manifest.tripadvisorScriptHref}"></script>`)) {
  failures.push("The Tripadvisor embed and its manifest must agree on the fingerprinted local script.");
}
const homePage = readFileSync(path.join(dist, "index.html"), "utf8");
const noScriptNavPath = homePage.match(noScriptNavigationPattern)?.[1];
const noScriptNavFile = noScriptNavPath && path.join(dist, noScriptNavPath.slice(1));
if (!noScriptNavFile || !existsSync(noScriptNavFile)) failures.push("The mobile navigation fallback stylesheet is missing.");
else {
  const css = readFileSync(noScriptNavFile);
  const hash = createHash("sha256").update(css).digest("hex").slice(0, 12);
  if (noScriptNavPath !== `/styles/navigation-no-script-${hash}.css` || css.length > 1500) {
    failures.push("The mobile navigation fallback must use a small, fingerprinted stylesheet.");
  }
}

const secondaryAvifPattern = /<picture><source type="image\/avif" srcset="([^"]+)" sizes="(auto, [^"]+)">(<img\b[^>]+>)<\/picture>/g;
const avifStoryPhotos = [];
for (const route of expectedRoutes) {
  const page = route === "/" ? path.join(dist, "index.html") : path.join(dist, route.slice(1), "index.html");
  if (!existsSync(page)) {
    failures.push(`Missing page: ${route}`);
    continue;
  }
  const html = utf8.decode(readFileSync(page));
  if (!html.includes(`<script type="module" src="${fingerprints.get("/scripts/site.js")}"></script>`)) failures.push(`Page must load the fingerprinted site script: ${route}`);
  const searchable = ["/gallery/", "/san-pham/", "/du-an/"].includes(route);
  const lookupScripts = [...html.matchAll(/<script type="module" src="\/scripts\/collection-finder-([a-f0-9]{12})\.js"><\/script>/g)];
  if (lookupScripts.length !== Number(searchable) || html.includes('id="st-work-query"') !== searchable ||
      html.includes(`data-photo-index="${agentPhotoIndexPath}"`) !== (route === galleryRoute)) {
    failures.push(`Collection search must load only on the three collection indexes: ${route}`);
  }
  for (const [, digest] of lookupScripts) {
    const script = readFileSync(path.join(dist, "scripts", `collection-finder-${digest}.js`));
    if (!createHash("sha256").update(script).digest("hex").startsWith(digest)) failures.push("The finder cache key is stale.");
  }
  const reviewPreview = `<script type="module" src="${fingerprints.get("/scripts/review-preview.js")}"></script>`;
  if (html.includes(reviewPreview) !== (route === "/gioi-thieu/")) failures.push(`Only About should load the fingerprinted Tripadvisor review preview: ${route}`);
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!body.trim() || /\btype="application\/ld\+json"/i.test(attributes)) continue;
    const hash = createHash("sha256").update(body.replace(/\r\n?/g, "\n")).digest("base64");
    if (!inlineScriptHashes.includes(hash)) failures.push(`Executable inline script is absent from the CSP on ${route}: ${hash}`);
  }
  const noScriptNav = html.match(noScriptNavigationPattern);
  if (!noScriptNav || noScriptNav[1] !== noScriptNavPath) failures.push(`Missing shared mobile navigation fallback: ${route}`);
  const pageStylesheets = [...html.replace(noScriptNavigationPattern, "").matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((match) => match[1]);
  const stylesheet = manifest.routeStyles?.[route];
  if (pageStylesheets.length !== 1 || pageStylesheets[0] !== stylesheet?.href || !/^\/styles\/page-[a-f0-9]{12}\.css$/.test(stylesheet?.href ?? "")) {
    failures.push(`Missing or duplicated page stylesheet: ${route}`);
  } else {
    const file = path.join(dist, stylesheet.href.slice(1));
    if (!existsSync(file)) failures.push(`Missing stylesheet asset: ${route}`);
    else {
      const contents = readFileSync(file);
      const hash = createHash("sha256").update(contents).digest("hex").slice(0, 12);
      if (stylesheet.href !== `/styles/page-${hash}.css`) failures.push(`Stylesheet content hash is incorrect: ${route}`);
      if (contents.length !== stylesheet.bytes || contents.length > statSync(path.join(dist, "styles", "site.css")).size) failures.push(`Page stylesheet size is incorrect or larger than the site bundle: ${route}`);
      const sharedGuideStyleRoute = route.startsWith("/phuong-thuc-thanh-toan/") ? "/phuong-thuc-thanh-toan/visa/" : "/cam-nang-may-do/";
      if (html.includes('class="st-guide-page ') && (
        stylesheet.href !== manifest.routeStyles?.[sharedGuideStyleRoute]?.href ||
        contents.length > 80000 || !contents.includes(Buffer.from(".st-guide-hero"))
      )) failures.push(`Guide stylesheet must be shared, complete and under 80 KB: ${route}`);
      if (!contents.includes(Buffer.from(".st-site-header")) || !contents.includes(Buffer.from(".st-site-nav"))) failures.push(`Page stylesheet lost common navigation: ${route}`);
      if (!/\.st-footer-directory__groups \.st-paths>a::?after\{[^}]*content:attr\(href\)/.test(contents.toString())) failures.push(`Missing visible directory paths on ${route}`);
      if (!contents.includes(Buffer.from("(max-width:980px)")) || !contents.includes(Buffer.from("--st-dynamic-viewport-height:100vh"))) failures.push(`Page stylesheet lost mobile navigation fallbacks: ${route}`);
      const restoredSymbols = [...new Set([...contents.toString().matchAll(/[.#]((?:st-|stp-|stpr-)[A-Za-z0-9_-]+)/g)].map((match) => match[1]))].filter((symbol) => !siteCssSymbols.has(symbol));
      if (restoredSymbols.length) failures.push(`Page stylesheet restored selectors removed from the common bundle on ${route}: ${restoredSymbols.join(", ")}`);
    }
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? "";
  const titleLength = title.replace(escapedMetadataCharacter, " ").length;
  const descriptionLength = description.replace(escapedMetadataCharacter, " ").length;
  if (titleLength < 30 || titleLength > 65) failures.push(`SEO title length is outside the useful range: ${route}`);
  if (descriptionLength < 100 || descriptionLength > 170) failures.push(`SEO description length is outside the useful range: ${route}`);
  pageTitles.add(title);
  pageDescriptions.add(description);
  if (!html.includes("st-site-header") || !html.includes("st-footer-v7 st-footer-v8")) failures.push(`Missing shared navigation or footer: ${route}`);
  if (!html.startsWith('<!doctype html><html lang="en">')) failures.push(`Primary document language is incorrect: ${route}`);
  if (missingTranslationSpace.test(html)) failures.push(`Inline translations must keep a text boundary on ${route}.`);
  if ((html.match(/<main\b/gi) ?? []).length !== 1 || (html.match(/<\/main>/gi) ?? []).length !== 1) failures.push(`Page must contain exactly one main landmark: ${route}`);
  if ((html.match(/<h1\b/g) ?? []).length !== 1) failures.push(`Page must contain exactly one H1: ${route}`);
  const headingStack = [];
  for (const [tag, name] of html.matchAll(/<\/?(h[1-6])\b[^>]*>/gi)) {
    if (tag.startsWith("</")) {
      if (headingStack.pop() !== name.toLowerCase()) failures.push(`Mismatched heading closing tag on ${route}: ${tag}`);
    } else {
      if (headingStack.length) failures.push(`Nested heading on ${route}: ${tag}`);
      headingStack.push(name.toLowerCase());
    }
  }
  if (headingStack.length) failures.push(`Unclosed heading on ${route}`);
  const pageIds = new Set([...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((match) => match[1]));
  for (const [, attribute, ids] of html.matchAll(/\b(aria-labelledby|aria-describedby|aria-controls)="([^"]+)"/gi)) {
    for (const id of ids.trim().split(/\s+/)) {
      if (!pageIds.has(id)) failures.push(`Missing ${attribute} target on ${route}: ${id}`);
    }
  }
  const mainContent = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const guideBody = mainContent.split(/<div class="[^"\n]*\bst-guide-article__body\b[^"\n]*">/)[1]?.split('<aside class="st-guide-cta"')[0];
  if (guideBody) {
    for (const [, section] of guideBody.matchAll(/<section\b[^>]*>([\s\S]*?)<\/section>/g)) {
      if (!/<div class="st-guide-bilingual"(?: data-long-prose)?>\s*<p lang="en">[\s\S]+?<\/p>\s*<p lang="vi">[\s\S]+?<\/p>\s*<\/div>/.test(section)) {
        failures.push(`Guide section must have a full-width English and Vietnamese copy block: ${route}`);
      }
    }
  }
  pageEditorialImages.set(route, new Set([...mainContent.matchAll(/<img\b[^>]*\bsrc="(\/media\/[^"?#]+)"/gi)]
    .map(([, src]) => src)
    .filter((src) => !/(?:logo-sttailor|LinkedInLogo|chu-ky-)/i.test(src))));
  if (/in writing|written quotation|bằng văn bản/i.test(mainContent)) failures.push(`Rigid written-confirmation wording remains on ${route}`);
  if (/PayPal|\bWise\b/i.test(html)) failures.push(`Removed international payment wallet remains in content or metadata on ${route}`);
  if (!html.includes('name="sttailor-build-revision"')) failures.push(`Build revision marker is missing: ${route}`);
  if (!html.includes('<meta name="robots" content="index, follow')) failures.push(`Indexable robots metadata is missing: ${route}`);
  const canonical = `https://sttailor.com${route}`;
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map(([, href]) => href);
  const markdownAlternates = [...html.matchAll(/<link rel="alternate" href="([^"]+)" type="text\/markdown">/g)].map(([, href]) => href);
  const openGraphUrls = [...html.matchAll(/<meta property="og:url" content="([^"]+)">/g)].map(([, href]) => href);
  if (canonicals.length !== 1 || canonicals[0] !== canonical || openGraphUrls.length !== 1 || openGraphUrls[0] !== canonical) {
    failures.push(`Canonical and Open Graph URLs must each identify this page exactly once: ${route}`);
  }
  if (markdownAlternates.length !== 1 || markdownAlternates[0] !== `https://sttailor.com${markdownPublicPath(route)}`) {
    failures.push(`HTML must advertise its direct Markdown representation once: ${route}`);
  }
  if (!html.includes('application/ld+json') || !html.includes('LocalBusiness')) failures.push(`LocalBusiness structured data is missing: ${route}`);
  if (!html.includes('SiteNavigationElement')) failures.push(`Navigation structured data is missing: ${route}`);
  if ((html.match(/'GTM-TQSDB6XT'/g) ?? []).length !== 1 || (html.match(/googletagmanager\.com\/gtm\.js\?id=/g) ?? []).length !== 1 || !/<head>[^]*?<!-- Google Tag Manager -->[^]*?<\/head>/.test(html)) failures.push(`Google Tag Manager head snippet is missing or duplicated: ${route}`);
  if ((html.match(/googletagmanager\.com\/ns\.html\?id=GTM-TQSDB6XT/g) ?? []).length !== 1 || !html.includes('<body><!-- Google Tag Manager (noscript) -->')) failures.push(`Google Tag Manager body fallback is missing or duplicated: ${route}`);
  if ((html.match(/g\.src="\/n31x\/"/g) ?? []).length !== 1 || !html.includes('gtag("config","G-BQDKE20XR0")') || html.includes('googletagmanager.com/gtag/js')) failures.push(`First-party Google Analytics 4 tag is missing or duplicated: ${route}`);
  if ((html.match(/clarity\.ms\/tag\//g) ?? []).length !== 0 || !html.includes(')(window,document,"clarity")')) failures.push(`Microsoft Clarity must be initialized for GTM without a duplicate direct loader: ${route}`);
  const metaFallback = '<noscript><img height="1" width="1" style="display:none" alt="" aria-hidden="true" src="https://www.facebook.com/tr?id=2294442874726399&amp;ev=PageView&amp;noscript=1"></noscript>';
  if (html.split(metaFallback).length !== 2 || html.indexOf(metaFallback) < html.indexOf("<body>")) failures.push(`Meta Pixel noscript fallback must appear once in the body: ${route}`);
  if (/\bfbq\s*\(/.test(html) || html.includes("connect.facebook.net/en_US/fbevents.js")) failures.push(`Meta Pixel must be owned by GTM without a duplicate direct snippet: ${route}`);
  if (html.includes("data-consent-panel") || html.includes("data-consent-open")) failures.push(`Unrequested privacy controls remain: ${route}`);
  const schemaText = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
  const schemaGraph = schemaText ? JSON.parse(schemaText)["@graph"] : [];
  const schemaEntities = new Set(schemaGraph.map((entity) => entity["@id"]));
  const pageSchema = schemaGraph.find((entity) => entity["@id"] === `${canonical}#webpage`);
  const pageReferences = [pageSchema?.isPartOf, pageSchema?.about, pageSchema?.mainEntity, pageSchema?.breadcrumb];
  if (schemaEntities.size !== schemaGraph.length || pageSchema?.url !== canonical ||
      !pageSchema?.alternateName || !pageSchema?.inLanguage?.includes("en") || !pageSchema?.inLanguage?.includes("vi") ||
      pageReferences.some((reference) => reference && !schemaEntities.has(reference["@id"]))) {
    failures.push(`The bilingual page schema contains conflicting or unresolved references: ${route}`);
  }
  const primaryPhoto = pageSchema?.primaryImageOfPage;
  if (primaryPhoto?.["@type"] !== "ImageObject" || !primaryPhoto.url?.startsWith("https://sttailor.com/media/") ||
      primaryPhoto.contentUrl !== primaryPhoto.url || !/ (?:\||\/) /.test(primaryPhoto.caption ?? "") ||
      !matchesPublishedImage(primaryPhoto)) {
    failures.push(`Primary photo, format, preview or dimensions disagree with the media register: ${route}`);
  }
  const mainEntity = schemaGraph.find((entity) => entity["@id"] === pageSchema?.mainEntity?.["@id"]);
  if (pageSchema?.thumbnailUrl !== primaryPhoto?.thumbnailUrl) failures.push(`Page thumbnail differs from its cover: ${route}`);
  if (mainEntity?.["@type"] === "Article") {
    const section = schemaGraph.find(entity => entity["@type"] === "BreadcrumbList")?.itemListElement?.[1];
    if (!section?.name || !section.alternateName || mainEntity.url !== canonical ||
        mainEntity.thumbnailUrl !== primaryPhoto?.thumbnailUrl ||
        JSON.stringify(mainEntity.articleSection) !== JSON.stringify([section.name, section.alternateName])) {
      failures.push(`Article URL, preview or bilingual breadcrumb section mismatch: ${route}`);
    }
  }
  const album = route.startsWith(galleryRoute);
  const showcase = !album && mainEntity?.["@type"] === "Article" && showcasePages.some(page => page.route === route);
  if (album || showcase) {
    const declaredPhotos = ((album ? pageSchema : mainEntity)?.image ?? []).map((image) =>
      image?.["@id"] && image["@id"] === primaryPhoto?.["@id"] ? primaryPhoto : image);
    const imageSources = pageEditorialImages.get(route);
    const visiblePhotos = [...mainContent.matchAll(/<img\b[^>]*\bsrc="(\/media\/[^"?#]+)"[^>]*>/gi)]
      .filter(([, src]) => imageSources.has(src))
      .map(([tag, src]) => [
        `https://sttailor.com${src}`, decodeAttributes(tag.match(/\balt="([^"]+)"/)?.[1] ?? "")
      ]);
    if (declaredPhotos.length !== visiblePhotos.length || visiblePhotos.length !== imageSources.size ||
        visiblePhotos.some(([url], index) => declaredPhotos[index]?.contentUrl !== url)) {
      failures.push(`Structured data must list the visible photographs once and in order: ${route}`);
    }
    if (declaredPhotos.some((photo, index) => photo?.["@type"] !== "ImageObject" || !photo.name || !photo.alternateName ||
        photo.caption !== visiblePhotos[index]?.[1] || `${photo.name} | ${photo.alternateName}` !== photo.caption ||
        !matchesPublishedImage(photo))) {
      failures.push(`Image metadata must match each photograph's bilingual alt text and intrinsic dimensions: ${route}`);
    }
    if (showcase && declaredPhotos[0] !== primaryPhoto) failures.push(`Lead photograph differs from the showcase cover: ${route}`);
  }
  const openGraphType = mainEntity?.["@type"] === "Article" ? "article" : mainEntity?.["@type"] === "VideoObject" ? "video.other" : "website";
  if (!html.includes(`<meta property="og:type" content="${openGraphType}">`) ||
      (openGraphType === "article" && (!html.includes(`<meta property="article:modified_time" content="${pageSchema.dateModified}">`) || !/<meta property="article:section" content="[^"]+">/.test(html)))) {
    failures.push(`Social preview metadata differs from the page's primary entity: ${route}`);
  }
  if (schemaGraph.some((entity) => entity["@type"] === "Article" && entity.alternativeHeadline !== pageSchema?.alternateName)) {
    failures.push(`Article schema is missing its Vietnamese title: ${route}`);
  }
  if (route.startsWith(ninaCampos.route) && (mainEntity?.about?.["@type"] !== "Person" ||
      mainEntity.about["@id"] !== `https://sttailor.com${ninaCampos.route}#person` || mainEntity.about.name !== "Niña Campos")) {
    failures.push(`The commission article must use the same singer entity across its project pages: ${route}`);
  }
  if (route === clientCareHubRoute) {
    const list = schemaGraph.find((entity) => entity["@id"] === pageSchema?.mainEntity?.["@id"]);
    const expectedCareRoutes = ["/phuong-thuc-thanh-toan/", "/doi-tra-hoan-tien/", "/chinh-sach-van-chuyen/", "/dieu-khoan-dieu-kien/", "/chinh-sach-bao-mat/",
      ...tailoringPages.filter((page) => page.route.startsWith(clientCareHubRoute)).map((page) => page.route)];
    const entries = list?.itemListElement ?? [];
    if (pageSchema?.["@type"] !== "CollectionPage" || list?.["@type"] !== "ItemList" || !list.alternateName ||
        entries.length !== expectedCareRoutes.length || list.numberOfItems !== entries.length ||
        entries.some((item, index) => {
          const href = expectedCareRoutes[index];
          return item["@type"] !== "ListItem" || item.position !== index + 1 || !item.name || !item.alternateName ||
            item.url !== `https://sttailor.com${href}` || !mainContent.includes(`href="${href}"`);
        })) {
      failures.push("Client Care structured data must describe the bilingual guides and policies linked from its page.");
    }
  }
  if (/<time\b[^>]*>\s*Updated\b|Cập nhật ngày /i.test(html)) failures.push(`Unexpected visible update date on ${route}`);
  if (!Number.isFinite(Date.parse(pageSchema?.dateModified)) || !html.includes('rel="alternate" type="application/atom+xml"') ||
      !html.includes('href="https://sttailor.com/updates.xml"')) failures.push(`Missing content date or journal discovery on ${route}`);
  pageDiscovery.set(route, { lastModified: pageSchema?.dateModified, primaryImage: pageSchema?.primaryImageOfPage?.url });
  const breadcrumb = schemaGraph.find((item) => item["@type"] === "BreadcrumbList");
  const breadcrumbHtml = mainContent.match(/<nav class="st-breadcrumb"[\s\S]*?<\/nav>/)?.[0];
  if (route === "/") {
    if (breadcrumb || breadcrumbHtml) failures.push("The home page must start the breadcrumb hierarchy.");
  } else {
    const trail = [...(breadcrumbHtml ?? "").matchAll(/href="([^"]+)"/g)].map((match) => match[1]).concat(route);
    const schemaTrail = breadcrumb?.itemListElement.map(({ item }) => item);
    const visibleTranslations = [...(breadcrumbHtml ?? "").matchAll(/<span lang="vi">([^<]+)<\/span>/g)].map((match) => match[1]);
    const schemaTranslations = breadcrumb?.itemListElement.map((item) => item.alternateName);
    if (!breadcrumbHtml?.includes('aria-current="page"') || JSON.stringify(schemaTrail) !== JSON.stringify(trail.map((href) => `https://sttailor.com${href}`)) ||
        JSON.stringify(schemaTranslations) !== JSON.stringify(visibleTranslations)) {
      failures.push(`The visible breadcrumb and structured data differ: ${route}`);
    }
    const knownAncestors = expectedRoutes.filter((ancestor) => ancestor !== route && route.startsWith(ancestor)).sort((a, b) => a.length - b.length);
    if (JSON.stringify(trail.filter((href) => knownAncestors.includes(href))) !== JSON.stringify(knownAncestors)) {
      failures.push(`Breadcrumbs must include every published parent in order: ${route}`);
    }
    const showcasePage = showcasePages.find((page) => page.route === route);
    const showcaseHub = showcaseHubs.find((page) => page.route === route);
    const tailoringPage = tailoringPages.find((page) => page.route === route);
    if (tailoringPage || (showcasePage && !showcaseHub)) {
      const parent = route.replace(/[^/]+\/$/, "");
      const parentFile = path.join(dist, parent.slice(1), "index.html");
      const parentMain = existsSync(parentFile) ? utf8.decode(readFileSync(parentFile)).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] : null;
      const pageEntity = schemaGraph.find((entity) => entity["@id"]?.endsWith("#webpage"))?.mainEntity?.["@id"];
      const schemaType = tailoringPage?.source.startsWith("Service") ? "Service" : "Article";
      if (trail.at(-2) !== parent || !parentMain?.includes(`href="${route}"`) || !schemaGraph.some((entity) => entity["@id"] === pageEntity && entity["@type"] === schemaType)) {
        failures.push(`Nested page lacks a parent link, matching breadcrumb or ${schemaType} schema: ${route}`);
      }
    }
    if (showcaseHub) {
      const webPage = schemaGraph.find((entity) => entity["@id"]?.endsWith("#webpage"));
      const list = schemaGraph.find((entity) => entity["@id"] === webPage?.mainEntity?.["@id"] && entity["@type"] === "ItemList");
      const expectedWork = showcasePages.filter((page) => page.route !== route && page.route.startsWith(route)).map(({ route: child }) => child);
      const cardLinks = [...mainContent.matchAll(/href="([^"]+)" id="st-showcase-action-(\d+)" aria-labelledby="st-showcase-action-\2 st-showcase-item-\2"/g)].map(([, href]) => href);
      const cardThumbnails = [...mainContent.matchAll(/<img\b[^>]*\bclass="st-showcase-card__photo"[^>]*\bsrc="([^"]+)"/g)].map(([, src]) => showcaseThumbnailKey(src));
      if (webPage?.["@type"] !== "CollectionPage" ||
          JSON.stringify(cardLinks.toSorted()) !== JSON.stringify(expectedWork.toSorted()) ||
          JSON.stringify(list?.itemListElement.map(({ url }) => url)) !== JSON.stringify(cardLinks.map((href) => `https://sttailor.com${href}`))) {
        failures.push(`Showcase index does not describe each visible entry: ${route}`);
      }
      if (cardThumbnails.length !== cardLinks.length || cardThumbnails.some((src, index) =>
        [1, 2, 3, 4].some((offset) => src === cardThumbnails[index - offset]))) {
        failures.push(`Showcase index has missing or closely repeated thumbnails at a responsive grid width: ${route}`);
      }
    }
    if (showcasePage?.summary) avifStoryPhotos.push(...mainContent.matchAll(secondaryAvifPattern));
    if (showcasePage && (!mainContent.includes(`src="${showcasePage.image}"`) || !mainContent.includes(showcasePage.labels[1]) ||
        /<!-- SHOWCASE_/.test(mainContent) || mainContent !== mainContent.normalize("NFC"))) {
      failures.push(`Showcase is missing its archive photograph, normalized Vietnamese copy or completed markup: ${route}`);
    }
    if (showcasePage && [...mainContent.matchAll(/<img\b[^>]*\bsrc="(\/media\/[^\"]+)"[^>]*>/gi)].some(([tag, src]) =>
      imageManifest[decodeURIComponent(src.slice("/media/".length))] && tag.includes('loading="lazy"') && !tag.includes('fetchpriority="low"'))) {
      failures.push(`Secondary showcase photos must load at low priority: ${route}`);
    }
  }
  const businessSchema = schemaGraph.find((item) => Array.isArray(item["@type"]) && item["@type"].includes("LocalBusiness"));
  if (["AboutPage", "ContactPage"].includes(pageSchema?.["@type"]) && pageSchema?.mainEntity?.["@id"] !== businessSchema?.["@id"]) {
    failures.push(`The About or Contact page schema must identify the showroom: ${route}`);
  }
  const catalog = businessSchema?.hasOfferCatalog;
  if (["/", "/gioi-thieu/", "/dich-vu/", "/lien-he/"].includes(route)) {
    const catalogItems = catalog?.itemListElement ?? [];
    const catalogUrls = new Set(catalogItems.map(({ itemOffered }) => itemOffered?.url));
    if (catalog?.["@type"] !== "OfferCatalog" || catalogItems.length !== expectedCatalogRoutes.length ||
        catalogUrls.size !== expectedCatalogRoutes.length || catalogItems.some(({ itemOffered }) => !itemOffered?.alternateName) ||
        expectedCatalogRoutes.some((serviceRoute) => !catalogUrls.has(`https://sttailor.com${serviceRoute}`))) {
      failures.push(`LocalBusiness offer catalog must link directly to every bilingual service page: ${route}`);
    }
  } else if (catalog) {
    failures.push(`Unrelated pages must not repeat the business offer catalog: ${route}`);
  }
  if (businessSchema?.makesOffer) failures.push(`LocalBusiness service catalog uses the wrong Schema.org property: ${route}`);
  if (/https?:\/\/(?:[a-z0-9-]+\.)*(?:x|twitter)\.com(?:[\/:?"\s]|$)|name=["']twitter:/i.test(html)) failures.push(`Retired social integration remains on ${route}`);
  if ((html.match(/href="https:\/\/www\.threads\.com\/@sttailorhcm"/g) ?? []).length !== 1 || (businessSchema?.sameAs ?? []).filter((url) => url === "https://www.threads.com/@sttailorhcm").length !== 1) failures.push(`Official Threads profile is missing or duplicated in social links/schema: ${route}`);
  const tripadvisorUrl = "https://www.tripadvisor.com/Attraction_Review-g293925-d34701232-Reviews-S_T_Tailor-Ho_Chi_Minh_City.html";
  if ((businessSchema?.sameAs ?? []).filter((url) => url === tripadvisorUrl).length !== 1) failures.push(`Official Tripadvisor listing is missing or duplicated in LocalBusiness schema: ${route}`);
  const widgets = [...html.matchAll(/<iframe\b[^>]*>/g)].filter(([tag]) => tag.includes(`src="${tripadvisorEmbedPath}"`));
  if (html.includes("www.jscache.com/wejs") || widgets.length !== Number(route === "/gioi-thieu/")) failures.push(`Tripadvisor widget placement or isolation is incorrect: ${route}`);
  if (route === "/gioi-thieu/" && (!widgets[0]?.[0].includes(` data-src="${tripadvisorEmbedPath}"`) || /\ssrc=/.test(widgets[0][0]) || !widgets[0][0].includes('loading="lazy"') || !widgets[0][0].includes('sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"') || !mainContent.includes(`class="st-tripadvisor__embed-link" href="${tripadvisorUrl}"`) || !mainContent.includes(`class="st-tripadvisor__link" href="${tripadvisorUrl}"`) || !mainContent.includes(`href="${galleryAlbumRoute("fitting")}"`) || !html.includes('https://www.tripadvisor.com/UserReviewEdit-g293925-d34701232-S_T_Tailor-Ho_Chi_Minh_City.html') || !mainContent.includes('href="/lien-he/#st-showroom-map"'))) failures.push("The Tripadvisor panel needs its viewport-loaded review snippets, independent review links, fitting album and showroom map.");
  if (route === "/gioi-thieu/" && !/<\/a>\s*<p class="st-tripadvisor__status" role="status" aria-atomic="true"><\/p>/.test(mainContent)) failures.push("The Tripadvisor preview status must be announced separately from the listing link.");
  if (route === "/gioi-thieu/" && !/class="st-tripadvisor__skip" href="#st-tripadvisor-full-reviews"[\s\S]*?<iframe class="st-tripadvisor__frame"[\s\S]*?<a class="st-tripadvisor__link"[^>]+id="st-tripadvisor-full-reviews"/.test(mainContent)) {
    failures.push("The Tripadvisor preview needs a keyboard bypass to the direct review link.");
  }
  if (route === "/lien-he/") {
    const driverNote = mainContent.match(/<p[^>]*id="st-driver-note"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? "";
    if (!driverNote.includes("258 Le Thanh Ton") || !driverNote.includes("258 Lê Thánh Tôn") ||
        !driverNote.includes('lang="vi"') || !driverNote.includes('lang="en"')) {
      failures.push("The driver note needs the correct street number and both spellings of the street name.");
    }
  }
  if (route === "/lien-he/" && (!mainContent.includes('id="st-showroom-map"') || !mainContent.includes('href="/gioi-thieu/#st-tripadvisor"'))) failures.push("Contact needs a map anchor and a link to the Tripadvisor panel.");
  if (route === "/lien-he/" && !/href="#st-showroom-map-directions"[\s\S]*?<iframe src="https:\/\/www\.google\.com\/maps\/embed[\s\S]*?<a id="st-showroom-map-directions"\s/.test(mainContent)) {
    failures.push("Contact needs a native keyboard bypass before its direct Google Maps frame.");
  }
  if (businessSchema?.currenciesAccepted !== "VND") failures.push(`LocalBusiness currency must match the payment page: ${route}`);
  for (const marker of ['rel="manifest" href="/site.webmanifest"', 'rel="describedby" href="/llms.txt" type="text/plain"', 'property="og:image:alt"', 'name="google-site-verification"', 'name="p:domain_verify"']) {
    if (!html.includes(marker)) failures.push(`SEO/discovery marker is missing on ${route}: ${marker}`);
  }
  const agentMetadata = inspectAgentSearchMetadata(html);
  if (agentMetadata.invalid.length || agentMetadata.repeated.length) failures.push(`Missing, incorrect or repeated Search for Agents metadata on ${route}.`);
  const sharePath = html.match(/property="og:image" content="https:\/\/sttailor\.com(\/media\/_responsive\/[^"]+-share-[a-f0-9]{12}\.jpg)"/)?.[1];
  const shareFile = sharePath && path.join(dist, sharePath.slice(1));
  const shareDimensions = [...html.matchAll(/property="og:image:(?:width|height)" content="(\d+)"/g)].map((match) => Number(match[1]));
  if (!shareFile || !existsSync(shareFile) || statSync(shareFile).size > 256 * 1024 || shareDimensions.length !== 2 || shareDimensions.some((size) => size < 1 || size > 1200)) {
    failures.push(`Missing or oversized social preview: ${route}`);
  }
  if (route === "/san-pham/bo-suu-tap-lua-100/" && (shareDimensions[0] !== 1200 || shareDimensions[1] !== 630)) {
    failures.push("The 100% Silk Collection needs its 1200 × 630 bilingual social preview.");
  }
  if (!/property="og:image:alt" content="[^"]+ (?:\||\/) [^"]+"/.test(html) || !/ (?:\||\/) /.test(pageSchema?.primaryImageOfPage?.caption ?? "")) {
    failures.push(`Social and schema image descriptions must include English and Vietnamese: ${route}`);
  }
  if (/\bfetchpriority="high"/.test(mainContent) && !/<link rel="preload" as="image"/.test(html)) {
    failures.push(`The priority editorial image has no matching head preload: ${route}`);
  }
  if (/<meta name="keywords"/i.test(html)) failures.push(`Obsolete keyword meta tag must not be used: ${route}`);
  if (html.includes("beta.sttailor.com")) failures.push(`Beta hostname remains in production HTML: ${route}`);
  if ((html.match(/<footer class="st-footer st-footer-v7 st-footer-v8"/g) ?? []).length !== 1) failures.push(`Footer is not singular: ${route}`);
  const footer = html.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] ?? "";
  for (const failure of businessProfileFailures(footer, schemaGraph)) failures.push(`${failure}: ${route}`);
  const primaryNav = html.match(/<nav id="primary-navigation"[\s\S]*?<\/nav>/)?.[0] ?? "";
  const primaryLinks = [...primaryNav.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  if (JSON.stringify(primaryLinks) !== JSON.stringify(["/gioi-thieu/", "/dich-vu/", "/gallery/", "/bang-gia/", "/lien-he/"])) failures.push(`Header must keep its five main destinations: ${route}`);
  const contextualMarkup = mainContent.replace(breadcrumbHtml ?? "", "") + (route === "/" ? primaryNav : "");
  for (const [, href] of contextualMarkup.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const target = new URL(href, `https://sttailor.com${route}`);
    if (target.origin === "https://sttailor.com" && contextualLinks.has(target.pathname)) contextualLinks.get(route).add(target.pathname);
  }
  if (footer.includes('st-footer-sections') || /Browse sections|Xem các mục/i.test(footer)) failures.push(`Footer must use the canonical page directory: ${route}`);
  if (html.includes("\uFFFD") || !html.includes('<meta charset="utf-8">')) failures.push(`Page has invalid Unicode or lacks UTF-8: ${route}`);
  if ((footer.match(/href="https:\/\/www\.tripadvisor\.com\/Attraction_Review-g293925-d34701232-Reviews-S_T_Tailor-Ho_Chi_Minh_City\.html"/g) ?? []).length !== 1 || footer.includes("st-footer-v7__tripadvisor") || footer.includes("socialButtonRate") || footer.includes("Rate us on Tripadvisor")) failures.push(`Footer Tripadvisor link is missing, duplicated, or still includes the removed rate widget: ${route}`);
  const footerLinks = new Set([...footer.matchAll(/\bhref="(\/[^"]*)"/g)].map((match) => match[1]));
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) {
    const target = new URL(href, "https://sttailor.com" + route);
    if (target.origin !== "https://sttailor.com") continue;
    const pathname = decodeURIComponent(target.pathname);
    const asset = path.join(dist, pathname.replace(/^\/+/, ""), pathname.endsWith("/") ? "index.html" : "");
    if (!existsSync(asset)) {
      failures.push("Broken internal link on " + route + ": " + href);
    } else if (target.hash && asset.endsWith(".html")) {
      if (!anchorIds.has(asset)) {
        const targetHtml = readFileSync(asset, "utf8");
        anchorIds.set(asset, new Set([...targetHtml.matchAll(/\bid=["']([^"']+)["']/gi)].map((match) => match[1])));
      }
      if (!anchorIds.get(asset).has(decodeURIComponent(target.hash.slice(1)))) failures.push("Broken internal anchor on " + route + ": " + href);
    }
  }
  for (const publishedRoute of expectedRoutes) {
    if (!footerLinks.has(publishedRoute)) failures.push(`Footer on ${route} omits published page ${publishedRoute}`);
  }
  const directory = footer.match(/<nav class="st-footer-directory__groups"[\s\S]*?<\/nav>/)?.[0] ?? "";
  const directoryLinks = [...directory.matchAll(/<a href="([^"]+)"[^>]*>([^<]+) <span lang="vi">([^<]+)<\/span><\/a>/g)];
  if (directoryLinks.length !== expectedRoutes.length || new Set(directoryLinks.map(([, href]) => href)).size !== expectedRoutes.length || directoryLinks.some(([, href, en, vi]) => !expectedRoutes.includes(href) || !en.trim() || !vi.trim())) {
    failures.push(`The footer directory must show every complete canonical path on ${route}`);
  }
  if (!/<nav class="st-footer-v7__nav"[\s\S]*?<a href="\/">Home <span lang="vi">Trang chủ<\/span><\/a>/i.test(footer)) failures.push(`Footer on ${route} lacks a visible Home navigation link.`);
  if (html.includes("https://sttailor.com/wp-content/uploads/")) failures.push(`Remote WordPress upload remains: ${route}`);
  if (/https:\/\/(?:api\.iconify\.design|cdn\.simpleicons\.org)\//i.test(html)) failures.push(`Third-party icon remains in built page: ${route}`);
  for (const [image, asset] of html.matchAll(/<img\b[^>]*\bsrc="\/media\/([^"]+)"[^>]*>/gi)) {
    if (!/\bwidth="\d+"/i.test(image) || !/\bheight="\d+"/i.test(image)) failures.push(`Local image is missing intrinsic dimensions: ${route}`);
    if (paymentNetworkMarks.includes(asset)) {
      if (/\bsrcset=/i.test(image)) failures.push(`Payment artwork must use its lossless original: ${asset}`);
    } else if (!/\bsrcset="[^"]+\.webp \d+w/i.test(image)) {
      failures.push(`Local image is missing responsive WebP candidates: ${route}`);
    }
  }
  for (const image of html.matchAll(/<img\b[^>]*\bsrc="(\/icons\/[^"]+)"[^>]*>/gi)) {
    if (!/\bwidth="\d+"/i.test(image[0]) || !/\bheight="\d+"/i.test(image[0])) failures.push(`Local icon is missing intrinsic dimensions: ${route}`);
    if (!existsSync(path.join(dist, image[1].slice(1)))) failures.push(`Local icon asset is missing: ${route} ${image[1]}`);
  }
  for (const image of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=("[^"]*"|'[^']*')/i.test(image[0])) failures.push(`Image is missing an alt attribute: ${route}`);
    if (/\bsrc="\/media\//i.test(image[0]) && /\balt=(""|'')/i.test(image[0]) && !/\baria-hidden="true"/i.test(image[0])) failures.push(`Content image has empty alt text: ${route}`);
  }
  for (const [, image] of mainContent.matchAll(/<img\b([^>]*\bsrc="\/media\/[^"\s]+"[^>]*)>/gi)) {
    if (!/\balt="[^"]+ (?:\||\/) [^"]+"/.test(image)) failures.push(`Editorial image alt text must include English and Vietnamese: ${route}`);
  }
  if (/\batelier\b/i.test(visibleAndAccessibleText(html)) || /\batelier\b/i.test(html.split("</head>")[0]) || /\batelier\b/i.test(schemaText ?? "") || /\/media\/[^"\s]*-atelier-/i.test(html)) failures.push(`Retired brand wording remains in public content or metadata: ${route}`);
  // UTF-8 bytes decoded as Western text produce non-ASCII continuation characters.
  // Legitimate Vietnamese such as NHÃN must not trip this check.
  if (/\uFFFD|(?:Ã|Ä|Æ|áº|á»)[^\u0000-\u007F]/u.test(visibleAndAccessibleText(html))) failures.push(`Possible Unicode mojibake remains: ${route}`);
  for (const retired of ["/bao-hanh-sua-chua/", "/refund_returns/"]) {
    if (html.includes(retired)) failures.push(`Retired route remains linked: ${route} -> ${retired}`);
  }
}
if (pageTitles.size !== expectedRoutes.length) failures.push("Every public route must have a unique SEO title.");
if (pageDescriptions.size !== expectedRoutes.length) failures.push("Every public route must have a unique meta description.");
const reachable = new Set(["/"]);
for (const route of reachable) {
  for (const target of contextualLinks.get(route)) reachable.add(target);
}
for (const route of expectedRoutes) {
  if (!reachable.has(route)) failures.push(`No main-content or header link path from the homepage: ${route}`);
}

const missingPage = readFileSync(path.join(dist, "404.html"), "utf8");
if (!missingPage.includes(`<link rel="stylesheet" href="${fingerprints.get("/styles/site.css")}">`)) failures.push("The error page must load its fingerprinted fallback stylesheet.");
if (!missingPage.includes('<meta name="robots" content="noindex, follow">') || !missingPage.includes('<meta name="googlebot" content="noindex, follow">') || /<link rel="(?:canonical|alternate)"|\bname="agent:/i.test(missingPage) || missingPage.includes('application/ld+json')) {
  failures.push("The 404 document must be noindex without canonical-page discovery metadata or schema.");
}

for (const [route, markers] of Object.entries({
  "/bang-gia/": ['<h2>Bespoke suit', '<h2>Wedding and formal suit', '<h2>Alterations and fitting'],
  "/lien-he/": ['<h1 id="st-contact-details-title">', '<h2 id="st-contact-channel-title"', '<h3>Telephone <span lang="vi">Điện thoại</span></h3>'],
  "/dich-vu/": ['<h1 id="st-service-commission-map-title">', '<h2>Suits and vests', '<h2 id="st-bespoke-process-title">', '<h3>Private consultation']
})) {
  const html = readFileSync(path.join(dist, route.slice(1), "index.html"), "utf8");
  for (const marker of markers) if (!html.includes(marker)) failures.push(`Heading hierarchy regressed on ${route}: ${marker}`);
}
const deployedCss = readFileSync(path.join(dist, "styles", "site.css"), "utf8");
for (const obsoleteId of ["st-home-v4", "st-home-v5", "st-refund-v1", "st-privacy-v5"]) {
  if (deployedCss.includes(`#${obsoleteId}{`)) failures.push(`Obsolete page root CSS was deployed: ${obsoleteId}`);
}

for (const route of ["doi-tra-hoan-tien", "chinh-sach-van-chuyen", "dieu-khoan-dieu-kien", "chinh-sach-bao-mat"]) {
  const html = readFileSync(path.join(dist, route, "index.html"), "utf8");
  failures.push(...clientCareFailures(html).map((issue) => `/${route}/: ${issue}`));
}

for (const retiredDirectory of ["bao-hanh-sua-chua", "refund_returns"]) {
  if (existsSync(path.join(dist, retiredDirectory))) failures.push(`Retired page was generated: /${retiredDirectory}/`);
}

const css = path.join(dist, "styles", "site.css");
const generatedCss = existsSync(css) ? readFileSync(css, "utf8") : "";
const editableCss = existsSync(path.join(root, "CustomCSS-Full.css")) ? readFileSync(path.join(root, "CustomCSS-Full.css"), "utf8") : "";
if (!existsSync(css) || statSync(css).size < 100000) failures.push("Full generated Custom CSS is missing or unexpectedly short.");
else {
  if (statSync(css).size > 350000) failures.push("Production CSS exceeds the 350 KB mobile performance budget.");
  const approvedCss = readFileSync(path.join(sourceRoot, "CustomCSS.css"), "utf8").replaceAll("https://sttailor.com/wp-content/uploads/", "/media/");
  if (!editableCss.startsWith(approvedCss)) failures.push("Editable CSS export does not preserve the complete approved WordPress CSS source.");
  if (generatedCss.length >= editableCss.length) failures.push("Production CSS was not minified.");
  if (generatedCss.includes("migration.css")) failures.push("Retired migration stylesheet remains in the generated CSS.");
  const sourceMotion = {
    keyframes: (approvedCss.match(/@keyframes\s+[\w-]+/g) ?? []).length,
    transitions: (approvedCss.match(/\btransition(?:-property)?\s*:/g) ?? []).length
  };
  const generatedMotion = {
    keyframes: (generatedCss.match(/@keyframes\s+[\w-]+/g) ?? []).length,
    transitions: (generatedCss.match(/\btransition(?:-property)?\s*:/g) ?? []).length
  };
  if (generatedMotion.keyframes < sourceMotion.keyframes) failures.push("WordPress keyframes were lost.");
  if (generatedCss.includes(".st-scroll-reveal")) failures.push("Public text must be readable without a scroll reveal.");
  // The production stylesheet intentionally removes selectors for pages that
  // are not published. Counting all source transitions therefore overstates
  // the amount of motion that should survive in the shipped CSS.
  if (sourceMotion.transitions && !generatedMotion.transitions) failures.push("Published pages lost all CSS transitions.");
}

const home = readFileSync(path.join(dist, "index.html"), "utf8");
// The contact download should keep the last leg of the journey available
// without network access. Check RFC 2426 folding in octets, not characters.
const offlineCard = readFileSync(path.join(dist, "st-tailor.vcf"), "utf8");
if (offlineCard.split("\r\n").some(line => Buffer.byteLength(line) > 75) ||
    !["waistcoat sign", "cầu thang gỗ", "09:00–20:00", "Lầu 1", "1st Floor"].every(
      hint => offlineCard.replaceAll("\r\n ", "").includes(hint))) {
  failures.push("The bilingual contact card lost directions, hours or correct line folding.");
}
const robotsText = readFileSync(path.join(dist, "robots.txt"), "utf8");
if (/^Disallow:\s*\S+/mi.test(robotsText)) failures.push("robots.txt blocks a published public resource.");
if (!robotsText.includes(`User-agent: *\nAllow: /\nContent-Signal: ${contentSignal}\n`)) failures.push("robots.txt lacks the public search and AI input signals.");
// Early interactions must survive deferred loading, and the interaction/idle
// race must not insert a second container (which would duplicate vendor tags).
const gtmInline = [...home.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find((match) => match[1].includes("'gtm.start'"))?.[1];
const pageEventIds = new Set();
if (!gtmInline) failures.push("Built GTM loader is missing.");
else for (const useIdle of [true, false]) {
  const handlers = {}, scheduled = [], inserted = [], cleared = [];
  const addEventListener = (event, callback) => { handlers[event] = callback; };
  const browserWindow = {
    crypto: webcrypto, addEventListener,
    setTimeout: (callback) => scheduled.push(callback),
    clearTimeout: (id) => cleared.push(id),
    requestAnimationFrame: (callback) => callback()
  };
  if (useIdle) browserWindow.requestIdleCallback = (callback) => scheduled.push(callback);
  const browserDocument = { readyState: "loading", visibilityState: "visible", addEventListener, createElement: () => ({}), getElementsByTagName: () => [{ parentNode: { insertBefore: (script) => inserted.push(script) } }] };
  class SameMillisecond extends Date { constructor() { super(0); } }
  runInNewContext(gtmInline, { window: browserWindow, document: browserDocument, Date: SameMillisecond });
  const [pageStart] = browserWindow.dataLayer;
  if (pageStart.event !== "gtm.js" || pageStart["gtm.start"] !== 0 ||
      !/^[a-f0-9]{32}$/.test(pageStart.st_page_event_id) || pageEventIds.has(pageStart.st_page_event_id)) {
    failures.push("GTM must queue a unique page event ID before loading, even when documents start in the same millisecond.");
  }
  pageEventIds.add(pageStart.st_page_event_id);
  const earlyEvent = { event: "contact_click", contact_method: "whatsapp" };
  browserWindow.dataLayer.push(earlyEvent);
  if (inserted.length) failures.push("GTM downloads before load or visitor interaction.");
  handlers.DOMContentLoaded();
  if (scheduled.length !== 1) failures.push("GTM needs a deadline independent of the page load event.");
  if (useIdle) handlers.pointerdown();
  scheduled[0]?.();
  if (inserted.length !== 1 || !cleared.includes(1)) failures.push("A delayed page load must start GTM once and clear its deadline.");
  handlers.load(); handlers.keydown();
  scheduled.forEach((callback) => { callback(); callback(); });
  if (inserted.length !== 1 || !inserted[0].src.endsWith("id=GTM-TQSDB6XT") || !browserWindow.dataLayer.includes(earlyEvent)) failures.push(`GTM loses an early event or duplicates its container with idle support ${useIdle}.`);
}
// The catalogue paint window must still let an early interaction load GTM once.
const galleryGtm = [...readFileSync(path.join(dist, "gallery", "index.html"), "utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find((match) => match[1].includes("'gtm.start'"))?.[1];
if (galleryGtm) for (const coarse of [false, true]) {
  const handlers = {}, timers = new Map(), inserted = [];
  const addEventListener = (event, callback) => { handlers[event] = callback; };
  const browserWindow = {
    crypto: webcrypto,
    matchMedia: (query) => ({ matches: query === "(pointer: coarse)" && coarse }),
    addEventListener,
    setTimeout: (callback, delay) => {
      timers.set(delay, callback);
      return delay;
    },
    clearTimeout: (id) => timers.delete(id),
    requestAnimationFrame: (callback) => callback(),
    requestIdleCallback: (callback) => timers.set("idle", callback)
  };
  const browserDocument = {
    readyState: "loading", visibilityState: "visible", addEventListener, createElement: () => ({}),
    getElementsByTagName: () => [{ parentNode: { insertBefore: (script) => inserted.push(script) } }]
  };
  runInNewContext(galleryGtm, { window: browserWindow, document: browserDocument });
  handlers.DOMContentLoaded();
  handlers.load();
  if (inserted.length || timers.has("idle") || !timers.has(coarse ? 2600 : 1400) || !timers.has(4200)) failures.push("Gallery GTM starts before the paint window.");
  handlers.keydown();
  if (inserted.length || !timers.has(0)) failures.push("GTM must wait for input dispatch to finish.");
  timers.get(0)?.();
  if (inserted.length !== 1 || timers.has(4200)) failures.push("Early input must start GTM and clear its deadline.");
  for (const callback of timers.values()) callback();
  if (inserted.length !== 1) failures.push("An early gallery interaction must load exactly one GTM container.");
} else failures.push("Gallery GTM loader is missing.");
// Exercise the built loader with the edge-injected script present before load
// or arriving before idle. Reuse the gateway's timestamp command when present.
const analyticsInline = [...home.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find((match) => match[1].includes('g.src="/n31x/"'))?.[1];
if (!analyticsInline) failures.push("Built analytics loader is missing.");
else for (const injectedAt of ["none", "before-load", "before-idle"]) {
  const scripts = injectedAt === "before-load" ? [{ src: "https://sttailor.com/n31x/" }] : [];
  const existingTimestamp = new Date(0);
  const dataLayer = injectedAt === "before-load" ? [["js", existingTimestamp]] : [];
  const scheduled = [];
  const browserWindow = { requestIdleCallback: (callback) => scheduled.push(callback) };
  const browserDocument = {
    readyState: "complete", scripts,
    createElement: () => ({ src: "" }),
    head: { appendChild: (script) => scripts.push({ src: new URL(script.src, "https://sttailor.com").href }) }
  };
  runInNewContext(analyticsInline, {
    window: browserWindow,
    document: browserDocument,
    location: { origin: "https://sttailor.com" },
    dataLayer: browserWindow.dataLayer = dataLayer,
    setTimeout: (callback) => scheduled.push(callback),
    clearTimeout: () => {}
  });
  if (injectedAt === "before-idle") scripts.push({ src: "https://sttailor.com/n31x/?edge=1" });
  scheduled.forEach((callback) => { callback(); callback(); });
  const timestamps = dataLayer.filter((item) => item[0] === "js");
  if (scripts.length !== 1 || dataLayer.filter((item) => item[0] === "config").length !== 1 || timestamps.length !== 1 ||
      (injectedAt === "before-load" && timestamps[0][1] !== existingTimestamp)) failures.push(`Analytics gateway initialization is missing or duplicated with injection ${injectedAt}.`);
}
const builtSiteScript = readFileSync(path.join(dist, "scripts", "site.js"), "utf8");
const privacyHtml = readFileSync(path.join(dist, "chinh-sach-bao-mat", "index.html"), "utf8");
for (const disclosure of ["Google Analytics 4", "Microsoft Clarity", "Meta Pixel measures", "Meta Pixel đo", "cookie identifiers", "mã cookie", "body measurements", "số đo cơ thể", "withdraw consent", "rút lại sự đồng ý"]) {
  if (!privacyHtml.includes(disclosure)) failures.push(`Privacy disclosure missing: ${disclosure}`);
}
if (builtSiteScript.includes("getBoundingClientRect(") || builtSiteScript.includes("st-scroll-reveal")) failures.push("Site startup must not measure or hide editorial sections.");
for (const [icon, limit] of [["sttailor-favicon-48.png", 5000], ["sttailor-apple-touch-180.png", 25000], ["sttailor-app-192.png", 25000], ["sttailor-app-large-512.png", 100000]]) {
  const iconPath = path.join(dist, "icons", icon);
  if (!existsSync(iconPath) || statSync(iconPath).size > limit) failures.push(`Brand icon is missing or too large: ${icon}`);
}
if (!home.includes('rel="icon" href="/icons/sttailor-favicon-48.png"') || !home.includes('rel="apple-touch-icon" href="/icons/sttailor-apple-touch-180.png"')) failures.push("Browser icons do not use compact original-color logo assets.");
if (!home.includes("1st Floor, 258 Le Thanh Ton, Tan Dinh Ward") || !home.includes('lang="vi">Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định')) failures.push("Shared footer must display the approved English and Vietnamese address.");
const assetHeaders = readFileSync(path.join(dist, "_headers"), "utf8");
const assetHeaderRules = assetHeaders.split(/\r?\n/).filter((line) => /^(?:\/|https?:\/\/)/.test(line));
if (assetHeaderRules.length > 100) failures.push("Static asset headers exceed the Cloudflare Workers rule limit.");
if (assetHeaders.includes("rel=preload; as=style")) failures.push("The Worker must provide per-page stylesheet preload headers.");
if (home.includes("st-home-v6__gallery")) failures.push("The removed home gallery strip is still present.");
const homeHeroActions = home.match(/<div class="st-home-v6__hero-actions">([\s\S]*?)<\/div>/)?.[1] ?? "";
const homeHeroDestinations = [...homeHeroActions.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(([, href]) => href);
if (homeHeroDestinations.join(" ") !== "/lien-he/#st-contact-channel-title /gallery/" ||
    !homeHeroActions.includes("Đặt lịch tư vấn riêng") || !homeHeroActions.includes("Xem thư viện ảnh")) {
  failures.push("Home hero must offer distinct consultation and Gallery links in both languages.");
}
for (const removedHomeRouteText of ["Five ways into the atelier", "Five ways to begin with S.T Tailor", "Năm lối để bước vào không gian atelier", "Năm lối để bắt đầu cùng S.T Tailor", "st-home-v6__routes"]) {
  if (home.includes(removedHomeRouteText)) failures.push(`Removed home route strip remains: ${removedHomeRouteText}`);
}
if (!home.includes("logo-sttailor-1000x1024.png")) failures.push("Footer crest logo is missing.");
if (/<footer[\s\S]*?<img\b(?![^>]*\bwidth="\d+")(?![^>]*\bheight="\d+")[^>]*>/i.test(home)) failures.push("Footer contains an image without explicit dimensions.");
const homeCards = [...home.matchAll(/<article class="st-home-editorial__frame">([\s\S]*?)<\/article>/g)];
if (homeCards.length !== 5) failures.push("Home visual destinations must contain exactly five image-led cards.");
const gridSources = homeCards.flatMap(([, content]) => [...content.matchAll(/<source type="image\/avif" media="\(min-width: 441px\)[^"]*" srcset="([^"]+)" sizes="auto, [^"]+">/g)]);
if (!gridSources.length || gridSources.some(([, sources]) => !sources.includes(" 768w"))) {
  failures.push("Home grid cards need an efficient AVIF option covering their full 2x width.");
}
for (const [, content] of homeCards) {
  const descriptionId = content.match(/<a class="st-home-editorial__link"[^>]*aria-describedby="([^"]+)"/)?.[1];
  const phoneCandidates = content.match(/<source media="\(max-width: 440px\)" srcset="([^"]+)"/)?.[1];
  if (!phoneCandidates || [...phoneCandidates.matchAll(/ (\d+)w/g)].some(([, width]) => Number(width) > 768)) {
    failures.push(`Home card lacks its compact phone images: ${descriptionId}`);
  }
  if (!descriptionId || !content.includes(`<p id="${descriptionId}"`) || !content.includes('lang="vi"') || !content.includes('loading="lazy"')) {
    failures.push(`Home card needs a bilingual description and a lazy image: ${descriptionId}`);
  }
}
for (const visualDestination of ["/gioi-thieu/", "/dich-vu/", "/gallery/", "/bang-gia/", "/lien-he/", "st-tailor-client-private-consultation.jpg"]) {
  if (!home.includes(visualDestination)) failures.push(`Home visual destination is missing: ${visualDestination}`);
}
if (!home.includes('/media/2026/09/st-tailor-client-fitted-suit.jpg') || home.includes('/media/2026/09/st-tailor-client-shoulder-fitting.jpg')) failures.push("Home FIT card does not use the approved fitted-suit image.");
if (!home.includes('rel="preload" as="image"') || !home.includes('fetchpriority="high"')) failures.push("Home hero image preload is missing.");
const heroImage = home.match(/<img[^>]+class="st-home-v6__hero-media"[^>]+>/)?.[0] ?? "";
const heroPreloads = home.match(/<link rel="preload" as="image"[^>]+>/g) ?? [];
const homeHeroSources = home.match(/<picture><source type="image\/avif" media="([^"]+)" srcset="([^"]+)" sizes="([^"]+)"><source media="\1" srcset="([^"]+)" sizes="\3"><source type="image\/avif" media="not all and \1" srcset="([^"]+)" sizes="([^"]+)"><img[^>]+class="st-home-v6__hero-media"/) ?? [];
const [, portraitMedia, portraitSource, portraitSizes, portraitFallback, landscapeSource, landscapeSizes] = homeHeroSources;
const landscapePreload = heroPreloads.find((tag) => tag.includes(`media="not all and ${portraitMedia}"`)) ?? "";
const portraitPreload = heroPreloads.find((tag) => tag.includes(`media="${portraitMedia}"`)) ?? "";
const fullWidthHero = heroImage.match(/\/media\/_responsive\/2026\/06\/background-hero-trang-lien-he-sttailor-1717-[a-f0-9]{12}\.webp/)?.[0] ?? "";
const expectedLandscapeSizes = "(max-width: 760px) 1400px, (max-width: 850px) 1200px, max(1360px, 100vw)";
if (!fullWidthHero || landscapeSizes !== expectedLandscapeSizes || !heroImage.includes(`sizes="${landscapeSizes}"`) || !heroImage.includes(`${fullWidthHero} 1717w`)) failures.push("Home hero landscape sources must size for cover and retain a compressed native-width candidate.");
if (heroPreloads.length !== 2 || [[portraitSource, portraitSizes, portraitPreload], [landscapeSource, landscapeSizes, landscapePreload]]
  .some(([sources, sizes, preload]) => !sources || !preload.includes('type="image/avif"') ||
    !preload.includes(`imagesrcset="${sources}"`) || !preload.includes(`imagesizes="${sizes}"`) || /\shref=/.test(preload))) {
  failures.push("Home hero preloads must match the portrait and landscape sources for their respective viewports.");
}
const fullWidthHeroFile = path.join(dist, fullWidthHero.slice(1));
const originalHeroFile = path.join(dist, "media/2026/06/background-hero-trang-lien-he-sttailor.webp");
if (!existsSync(fullWidthHeroFile) || statSync(fullWidthHeroFile).size >= statSync(originalHeroFile).size) failures.push("The native-width hero candidate must be smaller than the original.");
const landscapeAvifCandidates = [...(landscapeSource ?? "").matchAll(/(\/media\/[^, ]+\.avif) (\d+)w/g)];
if (landscapeAvifCandidates.length === 0 || landscapeAvifCandidates.at(-1)?.[2] !== "1717" || landscapeAvifCandidates.some(([, src, width]) => {
  const webp = heroImage.match(new RegExp(`(/media/[^, "]+-${width}-[a-f0-9]{12}\\.webp) ${width}w`))?.[1];
  const candidate = path.join(dist, src.slice(1));
  return !webp || !existsSync(candidate) || statSync(candidate).size >= statSync(path.join(dist, webp.slice(1))).size;
})) failures.push("The matched landscape AVIF candidates must be smaller than their WebP fallbacks.");
const portraitAvifCandidates = [...(portraitSource ?? "").matchAll(/(\/media\/[^, ]+\.avif) (\d+)w/g)];
const portraitWebpCandidates = new Map([...(portraitFallback ?? "").matchAll(/(\/media\/[^, ]+\.webp) (\d+)w/g)].map(([, src, width]) => [width, src]));
if (portraitAvifCandidates.map(([, , width]) => width).join(",") !== "672,780,860" || portraitWebpCandidates.size !== 3 ||
    !existsSync(fullWidthHeroFile) || portraitAvifCandidates.some(([, src, width]) => {
      const webp = portraitWebpCandidates.get(width);
      if (!webp) return true;
      const avifFile = path.join(dist, src.slice(1));
      const webpFile = path.join(dist, webp.slice(1));
      return !existsSync(avifFile) || !existsSync(webpFile) || statSync(avifFile).size >= statSync(webpFile).size ||
        statSync(webpFile).size >= statSync(fullWidthHeroFile).size;
    })) failures.push("Each portrait AVIF must be smaller than its matched WebP fallback, and both must be smaller than the landscape candidate.");
const homeCardPictures = [...home.matchAll(/<picture>(<source[^>]+>)+<img[^>]+class="st-home-editorial__photo"[^>]*><\/picture>/g)];
if (homeCardPictures.length !== homeCards.length || homeCardPictures.some(([picture]) => !picture.startsWith('<picture><source type="image/avif" media="(max-width: 440px)"') || !picture.includes('.webp ') || !picture.includes('loading="lazy"'))) failures.push("Every home card must offer a mobile AVIF, a WebP fallback and lazy loading.");
if (!home.includes('loading="lazy"') || home.includes('loading="eager"')) failures.push("Deferred images or map loading are not configured correctly.");
if (!home.includes('class="st-home-guide-strip"') || !home.includes('href="/cam-nang-may-do/"')) failures.push("Home tailoring-guide discovery strip is missing.");
const footerSocial = home.match(/<nav class="st-footer-v7__social"[\s\S]*?<\/nav>/)?.[0] ?? "";
const socialDestinations = [...footerSocial.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
if (socialDestinations.length !== 10 || new Set(socialDestinations).size !== 10) failures.push("FOLLOW must contain exactly ten unique approved social destinations.");
if (existsSync(path.join(dist, "icons", "simple-x-000000.svg"))) failures.push("Retired social icon must not be published.");
for (const channel of ["Facebook", "Zalo", "Instagram", "Threads", "YouTube", "LinkedIn", "WhatsApp", "Pinterest", "TikTok", "Tripadvisor"]) {
  if (!footerSocial.includes(channel)) failures.push(`Footer social channel missing: ${channel}`);
}
for (const excluded of ["Telephone", "Email"]) {
  if (footerSocial.includes(excluded)) failures.push(`Footer social channel must not include: ${excluded}`);
}
if (!home.includes("S.T Tailor showroom map")) failures.push("Shared footer is missing the Google Maps embed.");
for (const route of expectedRoutes) {
  const html = readFileSync(path.join(dist, route.slice(1), "index.html"), "utf8");
  const sharedFooter = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
  for (const failure of showroomMapFailures(html, sharedFooter, route)) failures.push(`${failure}: ${route}`);
}
const securityText = readFileSync(path.join(dist, ".well-known", "security.txt"), "utf8");
const securityExpiry = Date.parse(securityText.match(/^Expires: (.+)$/m)?.[1] ?? "");
if (!securityText.includes("Contact: mailto:contact.sttailor@gmail.com") || !securityText.includes("Canonical: https://sttailor.com/.well-known/security.txt") || !(securityExpiry > Date.now())) failures.push("Security disclosure contact must be valid and unexpired.");
if (home.includes("st-footer-v7__top")) failures.push("Removed footer promotion band is still present.");
if (!home.includes('class="st-footer-v7__bottom st-footer-v8__legal"') || !home.includes('aria-label="Client policies"')) failures.push("Right-aligned client policy section is missing.");

const contact = readFileSync(path.join(dist, "lien-he", "index.html"), "utf8");
if (!contact.includes("1st Floor, 258 Le Thanh Ton, Tan Dinh Ward") || contact.includes("Tầng 1, 258 Lê Thánh Tôn")) failures.push("Contact's single-language address must be entirely in English.");
const shippingPolicy = readFileSync(path.join(dist, "chinh-sach-van-chuyen", "index.html"), "utf8");
if (!shippingPolicy.includes("1st Floor, 258 Le Thanh Ton, Tan Dinh Ward, Ho Chi Minh City, Vietnam") || !shippingPolicy.includes("Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định, Thành phố Hồ Chí Minh, Việt Nam")) failures.push("Shipping collection address must stay synchronized in both languages.");
const contactCards = contact.match(/st-contact-card--[a-z]+/g) ?? [];
for (const channel of ["hotline", "whatsapp", "zalo", "email", "instagram", "messenger"]) {
  if (!contactCards.includes(`st-contact-card--${channel}`)) failures.push(`Contact channel missing: ${channel}`);
}
for (const excluded of ["linkedin", "facebook", "pinterest", "youtube", "tiktok", "threads", "x"]) {
  if (contactCards.includes(`st-contact-card--${excluded}`)) failures.push(`Retired contact channel remains: ${excluded}`);
}
if (contact.includes("st-contact-hero") || contact.includes("Tell us what you are dressing for") || contact.includes("Hãy chia sẻ dịp sử dụng")) failures.push("Contact hero band still remains after the requested removal.");
if ((contact.match(/<h1\b/g) ?? []).length !== 1 || !contact.includes("CONTACT DETAILS")) failures.push("Contact page must retain one semantic H1 after its introduction band is removed.");
if (!hasContactIntroduction(contact)) {
  failures.push("Contact must place its bilingual consultation guidance above the address and map columns.");
}
const contactFacts = contact.match(/<dl class="st-contact-info">([\s\S]*?)<\/dl>/)?.[1] ?? "";
const contactHours = contactFacts.match(/<dd><p>Monday–Sunday, ([\s\S]*?)<\/p><\/dd>/)?.[1] ?? "";
const hoursTimes = [...contactHours.matchAll(/<time datetime="(09:00|20:00)">\1<\/time>/g)].map(([, time]) => time);
if (!contactFacts.includes("data-showroom-clock") || (contactFacts.match(/data-local-time/g) ?? []).length !== 2) {
  failures.push("Contact needs a local time reading in both languages and a time zone when JavaScript is disabled.");
}
if (hoursTimes.join(" ") !== "09:00 20:00 09:00 20:00" || !/<br\s*\/?>\s*<span lang="vi">Thứ Hai–Chủ nhật/.test(contactHours)) {
  failures.push("Contact must display bilingual local opening times on separate lines.");
}
if ((contactFacts.match(/<dt\b[^>]*>[\s\S]*?<\/dt>\s*<dd\b[^>]*>/g) ?? []).length !== 5) {
  failures.push("Contact must pair the address, telephone, email, hours and website labels with their values.");
}

const services = readFileSync(path.join(dist, "dich-vu", "index.html"), "utf8");
for (const removedBlock of ["st-service-hero", "st-service-offerings", "st-service-brief", "st-service-process", "st-service-house-standard", "st-service-notes", "st-service-gallery-redirect", "st-service-commission-map__journey"]) {
  if (services.includes(removedBlock)) failures.push(`Removed Services block remains: ${removedBlock}`);
}
if (!services.includes("THE BESPOKE PROCESS") || !services.includes("QUY TRÌNH MAY ĐO") || !services.includes("st-bespoke-process__steps")) failures.push("Redesigned bespoke process is missing from Services.");
if ((services.match(/<h1\b/g) ?? []).length !== 1) failures.push("Services must contain exactly one primary H1 heading.");
const commissionMapRule = [...generatedCss.matchAll(/\.st-service-page\s+\.st-service-commission-map\{[^}]*\}/g)]
  .map((match) => match[0])
  .find((rule) => rule.includes("margin-top:0!important"));
if (!commissionMapRule) failures.push("Services commission map still retains the removed top whitespace.");
for (const retiredServiceGalleryFeature of ["st-service-gallery-suite", "st-tailor-client-measurement-session.jpg", "st-tailor-gallery-jacket-lining-mannequin.jpg", "OPEN THE GALLERY"]) {
  if (services.includes(retiredServiceGalleryFeature)) failures.push(`Retired Services Gallery route remains: ${retiredServiceGalleryFeature}`);
}
if (!services.includes("st-tailor-client-fabric-consultation.jpg")) failures.push("Services social thumbnail must use the approved fabric-consultation image.");
if (services.includes("st-tailor-client-shoulder-fitting.jpg")) failures.push("Services still exposes the retired shoulder-fitting thumbnail.");
if (!services.includes('og:image" content="https://sttailor.com/media/_responsive/2026/09/st-tailor-client-fabric-consultation-share-')) failures.push("Services social thumbnail does not use the approved fabric-consultation image.");

const pricing = readFileSync(path.join(dist, "bang-gia", "index.html"), "utf8");
for (const removedPricingHero of ["stpr-hero", "BESPOKE PRICING", "BẢNG GIÁ MAY ĐO", "Clear starting prices", "Giá khởi điểm rõ ràng"]) {
  if (pricing.includes(removedPricingHero)) failures.push(`Removed Pricing hero content remains: ${removedPricingHero}`);
}
if ((pricing.match(/<h1\b/g) ?? []).length !== 1) failures.push("Pricing must contain exactly one primary H1 heading.");
if (/\bVND<small\b/.test(pricing)) failures.push("Pricing needs a space between VND amounts and USD estimates for readable search snippets.");
if (!/<a\b[^>]*href="\/lien-he\/"[^>]*>\s*BOOK A CONSULTATION\b/.test(pricing)) {
  failures.push("Pricing’s consultation CTA must link to Contact.");
}
for (const pricingGalleryFeature of ["st-pricing-gallery-suite", 'href="/gallery/"', "st-tailor-gallery-canonico-cloth-books.jpg", "st-tailor-gallery-shoulder-lapel-detail.jpg", "VIEW THE GALLERY"]) {
  if (!pricing.includes(pricingGalleryFeature)) failures.push(`Pricing visual Gallery route is missing: ${pricingGalleryFeature}`);
}

const payment = readFileSync(path.join(dist, "phuong-thuc-thanh-toan", "index.html"), "utf8");
failures.push(...clientCareFailures(payment, true).map((issue) => `Payment: ${issue}`));

const about = readFileSync(path.join(dist, "gioi-thieu", "index.html"), "utf8");
for (const removedBlock of ["st-lux-gallery-redirect", "st-lux-appointment", "st-lux-provenance__archive-note", "WHAT GUIDES THE WORK"]) {
  if (about.includes(removedBlock)) failures.push(`Removed About block remains: ${removedBlock}`);
}
for (const clothFeature of ["st-cloth-heritage", "British cloth", "Italian cloth", "Vitale Barberis Canonico", "Vietnamese silk"]) {
  if (!about.includes(clothFeature)) failures.push(`About cloth heritage feature is missing: ${clothFeature}`);
}
for (const aboutSeoFeature of ["st-about-discovery", "PRIVATE TAILORING IN HO CHI MINH CITY", "CLOTHING ALTERATIONS", "taxID", "Founder & Tailoring Consultant", "AboutPage"]) {
  if (!about.includes(aboutSeoFeature)) failures.push(`About SEO/discovery feature is missing: ${aboutSeoFeature}`);
}
if (!about.includes('href="/chinh-sua-trang-phuc/"')) failures.push("About alterations discovery does not lead to the dedicated guide.");

const guideHub = readFileSync(path.join(dist, "cam-nang-may-do", "index.html"), "utf8");
for (const marker of ["st-guide-page", "st-guide-index", "/chon-vai-may-do/", "/quy-trinh-thu-do/", "/chinh-sua-trang-phuc/", "/bao-quan-giat-la/"]) {
  if (!guideHub.includes(marker)) failures.push(`Tailoring guide hub is missing: ${marker}`);
}
for (const route of ["chon-vai-may-do", "quy-trinh-thu-do", "chinh-sua-trang-phuc", "bao-quan-giat-la"]) {
  const guide = readFileSync(path.join(dist, route, "index.html"), "utf8");
  if (!guide.includes("st-guide-article") || !guide.includes('href="/cam-nang-may-do/"')) failures.push(`Guide article structure is incomplete: /${route}/`);
}
const careGuide = readFileSync(path.join(dist, "bao-quan-giat-la", "index.html"), "utf8");
for (const marker of ["CARE LABEL FIRST", "Đọc ký hiệu trước khi giặt", "Woolmark", "GINETEX", "Dry Clean Only"]) {
  if (!careGuide.includes(marker)) failures.push(`Garment-care guide is missing: ${marker}`);
}
for (const aboutGalleryFeature of ["st-about-gallery-bridge", 'href="/gallery/"', "THE S.T TAILOR GALLERY", "st-tailor-floral-dinner-jacket-showroom.png", "VIEW THE GALLERY"]) {
  if (!about.includes(aboutGalleryFeature)) failures.push(`About image-led Gallery discovery feature is missing: ${aboutGalleryFeature}`);
}

const gallery = readFileSync(path.join(dist, "gallery", "index.html"), "utf8");
const publishedAlbums = new Map(galleryAlbums.map(({ id, route }) => [id, readFileSync(path.join(dist, route.slice(1), "index.html"), "utf8")]));
const galleryArchive = [gallery, ...publishedAlbums.values()].join("\n");
const entranceRoute = "/lien-he/#loi-vao-nha-may";
const entranceGuideRoute = "/lien-he/loi-vao-nha-may/";
const entranceGuide = readFileSync(path.join(dist, entranceGuideRoute.slice(1), "index.html"), "utf8");
if (!publishedAlbums.get("showroom").includes(`href="${entranceRoute}"`) || !about.includes(`href="${entranceGuideRoute}"`) ||
    !contact.includes(`href="${entranceGuideRoute}"`) || !entranceGuide.includes(`href="${entranceRoute}"`) ||
    !contact.includes('id="loi-vao-nha-may"') || !contact.includes(`href="${galleryAlbumRoute("showroom")}#loi-vao-nha-may"`)) {
  failures.push("Showroom entrance photographs must be reachable from Contact, the Gallery and the Tripadvisor panel.");
}
const galleryAlbumBySeries = new Map(photoCollections.map(({ id, album }) => [id, album]));
for (const { route, collections, photoCollection } of showcasePages.filter((page) => page.collections || page.photoCollection)) {
  const story = readFileSync(path.join(dist, route.slice(1), "index.html"), "utf8");
  for (const { id } of collections ?? [photoCollection]) {
    const album = galleryAlbumBySeries.get(id);
    const series = `${galleryAlbumRoute(album)}#${id}`;
    if (!story.includes(`href="${series}"`) || !publishedAlbums.get(album).includes(`id="${id}"`) ||
      !gallery.includes(`id="${id}" href="${series}" data-gallery-legacy`)) failures.push(`${route} must link directly to its Gallery series and preserve the old fragment: ${series}.`);
  }
}
if (galleryArchive.includes("st-tailor-client-red-dinner-jacket.jpg")) failures.push("Retired red dinner jacket image remains in Gallery.");
for (const removedBlock of ["album-archive", "album-client-feedback", "st-gallery-closing"]) {
  if (new RegExp(`<section[^>]+${removedBlock}`).test(galleryArchive)) failures.push(`Removed Gallery block remains: ${removedBlock}`);
}
if (galleryAlbums.length !== 15 || (gallery.match(/st-gallery-numpad__card/g) ?? []).length !== galleryAlbums.length) {
  failures.push("The Gallery navigator must link to exactly fifteen albums.");
}
const chapterGroups = [...gallery.matchAll(/<section class="st-gallery-numpad__group" aria-labelledby="gallery-([\w-]+)">([\s\S]*?)<\/section>/g)];
if (chapterGroups.length !== galleryGroups.length || chapterGroups.some(([, id, markup], index) => {
  const group = galleryGroups[index];
  const albums = [...markup.matchAll(/<a id="album-([\w-]+)"/g)].map(([, album]) => album);
  return id !== group.id || !markup.includes(`<h3 id="gallery-${id}">`) || albums.join() !== group.albums.join();
})) failures.push("Each Gallery subject heading must introduce its complete set of albums in order.");
const gallerySeriesGroups = [...gallery.matchAll(/<h3 id="(gallery-series-[\w-]+)">([^<]+)<span lang="vi">([^<]+)<\/span><\/h3>\s*<ul aria-labelledby="\1">([\s\S]*?)<\/ul>/g)];
if (gallerySeriesGroups.length !== galleryAlbums.length || gallerySeriesGroups.some(([, headingId, english, vietnamese, links], index) => {
  const { id, route, labels } = galleryAlbums[index];
  const fragments = [...links.matchAll(/\bhref="([^"#]+)#([^"]+)"/g)];
  const expectedSeries = photoCollections.filter(({ album }) => album === id).map(({ id: series }) => series);
  if (publishedAlbums.get(id).includes('id="album-overview"')) expectedSeries.push("album-overview");
  if (id === "tuxedo") expectedSeries.push("st-gallery-client-series-title");
  if (id === "womenswear") expectedSeries.push("st-gallery-film-title");
  return headingId !== `gallery-series-${id}` || decodeAttributes(english).trim() !== labels[0] ||
    decodeAttributes(vietnamese) !== labels[1] || fragments.map(([, , fragment]) => fragment).join() !== expectedSeries.join() ||
    fragments.some(([, path, fragment]) => path !== route || !publishedAlbums.get(id).includes(`id="${fragment}"`));
})) failures.push("The Gallery series directory must preserve album order and link each bilingual group to its published series.");
if (!gallery.includes('<p class="st-prose-pair"><span lang="en">Explore fifteen photo albums ') || !gallery.includes('<span lang="vi">Khám phá mười lăm album ảnh ')) {
  failures.push("The Gallery introduction must describe the fifteen albums in both languages.");
}
for (const [id, newAlbum] of gallerySeriesMoves) {
  const entry = photoCollections.find((series) => series.id === id);
  const link = 'id="' + id + '" href="' + galleryAlbumRoute(newAlbum) + '#' + id + '" data-gallery-legacy';
  if (entry?.album !== newAlbum || !publishedAlbums.get(entry.previousAlbum)?.includes(link) ||
      !gallery.includes(link) || !publishedAlbums.get(newAlbum)?.includes('id="' + id + '" aria-labelledby=')) {
    failures.push('Moved Gallery series must preserve its links and have a focusable destination: ' + id);
  }
}
if (pageEditorialImages.get(galleryRoute).size !== 1) failures.push("Gallery hub must show only its own cover photograph.");
const galleryImageTags = [...galleryArchive.matchAll(/<img\b[^>]*\bsrc="(\/media\/[^\"]+)"[^>]*>/gi)];
const galleryContentImages = galleryImageTags.filter((match) => !match[1].includes("logo-sttailor") && !match[1].endsWith("/LinkedInLogo.png"));
const galleryImageSources = new Set(galleryContentImages.map((image) => image[1]));
if (galleryImageSources.size !== galleryContentImages.length) failures.push("Gallery repeats an editorial image.");
const overviewFigures = [...galleryArchive.matchAll(/<figure\b[^>]*\bclass="[^"]*\bst-album-grid__item\b[^"]*"[^>]*>[\s\S]*?<\/figure>/gi)];
if (overviewFigures.some(([figure]) => !/<figcaption\b[^>]*>[\s\S]+?<span lang="vi">[^<]+<\/span>[\s\S]*?<\/figcaption>/i.test(figure))) {
  failures.push("Each overview photograph needs a visible bilingual caption.");
}
const galleryCloseUpLinks = [...galleryArchive.matchAll(/<a\b[^>]*\bhref="(\/media\/[^" ]+)" data-gallery-close-up>([^<]+)<span lang="vi">([^<]+)<\/span><\/a>/g)];
const galleryCloseUpSources = new Set(galleryCloseUpLinks.map(([, src]) => src));
const photoData = utf8.decode(readFileSync(path.join(dist, agentPhotoIndexPath.slice(1))));
const { revision: photoRevision, photos } = JSON.parse(photoData);
const galleryDestinations = new Map([[galleryRoute, gallery], ...galleryAlbums.map(({ id, route }) => [route, publishedAlbums.get(id)])]);
const expectedPhotos = new Set([...galleryImageSources, ...galleryCloseUpSources]);
const targets = new Set();
if (photoData !== photoData.normalize("NFC") || photoRevision !== manifest.revision || /\uFFFD|á[º»]|Ã[\u0080-\u00BF]/.test(photoData)) {
  failures.push("Invalid photo index revision or encoding.");
}
const storyRoutes = new Set(showcasePages.map(({ route }) => route));
const storyPhotos = new Set([...storyRoutes].flatMap(route => [...(pageEditorialImages.get(route) ?? [])]));
// Use the rendered series rather than repeating the generator's assignment rules.
const albumStoryByPhoto = new Map();
for (const [series] of galleryArchive.matchAll(/<section class="st-gallery-series" [^>]*>[\s\S]*?<\/section>/g)) {
  const link = series.match(/<a class="st-gallery-series__link" href="([^"]+)" aria-describedby=/)?.[1];
  if (!link) continue;
  if (!storyRoutes.has(link)) failures.push("Unknown Gallery showcase destination: " + link);
  for (const [, id] of series.matchAll(/ id="(photo-[a-f0-9]{12})"/g)) albumStoryByPhoto.set(id, link);
}
if (!albumStoryByPhoto.size) failures.push("Gallery series are missing their photograph links.");
for (const { url, image, thumbnailUrl, caption, width, height, closeUp, showcase } of photos) {
  const { origin, pathname, hash } = new URL(url);
  const html = galleryDestinations.get(pathname);
  const id = hash.slice(1);
  const src = image.replace(/^https:\/\/sttailor\.com/, "");
  const story = showcase && new URL(showcase);
  const assignedStory = albumStoryByPhoto.get(id);
  if (storyRoutes.has(assignedStory) && assignedStory !== story?.pathname) failures.push(`Gallery story link mismatch: ${image}`);
  if (Boolean(story) !== storyPhotos.has(src) || (story &&
      (showcase !== "https://sttailor.com" + story.pathname || !storyRoutes.has(story.pathname) || !pageEditorialImages.get(story.pathname)?.has(src)))) {
    failures.push(`Missing or unrelated photograph showcase: ${image}`);
  }
  const fragment = html?.split(` id="${id}"`);
  const target = fragment?.[1]?.split(closeUp ? "</a>" : "</figure>", 1)[0] ?? "";
  const attr = closeUp ? "data-preview-alt" : "alt";
  const label = decodeAttributes(target.match(new RegExp(` ${attr}="([^"]+)"`))?.[1] ?? "");
  const dimensions = imageManifest[decodeURIComponent(src.slice("/media/".length))];
  const preview = dimensions?.responsive.find(file => file.width >= 320 && file.src.endsWith(".webp"));
  if (thumbnailUrl !== (preview && "https://sttailor.com" + preview.src)) {
    failures.push(`Photo index thumbnail differs from the published master: ${image}`);
  }
  if (!expectedPhotos.delete(src) || targets.has(url) || origin !== "https://sttailor.com" ||
      !/^photo-[a-f0-9]{12}$/.test(id) || fragment?.length !== 2 || !target.includes(`${closeUp ? "href" : "src"}="${src}"`) ||
      closeUp !== galleryCloseUpSources.has(src) || !caption.en || !caption.vi || `${caption.en} | ${caption.vi}` !== label ||
      width !== dimensions?.width || height !== dimensions?.height) {
    failures.push(`Invalid indexed photograph or fragment: ${url} (${image})`);
  }
  targets.add(url);
}
if (expectedPhotos.size) failures.push(`Missing ${expectedPhotos.size} Gallery photographs in the public index.`);
if (galleryCloseUpLinks.length !== galleryCloseUps.size || galleryCloseUpSources.size !== galleryCloseUpLinks.length) {
  failures.push("Gallery must link to each registered close-up with one bilingual link.");
}
for (const [link, src] of galleryCloseUpLinks) {
  const metadata = imageManifest[src.slice("/media/".length)];
  const previewSources = link.match(/\bdata-preview-srcset="([^"]+)"/)?.[1];
  const [english, vietnamese] = (link.match(/\bdata-preview-alt="([^"]+)"/)?.[1] ?? "").split(" | ");
  if (!metadata || !english || !vietnamese || !link.includes(`data-preview-width="${metadata.width}" data-preview-height="${metadata.height}"`) ||
      previewSources !== metadata.responsive.filter(({ width }) => width <= 1200).map(({ src, width }) => `${src} ${width}w`).join(", ")) {
    failures.push(`Gallery detail needs a documented, responsive preview and a full-size link: ${src}.`);
  }
}
for (const [detail, [overview]] of galleryCloseUps) {
  const detailPath = photoSource(detail);
  if (!galleryCloseUpSources.has(detailPath) || galleryImageSources.has(detailPath) || !galleryImageSources.has(photoSource(overview))) {
    failures.push(`Gallery must display the overview of ${detail} and link to the close-up.`);
  }
}
for (const { route, photos } of [...showroomDetailCollections, ...decemberShirtCollections]) {
  const storyImages = pageEditorialImages.get(route);
  for (const [photo] of photos) {
    if (!storyImages?.has(photoSource(photo))) failures.push(`${route} must display every photograph in its series: ${photo}`);
  }
}
const chapterCounts = new Map([...gallery.matchAll(/<a id="album-[\w-]+" href="(\/gallery\/[\w-]+\/)" class="st-gallery-numpad__card" data-gallery-legacy>[^\n]*?class="st-gallery-numpad__count">(\d+) photos? <span lang="vi">(\d+) ảnh<\/span>/g)]
  .map(([, route, english, vietnamese]) => [route, english === vietnamese ? Number(english) : NaN]));
if (chapterCounts.size !== galleryAlbums.length || galleryAlbums.some(({ route }) => chapterCounts.get(route) !== pageEditorialImages.get(route).size)) {
  failures.push("Gallery chapter cards must show the actual number of photographs in both languages.");
}
for (const { id, route, cover } of galleryAlbums) {
  const album = publishedAlbums.get(id);
  const card = gallery.match(new RegExp(`<a id="album-${id}"[^>]*>(.*?)<\\/a>`))?.[1] ?? "";
  const detailCount = (album.match(/data-gallery-close-up>/g) ?? []).length;
  const dialogs = [...album.matchAll(/<dialog class="st-gallery-preview"[^>]*>[\s\S]*?<\/dialog>/g)];
  if (dialogs.length !== Number(detailCount > 0) || dialogs.some(([dialog]) =>
    !dialog.includes('<form method="dialog">') || !dialog.includes("data-gallery-original") ||
    !dialog.includes('class="st-gallery-steps" hidden') || !dialog.includes('aria-keyshortcuts="ArrowLeft"') ||
    !dialog.includes('aria-keyshortcuts="ArrowRight"') || /<img\b/i.test(dialog))) {
    failures.push(`Gallery detail viewer must be keyboard closable and load images on request: ${route}.`);
  }
  if (dialogs.some(([dialog]) => !dialog.includes('class="st-gallery-preview__status" role="status"') ||
    !/<template data-gallery-preview-error>\s*<span lang="en">[^<]+<\/span>\s*<span lang="vi">[^<]+<\/span>\s*<\/template>/.test(dialog))) {
    failures.push(`Gallery detail viewer must announce an unavailable photo in both languages: ${route}.`);
  }
  const printedCloseUps = (markup) => {
    const match = markup.match(/class="st-gallery-close-up-count"><span lang="en">(\d+) close-ups?<\/span>\s*<span lang="vi">(\d+) ảnh cận cảnh<\/span>/);
    return match ? (match[1] === match[2] ? Number(match[1]) : NaN) : 0;
  };
  if (printedCloseUps(card) !== detailCount || printedCloseUps(album) !== detailCount) {
    failures.push(`Gallery must account for linked close-ups in both languages on the card and album: ${route}`);
  }
  const image = galleryContentImages.find(([, src]) => src === `/media/${cover}`)?.[0];
  const imageAlt = image?.match(/\salt="([^"]+)"/)?.[1];
  const albumMetaAlt = album.match(/<meta property="og:image:alt" content="([^"]+)"/i)?.[1];
  if (!imageAlt || decodeAttributes(imageAlt) !== decodeAttributes(albumMetaAlt) || !/\bst-gallery-album__cover-image\b/.test(image) || !/fetchpriority="high"/.test(image)) {
    failures.push(`Album lead photograph and share preview must use the same bilingual description: ${route}`);
  }
  const coverSources = album.match(/<picture><source type="image\/avif" srcset="([^"]+)" sizes="([^"]+)">(?=<img\b[^>]*class="st-gallery-album__cover-image")/);
  const coverPreload = album.match(/<link rel="preload" as="image" type="image\/avif"[^>]+>/)?.[0];
  if (!coverSources || !coverPreload?.includes(`imagesrcset="${coverSources[1]}"`) || !coverPreload.includes(`imagesizes="${coverSources[2]}"`) ||
    [240, 288].some((width) => !coverSources[1].includes(`.avif ${width}w`) || !image?.includes(`.webp ${width}w`))) {
    failures.push(`Album cover needs matching AVIF and WebP candidates for small portrait frames: ${route}`);
  }
  const albumIntro = album.match(/<div class="st-gallery-album__intro">([\s\S]*?)<\/div>/)?.[1] ?? "";
  const albumIntroPairs = [...albumIntro.matchAll(/<p class="[^"]*\bst-prose-pair\b[^"]*"><span lang="en">[\s\S]*?<\/span>\s*<span lang="vi">[\s\S]*?<\/span><\/p>/g)];
  if (!album.includes(`href="${galleryRoute}#gallery-chapters"`) || !album.includes(`id="album-${id}"`) ||
    albumIntroPairs.length !== 2 || !albumIntro.includes("st-gallery-album__context")) {
    failures.push(`Album needs unique introductory copy and a direct way back to the Gallery: ${route}`);
  }
  if (!album.includes('class="st-gallery-album__guide st-gallery-album__guide--primary" href="#album-photographs"') || !album.includes('<h2 id="album-photographs" class="st-gallery-album__photos-title" tabindex="-1">')) {
    failures.push(`Album is missing its keyboard-accessible link to the photographs: ${route}`);
  }
  const seriesIndex = album.match(/<details class="st-gallery-series-index st-gallery-series-index--album">([\s\S]*?)<\/details>/)?.[1] ?? "";
  const otherAlbums = seriesIndex.match(/<ul aria-labelledby="other-albums">([\s\S]*?)<\/ul>/)?.[1] ?? "";
  const movedSeries = photoCollections.filter(({ previousAlbum }) => previousAlbum === id);
  if (movedSeries.length !== (otherAlbums.match(/data-gallery-legacy/g) ?? []).length ||
      movedSeries.some((series) => !otherAlbums.includes(`href="${galleryAlbumRoute(series.album)}#${series.id}"`))) {
    failures.push(`Links to photo series in other albums must be separate from local sections: ${route}`);
  }
  const seriesLinks = [...seriesIndex.matchAll(/<a href="(#[^"]+)"><span lang="en">([^<]+)<\/span>\s*<span lang="vi">([^<]+)<\/span><\/a>/g)];
  const sections = new Set(photoCollections.filter(({ album }) => album === id).map((section) => `#${section.id}`));
  if (album.includes('class="st-album-grid ')) sections.add("#album-overview");
  if (id === "tuxedo") sections.add("#st-gallery-client-series-title");
  if (id === "womenswear") sections.add("#st-gallery-film-title");
  const focusableTargets = new Set([...album.matchAll(/\bid="([^"]+)"[^>]*\btabindex="-1"/g)].map(([, target]) => `#${target}`));
  if (seriesLinks.length !== sections.size || new Set(seriesLinks.map(([, href]) => href)).size !== sections.size ||
    seriesLinks.some(([, href]) => !sections.has(href) || !focusableTargets.has(href)) ||
    !seriesIndex.includes(`href="${galleryRoute}#gallery-chapters"`)) {
    failures.push(`Album index must link to each focusable bilingual photo series and the Gallery hub: ${route}`);
  }
  const canonical = `https://sttailor.com${route}`;
  const schema = JSON.parse(album.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1] ?? "{}")["@graph"] ?? [];
  const seriesList = schema.find((entity) => entity["@id"] === `${canonical}#photo-series`);
  const page = schema.find((entity) => entity["@id"] === `${canonical}#webpage`);
  const details = page?.associatedMedia ?? [];
  if (details.length !== detailCount || details.some((photo) => {
    const { contentUrl, name, alternateName, caption } = photo;
    return !album.includes(`href="${contentUrl?.replace("https://sttailor.com", "")}" data-gallery-close-up`) ||
      !name || !alternateName || caption !== `${name} | ${alternateName}` || !matchesPublishedImage(photo);
  })) {
    failures.push(`Gallery must describe each linked close-up in structured data: ${route}`);
  }
  const seriesItems = seriesList?.itemListElement ?? [];
  if (seriesList?.["@type"] !== "ItemList" || page?.mainEntity?.["@id"] !== seriesList["@id"] ||
    seriesList.numberOfItems !== sections.size || seriesItems.length !== seriesLinks.length ||
    seriesItems.some(({ url, name, alternateName, position, item }, index) => {
      const [, href, english, vietnamese] = seriesLinks[index];
      return url !== `${canonical}${href}` || item?.["@id"] !== url || item?.["@type"] !== "WebPageElement" ||
        name !== decodeAttributes(english) || alternateName !== decodeAttributes(vietnamese) || position !== index + 1;
    })) {
    failures.push(`Album's structured photo series must match the visible bilingual index: ${route}`);
  }
}
const galleryCover = galleryContentImages.find(([tag]) => tag.includes("st-gallery-hero__story-image"))?.[0] ?? "";
if (!/-360-[a-f0-9]{12}\.webp 360w/.test(galleryCover) || !/-736-[a-f0-9]{12}\.webp 736w/.test(galleryCover)) failures.push("Gallery cover needs fingerprinted compact candidates through its native width.");
const coverAlt = galleryCover.match(/\salt="([^"]+)"/)?.[1];
const coverShareAlt = gallery.match(/<meta property="og:image:alt" content="([^"]+)"/i)?.[1];
if (!coverAlt || coverAlt !== coverShareAlt) failures.push("The Gallery cover and share preview must use the same bilingual description.");
const responsiveAliases = JSON.parse(readFileSync(path.join(root, "artifacts", "responsive-aliases.json"), "utf8"));
const modernImagePaths = new Set();
for (const image of Object.values(imageManifest)) {
  for (const { src } of [...(image.portrait_avif ?? []), ...(image.portrait ?? []), ...(image.mobile_avif ?? []), ...(image.responsive_avif ?? [])]) {
    if (src) modernImagePaths.add(src);
  }
  for (const { src } of image.responsive) modernImagePaths.add(src);
}
for (const src of modernImagePaths) {
  const file = path.join(dist, src.slice(1));
  const alias = file.replace(/-[a-f0-9]{12}(?=\.(?:avif|webp)$)/, "");
  const aliasPath = src.replace(/-[a-f0-9]{12}(?=\.(?:avif|webp)$)/, "");
  const virtual = responsiveAliases[aliasPath] === src && aliasPath !== src;
  if (file === alias || !existsSync(file) || existsSync(alias) === virtual) {
    failures.push(`Responsive asset must have a fingerprint and a stable alias: ${src}`);
    continue;
  }
  const contents = readFileSync(file);
  const hash = createHash("sha256").update(contents).digest("hex").slice(0, 12);
  if (!src.endsWith(`-${hash}${path.extname(src)}`) || (!virtual && !contents.equals(readFileSync(alias)))) failures.push(`Responsive asset fingerprint or alias differs from the encoded bytes: ${src}`);
}
const sourceMedia = path.join(root, "source", "media");
const sourceImages = readdirSync(sourceMedia, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && /\.(?:jpe?g|png|webp)$/i.test(entry.name))
  .map((entry) => path.relative(sourceMedia, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"));
for (const asset of sourceImages) {
  if (!Object.hasOwn(imageManifest, asset)) failures.push(`Source image is absent from the public image manifest: ${asset}`);
  if (!existsSync(path.join(dist, "media", asset))) failures.push(`Source image original is absent from the public build: ${asset}`);
}
const exteriorPhoto = imageManifest["2026/09/st-tailor-showroom-exterior-evening.jpg"];
if (!exteriorPhoto || exteriorPhoto.width * 4 !== exteriorPhoto.height * 3) failures.push("Evening storefront image must preserve its upright 3:4 aspect ratio.");
const galleryExempt = new Set([
  // Signatures belong to their About profiles. The shared logo and social icon are branding.
  "2026/06/chu-ky-Son.webp",
  "2026/06/chu-ky-thinh.webp",
  "2026/09/LinkedInLogo.png",
  "2026/09/logo-sttailor.png",
  "2026/09/logo-sttailor-1000x1024.png",
  ...paymentNetworkMarks
]);
for (const asset of sourceImages) {
  if (!galleryExempt.has(asset) && !galleryImageSources.has(`/media/${asset}`) && !galleryCloseUpSources.has(`/media/${asset}`)) {
    failures.push(`Source editorial image is absent from Gallery: ${asset}`);
  }
}
if (!gallery.includes('class="st-gallery-hero__jump" href="#gallery-chapters"') ||
    !/<section[^>]+id="gallery-chapters"[^>]+tabindex="-1"/.test(gallery)) {
  failures.push("The Gallery introduction needs a direct, focusable link to its album index.");
}
const galleryImageDigests = new Map();
for (const source of [...galleryContentImages.map(([, src]) => src), ...galleryCloseUpLinks.map(([, src]) => src)]) {
  const metadata = imageManifest[source.slice("/media/".length)];
  if (!metadata || !/^[a-f0-9]{64}$/.test(metadata.decoded_sha256 ?? "")) {
    failures.push(`Gallery image is missing a decoded pixel digest: ${source}`);
    continue;
  }
  const identity = `${metadata.width}x${metadata.height}:${metadata.decoded_sha256}`;
  const firstSource = galleryImageDigests.get(identity);
  if (firstSource) failures.push(`Gallery repeats the same decoded image at ${firstSource} and ${source}.`);
  galleryImageDigests.set(identity, source);
}
for (const image of galleryContentImages) {
  const [, source] = image;
  const metadata = imageManifest[source.slice("/media/".length)];
  const alt = /\balt="([^\"]*)"/i.exec(image[0])?.[1] ?? "";
  const [altEn, altVi] = alt.split(" | ");
  if (!altEn?.trim() || !altVi?.trim()) failures.push(`Gallery image is missing a bilingual alt text: ${source}`);
  if (!/\bwidth="\d+"/i.test(image[0]) || !/\bheight="\d+"/i.test(image[0])) failures.push(`Gallery image is missing intrinsic dimensions: ${image[1]}`);
  const variants = [...(image[0].match(/\bsrcset="([^"]+)"/)?.[1] ?? "").matchAll(/\.webp (\d+)w/g)];
  if (!variants.length) failures.push(`Gallery image is missing responsive WebP candidates: ${image[1]}`);
  if (metadata?.width <= 1200 && !variants.some(([, width]) => Number(width) === metadata.width)) {
    failures.push(`Gallery image needs a native-width WebP for high-density displays: ${source}`);
  }
  if (/\bloading="lazy"/i.test(image[0])) {
    if (!/\bsizes="auto, /i.test(image[0])) failures.push(`Lazy Gallery image must use its rendered width with a fallback size: ${image[1]}`);
    if (variants.length > 6 || variants.some(([, width]) => Number(width) > 1200)) failures.push(`Lazy Gallery image exposes too many or oversized candidates: ${image[1]}`);
    for (const width of [480, 608]) {
      if (metadata?.width >= width && !variants.some(([, actual]) => Number(actual) === width)) {
        failures.push(`Gallery tile omits its ${width}px candidate: ${source}`);
      }
    }
  }
}
const avifGalleryTiles = [...galleryArchive.matchAll(secondaryAvifPattern)];
if (!avifGalleryTiles.some(([, , , image]) => image.includes("st-tailor-ivory-jacket-fitting-adjusting-lapel.webp"))) {
  failures.push("The ivory lapel Gallery tile must offer the measured smaller AVIF and a WebP fallback.");
}
if (!avifStoryPhotos.length) failures.push("No secondary story photograph uses a smaller AVIF source.");
for (const [, avifSrcset, sizes, image] of [...avifGalleryTiles, ...avifStoryPhotos]) {
  const webpSrcset = image.match(/\bsrcset="([^"]+)"/)?.[1] ?? "";
  const assets = (srcset) => [...srcset.matchAll(/(\/media\/[^,\s]+) (\d+)w/g)]
    .map(([, asset, width]) => ({ width: Number(width), bytes: statSync(path.join(dist, asset.slice(1))).size }));
  const avifs = assets(avifSrcset);
  const webps = assets(webpSrcset);
  if (!image.includes(`sizes="${sizes}"`) || !image.includes('loading="lazy"') ||
      avifs.length !== webps.length || avifs.some(({ width, bytes }, index) => width !== webps[index].width || bytes > webps[index].bytes * 0.9) ||
      !avifs.some(({ width, bytes }, index) => width <= 768 && webps[index].bytes - bytes >= 8 * 1024)) {
    failures.push(`Secondary AVIF source must preserve responsive WebP sizes and save transfer bytes: ${image.match(/\bsrc="([^"]+)"/)?.[1]}`);
  }
}
const galleryStoryHeaders = [...galleryArchive.matchAll(/<header class="st-gallery-series__head">([\s\S]*?)<\/header>/g)];
if (!galleryStoryHeaders.length || galleryStoryHeaders.some(([, header]) => !/<p class="st-prose-pair"><span lang="en">[\s\S]+?<\/span>\s+<span lang="vi">[\s\S]+?<\/span><\/p>/.test(header))) {
  failures.push("Every Gallery story introduction must place its English and Vietnamese copy in the full-width prose row.");
}
const { src: filmPath, playback: playbackPath, poster: posterPath } = fittingFilm;
const womenswearAlbum = publishedAlbums.get("womenswear");
const watchPage = readFileSync(path.join(dist, "phim-thu-do", "index.html"), "utf8");
if ((galleryArchive.match(/<video\b/gi) ?? []).length !== 1) failures.push("Only the womenswear album should contain the fitting film in the Gallery.");
for (const [label, page] of [["Womenswear album", womenswearAlbum], ["Fitting film", watchPage]]) {
  const filmTag = page.match(/<video\b[^>]*>[\s\S]*?<\/video>/i)?.[0] ?? "";
  const sources = filmTag.match(/<source\b[^>]+>/gi) ?? [];
  if (!/\bcontrols\b/.test(filmTag) || !/\bplaysinline\b/.test(filmTag) || !/\bpreload="none"/.test(filmTag) ||
    /\bautoplay\b/.test(filmTag) || !filmTag.includes(`poster="${posterPath}"`) || sources.length !== 2 ||
    sources[0] !== `<source src="${playbackPath}" type="video/mp4">` ||
    sources[1] !== `<source src="${filmPath}" type="video/mp4" data-film-fallback>`) {
    failures.push(`${label} must use on-demand film playback and the original MP4 as a fallback.`);
  }
}
if (existsSync(path.join(dist, playbackPath.slice(1)))) failures.push("The fitting film playback URL must reuse the original MP4.");
if (!womenswearAlbum.includes("A fitting in motion") || !womenswearAlbum.includes("Thử phom qua chuyển động") || !womenswearAlbum.includes("Buổi thử trang phục nữ")) failures.push("Gallery fitting film is missing its bilingual editorial copy.");
for (const [asset, minimum, maximum] of [[filmPath, 100_000, 8_000_000], [posterPath, 10_000, 200_000]]) {
  const file = path.join(dist, asset.slice(1));
  if (!existsSync(file) || statSync(file).size < minimum || statSync(file).size > maximum) failures.push(`Gallery film asset is missing or outside its delivery budget: ${asset}`);
}
const galleryJsonLd = gallery.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1] ?? "{}";
const galleryGraph = JSON.parse(galleryJsonLd)["@graph"] ?? [];
const galleryImageList = galleryGraph.find((entity) => entity["@id"] === "https://sttailor.com/gallery/#images");
const galleryAlbumItems = galleryImageList?.itemListElement ?? [];
const galleryPageId = "https://sttailor.com/gallery/#webpage";
const galleryParts = galleryGraph.find((entity) => entity["@id"] === galleryPageId)?.hasPart ?? [];
if (galleryParts.length !== galleryAlbums.length || galleryAlbums.some(({ route, subjects }, index) => {
  const part = galleryParts[index];
  return part?.["@type"] !== "CollectionPage" || part["@id"] !== `https://sttailor.com${route}#webpage` ||
    galleryAlbumItems[index]?.item?.["@id"] !== part["@id"] || part.description !== subjects.join(" | ");
})) {
  failures.push("Gallery structured data must connect the album list to each canonical collection and its bilingual subjects.");
}
if (Buffer.byteLength(galleryJsonLd) > 16_000 || galleryImageList?.["@type"] !== "ItemList" ||
    galleryAlbumItems.length !== galleryAlbums.length ||
    galleryImageList.numberOfItems !== galleryAlbumItems.length || galleryAlbumItems.some((item, index) => {
  const { route, labels: [english, vietnamese] } = galleryAlbums[index];
  return item?.["@type"] !== "ListItem" || item.position !== index + 1 ||
    item.url !== `https://sttailor.com${route}` || item.name !== english || item.alternateName !== vietnamese;
})) failures.push("Gallery structured data must list all canonical album pages and their bilingual titles.");
for (const { id, route, cover } of galleryAlbums) {
  const json = publishedAlbums.get(id).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1] ?? "{}";
  const graph = JSON.parse(json)["@graph"] ?? [];
  const webPage = graph.find((entity) => entity["@id"] === `https://sttailor.com${route}#webpage`);
  if (webPage?.["@type"] !== "CollectionPage" || webPage.isPartOf?.["@id"] !== galleryPageId || webPage.primaryImageOfPage?.contentUrl !== `https://sttailor.com/media/${cover}` ||
    graph.some((entity) => entity["@type"] === "VideoObject")) failures.push(`Gallery album must report a collection with its own representative photograph: ${route}`);
}
const watchGraph = JSON.parse(watchPage.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1] ?? "{}")["@graph"] ?? [];
const watchVideos = watchGraph.filter((item) => item["@type"] === "VideoObject");
if (galleryGraph.some((item) => item["@type"] === "VideoObject") || watchVideos.length !== 1 || watchVideos[0]?.contentUrl !== `https://sttailor.com${filmPath}` || watchVideos[0]?.thumbnailUrl !== `https://sttailor.com${posterPath}` || watchVideos[0]?.duration !== "PT34S") failures.push("The fitting watch page must own the VideoObject.");
if (!womenswearAlbum.includes('href="/phim-thu-do/"') || !watchPage.includes(`src="${filmPath}"`)) failures.push("The fitting watch page or its Gallery link is incomplete.");
for (const requiredAsset of ["st-tailor-archive-red-patterned-lining.jpg", "st-tailor-made-to-measure-stories-gallery.jpg", "st-tailor-magenta-floral-wrap-dress-and-navy-suit.jpg", "st-tailor-magenta-floral-wrap-dress-full-length.jpg", "st-tailor-magenta-floral-wrap-dress-detail.jpg", "st-tailor-showroom-exterior-evening.jpg"]) {
  if (galleryContentImages.filter((image) => image[1].endsWith(`/${requiredAsset}`)).length !== 1) failures.push(`Gallery retained image must appear exactly once: ${requiredAsset}`);
}

const notFound = readFileSync(path.join(dist, "404.html"), "utf8");
if (!notFound.includes("Back to Home") || !notFound.includes("Về trang chủ")) failures.push("404 page is missing the required Back to Home action.");

if (/X-Robots-Tag:[^\n]*\b(?:noindex|noimageindex|none)\b/i.test(assetHeaders)) failures.push("Public asset headers prevent search indexing.");
const archiveRoot = path.join(dist, "media", "sources");
const archivePaths = readdirSync(archiveRoot, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile())
  .map((entry) => `/media/sources/${path.relative(archiveRoot, path.join(entry.parentPath, entry.name)).split(path.sep).join("/")}`);
if (archivePaths.length !== publicPhotoArchives.size || archivePaths.some((asset) => !publicPhotoArchives.has(asset))) {
  failures.push("The build must contain only the approved full-resolution photo archives.");
}
for (const [asset, expectedHash] of publicPhotoArchives) {
  const file = path.join(dist, asset.slice(1));
  if (!existsSync(file) || createHash("sha256").update(readFileSync(file)).digest("hex") !== expectedHash) {
    failures.push(`The published archive is missing or differs from the approved bytes: ${asset}`);
  }
}
const galleryDownloads = new Set();
for (const [figure] of galleryArchive.matchAll(/<figure\b[^>]*>[\s\S]*?<\/figure>/g)) {
  const master = figure.match(/<img\b[^>]*\bsrc="(\/media\/[^"]+)"/)?.[1];
  if (master) {
    const links = [...figure.matchAll(/<a class="st-photo-link" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    if (links.length !== 1 || links[0][1] !== master || !links[0][2].includes(`src="${master}"`)) {
      failures.push(`Gallery image does not link to its own full-size file: ${master}`);
    }
  }
  const match = figure.match(/<a\b[^>]*\bhref="(\/media\/sources\/[^"]+)"[^>]*>[\s\S]*?<\/a>/);
  if (!match) continue;
  const [link, original] = match;
  const photo = figure.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1];
  const descriptionId = link.match(/aria-describedby="([^"]+)"/)?.[1];
  if (!publicPhotoArchives.has(original) || publicPhotoArchiveDownloads.get(photo) !== original ||
      !link.includes('type="image/heic" download ') || !figure.includes(`id="${descriptionId}"`) ||
      !link.includes('lang="en">Download full-size HEIC</span>') || !link.includes('lang="vi">Tải ảnh HEIC kích thước đầy đủ</span>')) {
    failures.push(`Gallery original needs a bilingual download link in the matching photograph: ${original}`);
  }
  galleryDownloads.add(original);
}
const galleryDownloadCount = [...galleryArchive.matchAll(/<a\b[^>]*\bhref="\/media\/sources\//g)].length;
if (galleryDownloadCount !== publicPhotoArchives.size || galleryDownloads.size !== publicPhotoArchives.size) {
  failures.push("Every approved full-resolution photo needs exactly one Gallery download link.");
}
if (strictTransportSecurity !== "max-age=31536000" || !assetHeaders.includes(`Strict-Transport-Security: ${strictTransportSecurity}\n`)) failures.push("Production HSTS must use the one-year host-only policy.");
for (const staticFile of ["robots.txt", "sitemap.xml", "llms.txt", "site.webmanifest", indexNowKeyFile]) {
  if (!existsSync(path.join(dist, staticFile))) failures.push(`Missing production discovery file: ${staticFile}`);
}
const markdownSummariesVi = new Map();
const uniqueSummariesVi = new Set();
for (const route of expectedRoutes) {
  const markdownFile = path.join(dist, markdownAssetPath(route).slice(1));
  const markdown = existsSync(markdownFile) ? utf8.decode(readFileSync(markdownFile)) : "";
  const summaryVi = markdown.match(/^description_vi: ("\S[^\n]*")$/m)?.[1];
  if (!markdown.includes(`\ncanonical: "https://sttailor.com${route}"\nlanguages: ["en","vi"]\n`) || !/^# \S/m.test(markdown) ||
      !summaryVi || markdown !== markdown.normalize("NFC") ||
      !markdown.split("\n---\n", 1)[0].endsWith(`\n${agentSearchFrontMatter}`) ||
      /\uFFFD|<script\b|<iframe\b|\]\(\/?__markdown\b/i.test(markdown)) {
    failures.push(`Missing or invalid bilingual Markdown representation: ${route}`);
  }
  if (summaryVi) {
    const vietnamese = JSON.parse(summaryVi);
    if (uniqueSummariesVi.has(vietnamese)) failures.push(`Markdown repeats another page's Vietnamese description: ${route}`);
    uniqueSummariesVi.add(vietnamese);
    markdownSummariesVi.set(markdownPublicPath(route), vietnamese);
  }
  if (/\]\(<[^>\n]+>\)\[/.test(markdown)) failures.push(`Markdown merges adjacent links: ${route}`);
}
const galleryMarkdown = utf8.decode(readFileSync(path.join(dist, markdownAssetPath(galleryRoute).slice(1))));
if (!/\n\nBrowse individual photo series \/ Xem từng bộ ảnh\n\n### Evening tailoring \/ Lễ phục\n\n- /.test(galleryMarkdown)) {
  failures.push("Gallery Markdown must preserve the photo series directory label and album headings.");
}
const contactMarkdown = utf8.decode(readFileSync(path.join(dist, markdownAssetPath("/lien-he/").slice(1))));
if (!/^# CONTACT DETAILS \/ THÔNG TIN LIÊN HỆ$/m.test(contactMarkdown) ||
    !/^1st Floor, 258 Le Thanh Ton, Tan Dinh Ward, Ho Chi Minh City, Vietnam\n\nLầu 1, 258 Lê Thánh Tôn, Phường Tân Định, Thành phố Hồ Chí Minh, Việt Nam$/m.test(contactMarkdown) ||
    !/\[Get directions in Google Maps \/ Xem đường đi trên Google Maps\]\(<https:\/\/(?:www\.google\.com\/maps\/|maps\.app\.goo\.gl\/)[^\r\n>]+>\)/.test(contactMarkdown)) {
  failures.push("Contact Markdown must separate its bilingual title and address, and preserve the directions link.");
}
const guideMarkdown = utf8.decode(readFileSync(path.join(dist, markdownAssetPath("/cam-nang-may-do/").slice(1))));
if (!/\[[^\r\n]*First tailoring consultation \/ Buổi tư vấn may đo đầu tiên[^\r\n]*\]\(<https:\/\/sttailor\.com\/cam-nang-may-do\/buoi-tu-van-dau-tien\/>\)/.test(guideMarkdown)) {
  failures.push("A bilingual guide card must remain one Markdown link with labeled languages.");
}
const pricingMarkdown = utf8.decode(readFileSync(path.join(dist, markdownAssetPath("/bang-gia/").slice(1))));
const pricingListNumbers = [...pricingMarkdown.matchAll(/^- {3}(0[1-6]) \/ [A-Z]+\n\n {4}## .+ \/ .+$/gm)]
  .map(([, number]) => number);
if (pricingListNumbers.join(" ") !== "01 02 03 04 05 06" ||
    (pricingMarkdown.match(/^ {4}From [\d,]+ VND\n\n {4}Approx\. US\$\d+$/gm) ?? []).length !== 5 ||
    !/^ {4}Quoted individually\n\n {4}Báo giá riêng theo hạng mục$/m.test(pricingMarkdown) || /VNDApprox\.|individuallyBáo/.test(pricingMarkdown)) {
  failures.push("Pricing Markdown must preserve all six bilingual list headings and separate the VND amounts, reference conversions and alterations quote.");
}
const aboutMarkdown = utf8.decode(readFileSync(path.join(dist, markdownAssetPath("/gioi-thieu/").slice(1))));
if (/Skip to directions|Opens in a new tab/.test(contactMarkdown) ||
    /Skip to full reviews|Reload review preview|Opens in a new tab/.test(aboutMarkdown) ||
    !/\[Read the full reviews \/ Đọc đánh giá đầy đủ\]\(<https:\/\/www\.tripadvisor\.com\//.test(aboutMarkdown)) {
  failures.push("Contact and About Markdown must keep public directions and review links without browser-only controls or announcements.");
}
if (!/^Vải Ý tinh tế\n\nSupple handle,/m.test(aboutMarkdown)) {
  failures.push("About Markdown must separate the cloth caption from its supporting copy.");
}
if ((aboutMarkdown.match(/chu-ky-(?:Son|thinh)\.webp>\)\n\n(?:Founder & )?Tailoring Consultant/g) ?? []).length !== 2) {
  failures.push("About Markdown must separate both signature images from their role captions.");
}
const llmsText = utf8.decode(readFileSync(path.join(dist, "llms.txt")));
if (!/^# S\.T Tailor$/m.test(llmsText) || llmsText.length < 50) failures.push("llms.txt is missing its Markdown heading or summary.");
if (![agentApiCatalogPath, agentSearchDescriptionPath, agentPageIndexPath, agentPhotoIndexPath].every((route) => llmsText.includes(`](https://sttailor.com${route})`))) {
  failures.push("llms.txt must link to the public search API and the static page index.");
}
const pageIndexText = utf8.decode(readFileSync(path.join(dist, agentPageIndexPath.slice(1))));
const pageIndex = JSON.parse(pageIndexText);
if (pageIndex.revision !== manifest.revision || pageIndexText !== pageIndexText.normalize("NFC") ||
    /\uFFFD|á[º»]|Ã[\u0080-\u00BF]/.test(pageIndexText) || pageIndex.pages.length !== manifest.routes.length ||
    !pageIndex.pages.every(({ url, markdown, title, description }, index) => {
      const route = manifest.routes[index];
      return url === `https://sttailor.com${route}` && markdown === `https://sttailor.com${markdownPublicPath(route)}` &&
        [title.en, title.vi, description.en, description.vi].every(value => typeof value === "string" && value.trim());
    })) failures.push("The static search index must describe every canonical route in both languages using normalized UTF-8.");
if (llmsText !== llmsText.normalize("NFC") || /\uFFFD|á[º»]|Ã[\u0080-\u00BF]/.test(llmsText) || !llmsText.includes("Địa chỉ: Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định")) failures.push("llms.txt must preserve normalized Vietnamese text.");
if (!hasOfficialDiscoveryProfiles(llmsText, readFileSync(path.join(dist, "index.html"), "utf8"))) {
  failures.push("llms.txt must list the ten official social profiles from the LocalBusiness entity exactly once in its profile directory.");
}
if (!llmsText.includes("[XML sitemap / Sơ đồ trang web XML](https://sttailor.com/sitemap.xml)")) failures.push("llms.txt must link to the production XML sitemap.");
if (!llmsText.includes(`\`GET ${agentSearchEndpoint}\``)) failures.push("llms.txt must advertise the hosted search endpoint.");
if (!llmsText.includes(`](${showroomDirectionsUrl})`) || !llmsText.includes("](https://www.tripadvisor.com/Attraction_Review-g293925-d34701232-Reviews-S_T_Tailor-Ho_Chi_Minh_City.html)")) {
  failures.push("llms.txt must link to the official map and Tripadvisor listing.");
}
for (const contact of ["tel:+84909556258", "mailto:contact.sttailor@gmail.com", "https://m.me/sttailor.hcm", "https://zalo.me/0909556258", "https://www.instagram.com/sttailorhcm/", "https://wa.me/84909556258"]) {
  if (!llmsText.includes(`](${contact})`)) failures.push(`llms.txt is missing a direct contact channel: ${contact}`);
}
const llmsEntries = [...llmsText.matchAll(/^- \[[^\]]+\]\(https:\/\/sttailor\.com(\/[^)]*)\): ([^\r\n]+)$/gm)];
if (llmsEntries.length && llmsText.indexOf("## Official profiles / Kênh chính thức") > llmsEntries[0].index) {
  failures.push("llms.txt must expose showroom contact and profiles ahead of the full page directory.");
}
const llmsPaths = new Set(llmsEntries.map(([, linkPath]) => linkPath));
if (llmsEntries.length !== expectedRoutes.length || llmsPaths.size !== expectedRoutes.length || expectedRoutes.some((route) => !llmsPaths.has(markdownPublicPath(route)))) {
  failures.push("llms.txt must describe and link to the Markdown representation of every canonical page exactly once.");
}
for (const [, route, summary] of llmsEntries) {
  const vietnamese = markdownSummariesVi.get(route);
  const vietnameseSuffix = ` / ${vietnamese}`;
  if (!vietnamese || !summary.endsWith(vietnameseSuffix) || !summary.slice(0, -vietnameseSuffix.length).trim()) {
    failures.push(`llms.txt must summarize ${route} in English and match its Markdown description in Vietnamese.`);
  }
}
if (existsSync(path.join(dist, indexNowKeyFile)) && readFileSync(path.join(dist, indexNowKeyFile), "utf8") !== `${indexNowKey}\n`) {
  failures.push("IndexNow ownership key file does not contain the expected key.");
}
const journal = utf8.decode(readFileSync(path.join(dist, "updates.xml")));
const feedDates = [...journal.matchAll(/<entry>\s*<id>https:\/\/sttailor\.com([^<]+)<\/id>\s*<title>[^<]+<\/title>\s*<updated>([^<]+)<\/updated>/g)];
if (feedDates.length !== 30 || new Set(feedDates.map(row => row[1])).size !== 30 ||
    feedDates.some(([, path, date], i) => date !== pageDiscovery.get(path)?.lastModified ||
      (i > 0 && Date.parse(date) > Date.parse(feedDates[i - 1][2]))) ||
    journal !== journal.normalize("NFC") || !llmsText.includes("https://sttailor.com/updates.xml")) {
  failures.push("The Atom feed must list the thirty latest articles with distinct URLs and verified dates.");
}
const sitemap = readFileSync(path.join(dist, "sitemap.xml"), "utf8");
if (Buffer.byteLength(sitemap, "utf8") > 50 * 1024 * 1024) failures.push("The uncompressed sitemap exceeds the 50 MB protocol limit.");
if (sitemap.includes("/media/sources/")) failures.push("The image sitemap must exclude full-resolution photo archives.");
const indexNowPageSignatures = manifest.indexNowPageSignatures ?? {};
if (Object.keys(indexNowPageSignatures).length !== expectedRoutes.length ||
    expectedRoutes.some((route) => !/^[a-f0-9]{64}$/.test(indexNowPageSignatures[route] ?? ""))) {
  failures.push("The IndexNow release manifest must carry a content signature for every canonical page.");
}
const sitemapLocations = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map(([, location]) => location);
if (sitemapLocations.length > 50_000) failures.push("The sitemap exceeds the 50,000-URL protocol limit.");
const sitemapUrls = new Set(sitemapLocations);
const discoveryRecords = new Map([...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><image:image><image:loc>([^<]+)<\/image:loc>/g)]
  .map(([, url, modified, image]) => [url, { modified, image }]));
for (const { url, parent, image, modified } of pageIndex.pages) {
  const record = discoveryRecords.get(url);
  const validParent = url === "https://sttailor.com/" ? parent === null : parent !== url && sitemapUrls.has(parent);
  if (!validParent || !record || record.modified !== modified || record.image !== image?.url || !image?.caption?.trim()) {
    failures.push(`Search index needs a canonical parent, sitemap date and captioned lead image for ${url}`);
  }
}
if (sitemapLocations.length !== expectedRoutes.length || sitemapUrls.size !== expectedRoutes.length || expectedRoutes.some((route) => !sitemapUrls.has(`https://sttailor.com${route}`)) || sitemap.includes("beta.sttailor.com")) {
  failures.push("Sitemap must list every canonical page exactly once.");
}
if (!sitemap.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"') || !sitemap.includes("<image:image>")) failures.push("Image sitemap discovery data is missing.");
const gallerySitemap = new Map([...sitemap.matchAll(/<url><loc>https:\/\/sttailor\.com(\/gallery\/(?:[\w-]+\/)?)<\/loc>([\s\S]*?)<\/url>/g)]
  .map(([, route, entry]) => [route, entry]));
const gallerySitemapImages = new Set();
for (const route of [galleryRoute, ...galleryAlbums.map(({ route }) => route)]) {
  const html = readFileSync(path.join(dist, route.slice(1), "index.html"), "utf8");
  const detailCrops = [...html.matchAll(/<a\b[^>]*\bhref="(\/media\/[^" ]+)" data-gallery-close-up>/g)].map(([, src]) => src);
  const expectedPhotos = new Set([...pageEditorialImages.get(route), ...detailCrops]);
  const sitemapPhotos = [...(gallerySitemap.get(route) ?? "").matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(([, image]) => image);
  if (sitemapPhotos.length !== expectedPhotos.size || [...expectedPhotos].some((src) => !sitemapPhotos.includes(`https://sttailor.com${src}`))) {
    failures.push(`Gallery image sitemap must list all photographs and detail crops for ${route}.`);
  }
  for (const image of sitemapPhotos) gallerySitemapImages.add(image);
}
if (gallerySitemapImages.size !== galleryContentImages.length + galleryCloseUpSources.size) failures.push("Gallery image sitemap must list each photograph and detail crop exactly once across the albums.");
const galleryLastModified = gallerySitemap.get(galleryRoute)?.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
if (!(Date.parse(galleryLastModified) >= Date.parse("2026-10-15T00:00:00+07:00"))) failures.push("Gallery lastmod predates the newly published client photographs.");
const watchSitemap = sitemap.match(/<url><loc>https:\/\/sttailor\.com\/phim-thu-do\/[\s\S]*?<\/url>/)?.[0] ?? "";
if (!sitemap.includes('xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"') || (sitemap.match(/<video:video>/g) ?? []).length !== 1 || !watchSitemap.includes(`<video:content_loc>https://sttailor.com${filmPath}</video:content_loc>`) || !watchSitemap.includes(`<video:thumbnail_loc>https://sttailor.com${posterPath}</video:thumbnail_loc>`)) failures.push("Fitting watch page video sitemap entry is missing or duplicated.");
for (const [, location, entry] of sitemap.matchAll(/<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)) {
  const images = [...entry.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(([, image]) => image);
  const imageUrls = new Set(images);
  if (images.length > 1000 || images.length !== imageUrls.size) failures.push(`Image sitemap has invalid image entries for ${location}`);
  const page = new URL(location);
  const discovery = pageDiscovery.get(page.pathname);
  const lastModified = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  if (!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}Z)?$/.test(lastModified ?? "") || !Number.isFinite(Date.parse(lastModified)) || lastModified !== discovery?.lastModified) {
    failures.push(`Sitemap lastmod does not match the page's dateModified: ${page.pathname}`);
  }
  if (!imageUrls.has(discovery?.primaryImage)) failures.push(`Sitemap omits the schema's primary page image: ${page.pathname}`);
  for (const image of images) {
    const asset = new URL(image);
    if (asset.origin !== page.origin || !asset.pathname.startsWith("/media/") || !existsSync(path.join(dist, decodeURIComponent(asset.pathname.slice(1))))) {
      failures.push(`Image sitemap lists an unpublished image on ${page.pathname}: ${image}`);
    }
  }
  for (const src of pageEditorialImages.get(page.pathname) ?? []) {
    if (!imageUrls.has(`${page.origin}${src}`)) failures.push(`Image sitemap omits an editorial image on ${page.pathname}: ${src}`);
  }
}
const ninaSitemap = sitemap.match(/<url><loc>https:\/\/sttailor\.com\/du-an\/nina-campos\/<\/loc>[\s\S]*?<\/url>/)?.[0] ?? "";
const ninaSitemapImages = [...ninaSitemap.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(([, image]) => image);
if (ninaSitemapImages.length !== ninaCampos.photos.length || ninaSitemapImages.some((image) => !gallerySitemapImages.has(image))) {
  failures.push("The Niña Campos project and the Gallery must each list the photographs in the series.");
}
const mobileNavRule = [...generatedCss.matchAll(/\.st-site-nav\{[^}]*\}/g)]
  .map((match) => match[0])
  .find((rule) => rule.includes("width:100vw!important"));
const mobileNavLinkRule = [...generatedCss.matchAll(/\.st-site-nav a[^\{]*\{[^}]*\}/g)]
  .map((match) => match[0])
  .find((rule) => rule.includes("align-items:flex-start") && rule.includes("text-align:left"));
if (!mobileNavRule?.includes("left:50%!important") || !mobileNavLinkRule) failures.push("Mobile navigation is not the requested full-width, left-aligned panel.");

const worker = readFileSync(path.join(root, "src", "worker.js"), "utf8");
for (const legacyPath of ["/en/", "/en/gioi-thieu/", "/about/", "/services/", "/pricing/", "/payment-methods/", "/contact/", "/refund_returns/", "/suit-fabrics-the-key-element-that-defines-true-elegance/"]) {
  if (!manifest.routes.includes(legacyRoutes.get(legacyPath))) failures.push(`Legacy 301 mapping has no published target: ${legacyPath}`);
}
if (!worker.includes('new URL("/not-found", url)')) failures.push("404 worker fallback does not fetch the canonical HTML asset body.");
for (const header of ["Strict-Transport-Security", "Content-Security-Policy", "X-Robots-Tag", "max-age=31536000, immutable", "max-age=604800"]) {
  if (!worker.includes(header)) failures.push(`Worker production header/cache rule is missing: ${header}`);
}
if (!worker.includes('headers.set("Strict-Transport-Security", strictTransportSecurity)')) failures.push("Apex Worker does not apply the shared HSTS policy.");
const siteScript = readFileSync(path.join(root, "src", "scripts", "site.js"), "utf8");
for (const key of ["Alt+M", "ArrowDown", "ArrowUp", "Escape", "Home", "End"]) {
  if (!siteScript.includes(key === "Alt+M" ? 'event.altKey' : `event.key === "${key}"`)) failures.push(`Navigation keyboard support is missing: ${key}`);
}
for (const marker of ['"contact_click"', '"consultation_intent"', '"page_type"', '"site_locale"', 'contact_method:', 'link_placement:']) {
  if (!siteScript.includes(marker)) failures.push(`Analytics or Clarity interaction instrumentation is missing: ${marker}`);
}
const wwwRedirect = readFileSync(path.join(root, "src", "www-redirect.js"), "utf8");
for (const redirectRule of ["status: 301", "Location: url.toString()", "max-age=86400", "Strict-Transport-Security"]) {
  if (!wwwRedirect.includes(redirectRule)) failures.push(`www redirect rule is missing: ${redirectRule}`);
}
if (!wwwRedirect.includes('"Strict-Transport-Security": strictTransportSecurity')) failures.push("www redirect Worker does not apply the shared HSTS policy.");
const wwwWorkerConfig = readFileSync(path.join(root, "wrangler.www.jsonc"), "utf8");
if (!wwwWorkerConfig.includes('"pattern": "www.sttailor.com/*"') || !wwwWorkerConfig.includes('"zone_name": "sttailor.com"')) failures.push("www must use a zone Worker Route rather than a disposable custom domain.");
const wwwDnsScript = readFileSync(path.join(root, "scripts", "ensure-www-dns.mjs"), "utf8");
for (const marker of ["CLOUDFLARE_API_TOKEN", "www.sttailor.com", 'type: "AAAA"', "proxied: true", 'type: "TXT"', "apple-domain-verification=yQzSEAR1bU9DtwAF"]) {
  if (!wwwDnsScript.includes(marker)) failures.push(`www DNS automation is missing: ${marker}`);
}
const wranglerConfig = JSON.parse(readFileSync(path.join(root, "wrangler.jsonc"), "utf8"));
const workerPaths = wranglerConfig.assets.run_worker_first;
if (!Array.isArray(workerPaths) || workerPaths.some(pattern => !/^\/(?:[^*!]*\*?)$/.test(pattern) || pattern === "/*")) {
  failures.push("Published pages and operational endpoints require explicit Worker routes.");
} else {
  const runsWorker = (path) => workerPaths.some(pattern => pattern === path || pattern.endsWith("*") && path.startsWith(pattern.slice(0, -1)));
  for (const route of manifest.routes) {
    if (!runsWorker(route) || !runsWorker(`${route}index.html`) || (route !== "/" && !runsWorker(route.slice(0, -1)))) failures.push(`Worker negotiation or canonical redirect can be bypassed for ${route}`);
  }
  for (const path of ["/index.md", "/robots.txt", "/sitemap.xml", "/updates.xml", "/llms.txt", "/auth.md", "/st-tailor.vcf", "/healthz", "/build-manifest.json", "/image-manifest.json", "/__markdown/index.md", "/media/sources/source.heic", fittingFilm.src, tripadvisorEmbedPath, agentApiCatalogPath, agentSearchDescriptionPath, agentPageIndexPath, agentPhotoIndexPath]) {
    if (!runsWorker(path)) failures.push(`The Worker must handle ${path}`);
  }
  if (!workerPaths.includes(fittingFilm.playback)) failures.push("The video playback URL requires an exact Worker route.");
  for (const path of ["/media/_responsive/photo.webp", "/media/2026/09/photo.webp", "/icons/icon.svg", "/styles/file.css", "/scripts/file.js", "/fonts/file.woff2"]) {
    if (runsWorker(path)) failures.push(`Static assets must bypass the Worker at ${path}`);
  }
}
const staticHeaders = readFileSync(path.join(dist, "_headers"), "utf8");
for (const [path, cache] of [
  ["/media/*", "public, max-age=604800"],
  ["/media/_responsive/*", "public, max-age=86400"],
  ["/styles/*", "public, max-age=31536000, immutable"],
  ["/scripts/*", "public, max-age=31536000, immutable"],
  ["/styles/site.css", "public, max-age=0, must-revalidate"],
  ["/scripts/site.js", "public, max-age=0, must-revalidate"],
  ["/scripts/review-preview.js", "public, max-age=0, must-revalidate"],
  ["/scripts/tripadvisor.js", "public, max-age=0, must-revalidate"]
]) {
  const block = staticHeaders.split(/\r?\n\r?\n/).find(value => value.split(/\r?\n/)[0] === path);
  if (!block?.split(/\r?\n/).includes(`  Cache-Control: ${cache}`)) failures.push(`Missing static cache policy for ${path}`);
}

if (failures.length) throw new Error(`Migration checks failed:\n${failures.join("\n")}`);
console.log(`PASS: ${manifest.routes.length} WordPress-source routes, ${manifest.localUploadAssets} local uploads, shared footer/map, approved removals, gallery placement, 404 action and legacy mappings verified.`);
