import assert from "node:assert/strict";
import { matchesWidgetPolicy } from "./verify-widget-policy.mjs";
import { readFileSync } from "node:fs";
import { publishedGtmFailures } from "./gtm-resource.mjs";
import { receivesRecoveryStylesheetHint } from "./recovery-stylesheet-hints.mjs";
import { agentApiCatalogLink, agentApiCatalogPath, agentApiResponse, agentPageIndexPath, agentPhotoIndexPath, agentSearchDescriptionPath, contentSignal, discoveryGuideLink, inspectAgentSearchMetadata, markdownAssetPath, markdownPublicPath, publicAgentFiles } from "../src/agent-discovery.js";
import { fittingFilm } from "../src/fitting-film.js";
import { indexNowKey, indexNowKeyFile } from "../src/indexnow.js";
import { renamedMedia } from "../src/legacy-media.js";
import { contentSecurityPolicy, strictTransportSecurity, tripadvisorEmbedPath } from "../src/security-policy.js";

const canonical = "https://sttailor.com";
const origin = process.env.STTAILOR_RECOVERY_ORIGIN || canonical;
const { revision, routes, routeStyles, tripadvisorScriptHref } = JSON.parse(readFileSync(new URL("../dist/build-manifest.json", import.meta.url), "utf8"));
const expected = process.env.EXPECTED_BUILD_REVISION ?? revision;
const utf8 = new TextDecoder("utf-8", { fatal: true });
const revalidate = "public, max-age=0, must-revalidate";
const indexExclusion = /\b(?:noindex|noimageindex|none)\b/i;

async function request(path, expectedStatus = 200, headers) {
  const response = await fetch(new URL(path, origin), { headers, redirect: "manual", signal: AbortSignal.timeout(15_000) });
  assert.equal(response.status, expectedStatus, path);
  return response;
}

async function read(path, type, expectedStatus = 200) {
  const response = await request(path, expectedStatus);
  assert.equal(response.headers.get("content-type")?.split(";")[0], type, path);
  return utf8.decode(await response.arrayBuffer());
}

async function verifyDiscovery(path, type) {
  const response = await request(path);
  assert.equal(response.headers.get("content-type"), `${type}; charset=utf-8`, path);
  assert.equal(response.headers.get("cache-control"), revalidate, path);
  const body = utf8.decode(await response.arrayBuffer());
  const release = readFileSync(new URL(`../dist${path}`, import.meta.url), "utf8");
  assert.ok(body === release, `${path} differs from the release`);
  return response.headers;
}

const health = await request("/healthz");
assert.equal(health.headers.get("cache-control"), "no-store");
assert.equal(health.headers.get("x-robots-tag"), "noindex");
assert.deepEqual(await health.json(), { ok: true, site: "S.T Tailor", mode: "static-recovery", revision: expected });

if (origin === canonical) {
  const tagFailures = await publishedGtmFailures();
  assert.equal(tagFailures.length, 0, tagFailures.join("\n"));

  // Static Assets depend on the zone rewrite to reject these retired aliases.
  for (const path of ["/?attachment_id=3263", "/lien-he/?wc-ajax=get_refreshed_fragments"]) {
    const response = await request(path, 404);
    assert.equal(response.headers.get("cache-control"), "no-store", path);
    assert.ok((await response.text()).includes('name="robots" content="noindex, follow"'), path);
  }
  const campaign = await request("/lien-he/?utm_source=release-check");
  await campaign.body?.cancel();

  const imageManifest = JSON.parse(readFileSync(new URL("../dist/image-manifest.json", import.meta.url), "utf8"));
  const heroPath = "2026/06/background-hero-trang-lien-he-sttailor.webp";
  const hero = imageManifest[heroPath];
  const webp = hero.responsive[0].src;
  const immutable = "public, max-age=31536000, immutable";
  const probes = [
    [webp, 200, "image/webp", immutable],
    [hero.responsive_avif[0].src, 200, "image/avif", immutable],
    [hero.share.src, 200, "image/jpeg", immutable],
    [webp.replace(/-[a-f0-9]{12}\.webp$/, ".webp"), 200, "image/webp", "public, max-age=86400"],
    [`/media/${heroPath}`, 200, "image/webp", "public, max-age=604800"],
    ...[
      "/media/_responsive/sttailor-missing-responsive-probe.webp",
      "/media/sttailor-missing-original-probe.webp",
      "/styles/sttailor-missing-cache-probe.css",
      "/scripts/sttailor-missing-cache-probe.js",
      "/fonts/sttailor-missing-cache-probe.woff2",
      "/icons/sttailor-missing-cache-probe.svg"
    ].map(path => [path, 404, "text/html", "no-store"])
  ];
  await Promise.all(probes.map(async ([path, status, type, cache]) => {
    const response = await request(path, status);
    assert.equal(response.headers.get("content-type")?.split(";")[0], type, path);
    assert.equal(response.headers.get("cache-control"), cache, path);
    await response.body?.cancel();
  }));
}

function verifyGuideAccess(headers, path) {
  assert.equal(headers.get("access-control-allow-origin"), "*", path);
  assert.equal(headers.get("access-control-allow-credentials"), null, path);
  const exposed = headers.get("access-control-expose-headers")?.toLowerCase().split(/\s*,\s*/);
  for (const name of ["link", "content-signal"]) assert.ok(exposed?.includes(name), path);
}

const [, , llmsHeaders, authHeaders] = await Promise.all([
  verifyDiscovery("/sitemap.xml", "application/xml"),
  verifyDiscovery("/robots.txt", "text/plain"),
  verifyDiscovery("/llms.txt", "text/plain"),
  verifyDiscovery("/auth.md", "text/markdown"),
  ...publicAgentFiles.map(async ([path, mime]) => {
    const headers = await verifyDiscovery(path, mime);
    assert.equal(headers.get("access-control-allow-origin"), "*", path);
  }),
  verifyDiscovery("/st-tailor.vcf", "text/vcard"),
  ...[agentPageIndexPath, agentPhotoIndexPath].map(async path => {
    const headers = await verifyDiscovery(path, "application/json");
    assert.equal(headers.get("access-control-allow-origin"), "*", path);
    assert.equal(headers.get("access-control-allow-credentials"), null, path);
  })
]);
const feedHeaders = await verifyDiscovery("/updates.xml", "application/atom+xml");
verifyGuideAccess(feedHeaders, "/updates.xml");
assert.equal(feedHeaders.get("content-language"), "en, vi", "/updates.xml");
assert.equal(feedHeaders.get("content-signal"), contentSignal, "/updates.xml");
for (const link of [discoveryGuideLink, agentApiCatalogLink]) {
  assert.equal((feedHeaders.get("link") ?? "").split(link).length, 2, `Expected one ${link} on /updates.xml`);
}
verifyGuideAccess(llmsHeaders, "/llms.txt");
verifyGuideAccess(authHeaders, "/auth.md");
assert.equal(llmsHeaders.get("content-language"), "en, vi");
assert.equal(llmsHeaders.get("content-signal"), contentSignal);
assert.ok(llmsHeaders.get("link")?.includes(agentApiCatalogLink), "llms.txt must advertise the public API catalog");
assert.equal((await read(`/${indexNowKeyFile}`, "text/plain")).trim(), indexNowKey);

for (const path of [agentApiCatalogPath, agentSearchDescriptionPath]) {
  const response = await request(path);
  const release = agentApiResponse(path, "GET");
  assert.equal(response.headers.get("content-type"), release.headers.get("content-type"), path);
  assert.equal(response.headers.get("access-control-allow-origin"), "*", path);
  assert.ok(await response.text() === await release.text(), `${path} differs from the release`);
}

const filmFallback = await fetch(new URL(fittingFilm.src, origin), { method: "HEAD", signal: AbortSignal.timeout(15_000) });
assert.equal(filmFallback.status, 200);
assert.equal(filmFallback.headers.get("content-type")?.split(";")[0], "video/mp4");
const filmPlayback = await fetch(new URL(fittingFilm.playback, origin), { headers: { Range: "bytes=0-1" }, signal: AbortSignal.timeout(15_000) });
if (filmPlayback.status === 429) {
  assert.match(await filmPlayback.text(), /\b1027\b/);
  console.log("Worker request quota exhausted. The film's static MP4 fallback is available.");
} else {
  assert.equal(filmPlayback.status, 206);
  assert.match(filmPlayback.headers.get("content-range") ?? "", /^bytes 0-1\/\d+$/);
  assert.equal((await filmPlayback.arrayBuffer()).byteLength, 2);
}

let repeatedAgentMetadataPages = 0;
async function verifyRoute(route) {
  const response = await request(route);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html(?:;|$)/i, route);
  assert.equal(response.headers.get("content-security-policy"), contentSecurityPolicy(route));
  assert.equal(response.headers.get("strict-transport-security"), strictTransportSecurity);
  assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", indexExclusion, route);
  if (receivesRecoveryStylesheetHint(route)) {
    assert.ok(response.headers.get("link")?.includes(`<${routeStyles[route].href}>; rel=preload; as=style`), `Missing stylesheet hint for ${route}`);
  }
  const html = utf8.decode(await response.arrayBuffer());
  assert.ok(html.includes(`name="sttailor-build-revision" content="${expected}"`), route);
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}${route}">`), route);
  const alternatePath = markdownPublicPath(route);
  assert.ok(html.includes(`<link rel="alternate" href="${canonical}${alternatePath}" type="text/markdown">`), route);
  const { invalid, repeated } = inspectAgentSearchMetadata(html);
  assert.deepEqual(invalid, [], `Missing or conflicting Search for Agents metadata for ${route}: ${invalid.join(", ")}`);
  if (repeated.length) repeatedAgentMetadataPages += 1;
  const alternate = await request(alternatePath);
  assert.equal(alternate.headers.get("content-type"), "text/markdown; charset=utf-8", route);
  verifyGuideAccess(alternate.headers, alternatePath);
  assert.equal(alternate.headers.get("content-language"), "en, vi", route);
  assert.equal(alternate.headers.get("content-signal"), contentSignal, route);
  assert.equal(alternate.headers.get("cache-control"), revalidate, route);
  assert.doesNotMatch(alternate.headers.get("x-robots-tag") ?? "", indexExclusion, route);
  // Wrangler rewrites canonical response headers to the preview origin in local mode.
  const canonicalLink = `<${new URL(route, origin)}>; rel=canonical`;
  const links = alternate.headers.get("link");
  assert.ok([canonicalLink, discoveryGuideLink, agentApiCatalogLink].every(link => links?.includes(link)), `Markdown discovery links are incomplete for ${route}`);
  const markdown = utf8.decode(await alternate.arrayBuffer());
  const release = readFileSync(new URL(`../dist${markdownAssetPath(route)}`, import.meta.url), "utf8");
  assert.ok(markdown === release, `${alternatePath} differs from the release`);
}

let nextRoute = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (nextRoute < routes.length) await verifyRoute(routes[nextRoute++]);
}));
if (repeatedAgentMetadataPages) {
  console.log(`Cloudflare also injected matching Search for Agents metadata on ${repeatedAgentMetadataPages} pages.`);
}

if (origin === canonical) {
  const headers = { Accept: "text/markdown" };
  for (const route of ["/", "/gallery/", "/lien-he/loi-vao-nha-may/"]) {
    const html = await request(route, 200, { Accept: "text/html" });
    assert.match(html.headers.get("content-type") ?? "", /^text\/html(?:;|$)/i, route);
    assert.match(html.headers.get("vary") ?? "", /(?:^|,\s*)accept(?:,|$)/i, route);
    await html.body?.cancel();

    const markdown = await request(route, 200, headers);
    assert.equal(markdown.headers.get("content-type"), "text/markdown; charset=utf-8", route);
    assert.match(markdown.headers.get("vary") ?? "", /(?:^|,\s*)accept(?:,|$)/i, route);
    assert.ok(markdown.headers.get("link")?.includes(`<${canonical}${route}>; rel=canonical`), route);
    const release = readFileSync(new URL(`../dist${markdownAssetPath(route)}`, import.meta.url), "utf8");
    assert.equal(await markdown.text(), release, route);
  }
  for (const [from, to] of [
    ["/contact/", "/lien-he/index.md"],
    ["/en/bang-gia/", "/bang-gia/index.md"],
    ["/product-category/shirt/", "/dich-vu/so-mi-may-do/index.md"]
  ]) {
    const response = await request(`${from}?source=smoke`, 301, headers);
    assert.equal(new URL(response.headers.get("location"), origin).href, `${origin}${to}?source=smoke`, from);
    await response.body?.cancel();
    const markdown = await request(to);
    assert.equal(markdown.headers.get("content-type"), "text/markdown; charset=utf-8", to);
    await markdown.body?.cancel();
  }
  const missing = await request("/retired-wordpress-request/index.md", 404, headers);
  assert.match(missing.headers.get("content-type") ?? "", /^text\/html(?:;|$)/i);
  assert.match(missing.headers.get("x-robots-tag") ?? "", /\bnoindex\b/i);
  assert.doesNotMatch(missing.headers.get("link") ?? "", /rel=canonical/i);
  await missing.body?.cancel();
}

const widget = await request(tripadvisorEmbedPath);
// Wrangler rewrites absolute response headers, including script-src, to the preview origin.
assert.ok(matchesWidgetPolicy(widget.headers.get("content-security-policy"), new URL(tripadvisorScriptHref, origin).href), "Unexpected Tripadvisor preview CSP");
assert.equal(widget.headers.get("x-robots-tag"), "noindex, follow");
await widget.body?.cancel();

const legacy = await request("/contact/?source=smoke", 301);
assert.equal(new URL(legacy.headers.get("location"), origin).href, `${origin}/lien-he/?source=smoke`);
await legacy.body?.cancel();

const canonicalAliases = [
  ["/index.html", "/"],
  ["/contact/index.html", "/lien-he/"],
  ["/en/bang-gia/", "/bang-gia/"],
  ["/en/bang-gia/index.html", "/bang-gia/"],
  ["/en/bang-gia/index.md", "/bang-gia/index.md"],
  ["/shop/", "/san-pham/"],
  ["/shop/index.html", "/san-pham/"],
  ["/product-category/shirt/", "/dich-vu/so-mi-may-do/"],
  ["/product-category/shirt/page/2/", "/dich-vu/so-mi-may-do/"],
  ["/san-pham/blazer-xanh-duong/", "/san-pham/ao-khoac-xanh-da-troi/"],
  ["/san-pham/blazer-xanh-navy-2/index.md", "/san-pham/blazer-xanh-hai-hang-khuy/index.md"],
  ["/danh-muc/blog/index.html", "/cam-nang-may-do/"],
  ["/tag-san-pham/thoitrangnam/", "/dich-vu/trang-phuc-nam/"],
  ["/wp-sitemap.xml", "/sitemap.xml"],
  ["/gallery", "/gallery/"],
  ["/gallery/suit-va-blazer/index.html", "/gallery/suit-va-blazer/"],
  ["/gallery/so-mi-va-quan-tay/index.html", "/gallery/so-mi-may-do/"],
  ["/gallery/so-mi-va-quan-tay/index.md", "/gallery/so-mi-may-do/index.md"],
  ["/danh-muc-san-pham/jacket/", "/dich-vu/ao-khoac-may-do/"],
  ["/danh-muc-san-pham/blazer/index.html", "/dich-vu/ao-khoac-may-do/"],
  ["/danh-muc-san-pham/so-mi/", "/dich-vu/so-mi-may-do/"],
  ["/danh-muc-san-pham/so-mi/index.md", "/dich-vu/so-mi-may-do/index.md"],
  ["/danh-muc-san-pham/tuxedo/", "/gallery/le-phuc/"],
  ["/danh-muc-san-pham/tuxedo/index.md", "/gallery/le-phuc/index.md"],
  ["/san-pham/so-mi-trang/", "/san-pham/so-mi-trang-co-mo-rong/"],
  ["/san-pham/so-mi-lua-to-tam/index.md", "/san-pham/trang-phuc-lua-satin-hoa-tiet/index.md"],
  ["/san-pham/suite-nu/", "/dich-vu/trang-phuc-nu/"],
  ["/san-pham/shawl-lapel-satin/", "/san-pham/tuxedo-den-ve-sam/"],
  ["/san-pham/tuxedo-lua-lanh-my-a/index.md", "/cam-nang-may-do/trang-phuc-black-tie/index.md"],
  ["/trai-nghiem-san-pham-cua-khach-hang/", "/gallery/chan-dung-khach-hang/"],
  ["/quy-trinh-may-do-vest-cao-cap-tai-s-t-tailor-dien-ra-nhu-the-nao/", "/quy-trinh-thu-do/"],
  ["/san-pham/double-breasted-blazer-peak-lapels-six-button/index.md", "/san-pham/blazer-xanh-hai-hang-khuy/index.md"],
  ["/thuong-hieu/s-t-tailor/index.html", "/gioi-thieu/"],
  ["/7-bi-quyet-chon-bo-vest-phu-hop-voi-dang-nguoi-nam-gioi/", "/cam-nang-may-do/kiem-tra-phom-suit/"],
  ["/7-bi-quyet-chon-bo-vest-phu-hop-voi-dang-nguoi-nam-gioi/index.html", "/cam-nang-may-do/kiem-tra-phom-suit/"],
  ["/7-bi-quyet-chon-bo-vest-phu-hop-voi-dang-nguoi-nam-gioi/index.md", "/cam-nang-may-do/kiem-tra-phom-suit/index.md"],
  ["/how-to-choose-the-right-mens-suit-for-your-body-type/index.html", "/cam-nang-may-do/kiem-tra-phom-suit/"],
  ["/how-to-choose-the-right-mens-suit-for-your-body-type/index.md", "/cam-nang-may-do/kiem-tra-phom-suit/index.md"],
  ...["/the/vest-nam-dep/", "/en/the/vest-nam-dep/"].flatMap(path => [
    [path, "/dich-vu/suit-may-do/"],
    [path + "index.html", "/dich-vu/suit-may-do/"],
    [path + "index.md", "/dich-vu/suit-may-do/index.md"]
  ]),
  ["/10-cach-bao-quan-vest-nam-luon-nhu-moi-bi-quyet-giu-phom-chuan-theo-thoi-gian/index.html", "/bao-quan-giat-la/"],
  ["/10-cach-bao-quan-vest-nam-luon-nhu-moi-bi-quyet-giu-phom-chuan-theo-thoi-gian/index.md", "/bao-quan-giat-la/index.md"],
  ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chuc/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/"],
  ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chuc/index.md", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/index.md"],
  ["/san-pham/blazer-mau-be-may-do-cao-cap-thanh-lich-tinh-te-theo-phong-cach-y/", "/san-pham/blazer-mau-be/"]
];
for (const [alias, destination] of canonicalAliases) {
  const response = await request(`${alias}?source=smoke`, 301);
  assert.equal(new URL(response.headers.get("location"), origin).href, `${origin}${destination}?source=smoke`, alias);
  await response.body?.cancel();
}

const legacyPhotos = [...renamedMedia, ["/wp-content/uploads/2026/06/store-sttailor-1.webp", "/media/2026/06/store-sttailor-1.webp"]];
let nextPhoto = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  while (nextPhoto < legacyPhotos.length) {
    const [from, to] = legacyPhotos[nextPhoto++];
    const redirect = await request(`${from}?source=smoke`, 301);
    assert.equal(new URL(redirect.headers.get("location"), origin).href, `${origin}${to}?source=smoke`, from);
    await redirect.body?.cancel();
    const photo = await request(to);
    assert.match(photo.headers.get("content-type") ?? "", /^image\//, to);
    await photo.body?.cancel();
  }
}));
const missingUpload = await request("/wp-content/uploads/2026/06/sttailor-missing-recovery-probe.webp", 404);
assert.equal(missingUpload.headers.get("location"), null);
await missingUpload.body?.cancel();

assert.ok((await read("/sttailor-missing-recovery-probe", "text/html", 404)).includes('name="robots" content="noindex, follow"'));

for (const path of ["/404", "/404.html", "/not-found", "/not-found.html"]) {
  const response = await fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(15_000) });
  if (response.status === 429 && origin === canonical) {
    assert.match(await response.text(), /\b1027\b/, path);
    console.log(`Worker request quota exhausted for ${path}. The static missing-route check still passed.`);
    continue;
  }
  assert.equal(response.status, 404, path);
  assert.equal(response.headers.get("location"), null, path);
  assert.equal(response.headers.get("x-robots-tag"), "noindex, follow", path);
  assert.equal(response.headers.get("cache-control"), "no-store", path);
  assert.ok((await response.text()).includes('name="robots" content="noindex, follow"'), path);
}

if (origin === canonical) {
  const www = await request("https://www.sttailor.com/gallery/?source=smoke", 301);
  assert.equal(www.headers.get("location"), `${canonical}/gallery/?source=smoke`);
  await www.body?.cancel();
}

console.log(`Static recovery verified for ${routes.length} sitemap URLs at revision ${expected}.`);
