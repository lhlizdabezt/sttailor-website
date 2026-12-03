import buildManifest from "../dist/build-manifest.json" with { type: "json" };
import { indexNowKeyFile } from "./indexnow.js";
import { contentSecurityPolicy, strictTransportSecurity, tripadvisorEmbedPath } from "./security-policy.js";
import { fetchFittingFilm, fittingFilm } from "./fitting-film.js";
import { publicPhotoArchives } from "./public-photo-archives.js";
import { agentApiCatalogLink, agentApiResponse, contentSignal, discoveryGuideLink, markdownAssetPath, markdownPublicPath, prefersMarkdown } from "./agent-discovery.js";

const canonicalHost = "sttailor.com";
// Serve exactly the canonical routes emitted with the sitemap and page assets.
const routes = new Set(buildManifest.routes);
// Legacy paths have an intentional, permanent destination. Any
// path outside this table and the published routes remains a true 404.
const legacyRoutes = new Map([
  ["/favicon.ico/", "/icons/sttailor-favicon-48.png"],
  ["/en/", "/"],
  ["/en/gioi-thieu/", "/gioi-thieu/"],
  ["/about/", "/gioi-thieu/"],
  ["/services/", "/dich-vu/"],
  ["/gallery-page/", "/gallery/"],
  ["/product-category/blazer/", "/dich-vu/ao-khoac-may-do/"],
  ["/product-category/trouser/trouser-women/", "/dich-vu/quan-tay-may-do/quan-tay-nu/"],
  ["/product/mens-formal-blazer-jacket/", "/dich-vu/ao-khoac-may-do/"],
  ["/pricing/", "/bang-gia/"],
  ["/payment/", "/phuong-thuc-thanh-toan/"],
  ["/payment-methods/", "/phuong-thuc-thanh-toan/"],
  ["/contact/", "/lien-he/"],
  ["/tailoring-guide/", "/cam-nang-may-do/"],
  ["/mens-suits-a-timeless-wardrobe-essential-for-the-modern-gentleman/", "/dich-vu/suit-may-do/"],
  ["/office-suits-a-professional-appearance-that-leads-to-success/", "/cam-nang-may-do/xay-dung-tu-do-cong-so/"],
  ["/fabric-guide/", "/chon-vai-may-do/"],
  ["/suit-fabrics-the-key-element-that-defines-true-elegance/", "/chon-vai-may-do/"],
  ["/fitting-process/", "/quy-trinh-thu-do/"],
  ["/how-to-choose-the-right-mens-suit-for-your-body-type/", "/cam-nang-may-do/kiem-tra-phom-suit/"],
  ["/alterations/", "/chinh-sua-trang-phuc/"],
  ["/garment-care/", "/bao-quan-giat-la/"],
  ["/10-cach-bao-quan-vest-nam-luon-nhu-moi-bi-quyet-giu-phom-chuan-theo-thoi-gian/", "/bao-quan-giat-la/"],
  ["/refund_returns/", "/doi-tra-hoan-tien/"],
  ["/bao-hanh-sua-chua/", "/dich-vu/"]
]);
const archiveMedia = {
  one: { name: "navy-coastal-suit", widths: [360, 480, 672, 768] },
  two: { name: "grey-double-breasted-suit", widths: [360, 480] },
  three: { name: "grey-patterned-jacket", widths: [360, 480, 672] },
  four: { name: "red-patterned-lining", widths: [360, 480, 672, 768] }
};
const retiredJacketPhotoViews = new Map([
  ["02", "01"],
  ["06", "05"]
]);
const staticPrefixes = ["/media/", "/icons/", "/styles/", "/scripts/", "/fonts/"];
const discoveryTypes = new Map([
  ["/robots.txt", "text/plain"],
  ["/sitemap.xml", "application/xml"],
  ["/llms.txt", "text/plain"]
]);
const hourlyFiles = new Set(["/.well-known/security.txt", "/site.webmanifest", `/${indexNowKeyFile}`]);
const buildManifests = new Set(["/build-manifest.json", "/image-manifest.json"]);
const staticFiles = new Set([...discoveryTypes.keys(), ...hourlyFiles, ...buildManifests]);
const immutableAssets = [
  /^\/styles\/(?:page|site|navigation-no-script)-[a-f0-9]{12}\.css$/,
  /^\/scripts\/(?:site|tripadvisor)-[a-f0-9]{12}\.js$/,
  /^\/fonts\/[^/]+-[a-f0-9]{7}\.woff2$/,
  /^\/media\/_responsive\/.+-share-[a-f0-9]{12}\.jpg$/,
  /^\/media\/_responsive\/.+-\d+(?:-q68)?-[a-f0-9]{12}\.(?:avif|webp)$/
];

function isPhotoArchivePath(pathname, url) {
  if (!pathname.startsWith("/media/") || !pathname.includes("%")) return pathname.startsWith("/media/sources/");
  try {
    return new URL(decodeURIComponent(pathname), url).pathname.startsWith("/media/sources/");
  } catch {
    return false;
  }
}

function securityHeaders(response, pathname = "/", { markdownRoute } = {}) {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Strict-Transport-Security", strictTransportSecurity);
  const cacheable = response.ok || response.status === 304;
  const discoveryType = discoveryTypes.get(pathname);
  if (discoveryType && cacheable) headers.set("Content-Type", `${discoveryType}; charset=utf-8`);
  if (pathname === "/llms.txt" && cacheable) {
    headers.set("Content-Language", "en, vi");
    headers.set("Content-Signal", contentSignal);
    headers.append("Link", agentApiCatalogLink);
  }
  const contentType = headers.get("Content-Type") || "";
  const pageRoute = markdownRoute ?? pathname;
  const isCanonicalRoute = routes.has(pathname);
  const isPage = routes.has(pageRoute) && cacheable;
  const isHtml = !markdownRoute && (isCanonicalRoute || pathname.endsWith(".html") || pathname === "/not-found" || contentType.includes("text/html"));
  const revalidate = "public, max-age=0, must-revalidate";
  if (isPage) {
    const format = markdownRoute ? "text/markdown" : "text/html";
    const canonical = `https://${canonicalHost}${pageRoute}`;
    headers.set("Content-Type", `${format}; charset=utf-8`);
    headers.set("Content-Language", "en, vi");
    headers.set("Content-Signal", contentSignal);
    headers.set("X-Robots-Tag", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    if (markdownRoute) {
      headers.set("Link", `<${canonical}>; rel=canonical`);
    } else {
      // Cloudflare uses the per-route preload for Early Hints.
      const stylesheet = buildManifest.routeStyles[pathname];
      if (stylesheet) headers.set("Link", `<${stylesheet.href}>; rel=preload; as=style`);
      headers.append("Link", `<https://${canonicalHost}${markdownPublicPath(pageRoute)}>; rel="alternate"; type="text/markdown"`);
    }
    headers.append("Link", discoveryGuideLink);
    headers.append("Link", agentApiCatalogLink);
  }
  // The canonical URL negotiates its format, including when an asset fails.
  if (isCanonicalRoute) {
    const vary = headers.get("Vary")?.toLowerCase().split(/\s*,\s*/) ?? [];
    if (!vary.includes("accept") && !vary.includes("*")) headers.append("Vary", "Accept");
  }
  if (isHtml) {
    headers.set("Content-Security-Policy", contentSecurityPolicy(pathname));
    if (!isPage) headers.set("X-Robots-Tag", "noindex, follow");
  }
  if (cacheable && (buildManifests.has(pathname) || publicPhotoArchives.has(pathname))) {
    headers.set("X-Robots-Tag", "noindex");
  }
  if (response.status >= 400) {
    headers.set("Cache-Control", "no-store");
  } else if (cacheable) {
    if (pathname === tripadvisorEmbedPath) {
      headers.set("Cache-Control", `${revalidate}, no-transform`);
    } else if (isPage && !markdownRoute) {
      // Edge HTML rewriting can remove validators. Allow brief browser reuse
      // while Cloudflare continues to revalidate before serving the page.
      headers.set("Cache-Control", "public, max-age=60, must-revalidate");
      headers.set("Cloudflare-CDN-Cache-Control", revalidate);
    } else if (isPage || isHtml || discoveryType || buildManifests.has(pathname)) {
      headers.set("Cache-Control", revalidate);
    } else if (immutableAssets.some((pattern) => pattern.test(pathname))) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    } else if (pathname.startsWith("/styles/") || pathname.startsWith("/scripts/") || pathname.startsWith("/fonts/")) {
      headers.set("Cache-Control", revalidate);
    } else if (pathname.startsWith("/media/") || pathname.startsWith("/icons/")) {
      headers.set("Cache-Control", "public, max-age=604800");
    } else if (hourlyFiles.has(pathname)) {
      headers.set("Cache-Control", "public, max-age=3600");
    }
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

async function notFound(request, env, url) {
  // Cloudflare Assets reserves `/404.html` as a redirect target. The actual
  // document is generated from that source as `/not-found.html` so the worker
  // can return its body while preserving the requested URL and a 404 status.
  // Cloudflare's asset binding canonicalises HTML files to extensionless URLs.
  // Fetch the canonical asset path directly; requesting `/not-found.html`
  // yields a bodyless 307 response and would produce an empty 404 page.
  // Conditions and byte ranges for the original URL do not apply to this page.
  const source = await env.ASSETS.fetch(new Request(new URL("/not-found", url), { method: request.method === "HEAD" ? "HEAD" : "GET" }));
  const headers = new Headers(source.headers);
  headers.delete("Location");
  headers.delete("ETag");
  headers.delete("Last-Modified");
  headers.set("Content-Type", "text/html; charset=utf-8");
  return securityHeaders(new Response(source.body, { status: 404, statusText: "Not Found", headers }), url.pathname);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    const requestHost = (request.headers.get("host") || url.hostname).split(":", 1)[0].toLowerCase();

    if (pathname === "/healthz") {
      const headers = { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
      const body = request.method === "HEAD" ? null : JSON.stringify({ ok: true, site: "S.T Tailor", runtime: "Cloudflare Workers" });
      return securityHeaders(new Response(body, { headers }), pathname);
    }
    if (pathname === "/wp-login.php" || pathname.startsWith("/wp-admin")) {
      // WordPress was retired. Treat legacy administration endpoints as real,
      // non-indexable missing resources instead of creating a soft 404 redirect.
      return notFound(request, env, url);
    }
    if (requestHost === `www.${canonicalHost}`) {
      url.hostname = canonicalHost;
      return Response.redirect(url, 301);
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const apiDocument = agentApiResponse(pathname, request.method);
    if (apiDocument) return securityHeaders(apiDocument, pathname);
    // Retired WordPress attachment and WooCommerce AJAX URLs are not pages.
    // Serving the homepage for them creates misleading soft-404 duplicates.
    // Ordinary campaign/query parameters continue to reach the requested page.
    if (url.searchParams.has("attachment_id") || url.searchParams.has("wc-ajax")) {
      return notFound(request, env, url);
    }
    const archiveOriginal = /^\/(?:media|wp-content\/uploads)\/2026\/09\/st-tailor-archive-atelier-(one|two|three|four)\.jpg$/.exec(pathname);
    const archiveVariant = /^\/media\/_responsive\/2026\/09\/st-tailor-archive-atelier-(one|two|three|four)-(\d+)\.webp$/.exec(pathname);
    if (archiveOriginal) {
      const { name } = archiveMedia[archiveOriginal[1]];
      return Response.redirect(new URL(`/media/2026/09/st-tailor-archive-${name}.jpg${url.search}`, url), 301);
    }
    if (archiveVariant) {
      const { name, widths } = archiveMedia[archiveVariant[1]];
      if (widths.map(String).includes(archiveVariant[2])) {
        return Response.redirect(new URL(`/media/_responsive/2026/09/st-tailor-archive-${name}-${archiveVariant[2]}.webp${url.search}`, url), 301);
      }
    }
    const sandJacketPhoto = /^\/(?:media|wp-content\/uploads)\/2026\/11\/st-tailor-sand-patch-pocket-jacket-(\d{2})\.webp$/.exec(pathname);
    const publishedJacketView = retiredJacketPhotoViews.get(sandJacketPhoto?.[1]);
    if (publishedJacketView) {
      return Response.redirect(new URL(`/media/2026/11/st-tailor-sand-patch-pocket-jacket-${publishedJacketView}.webp${url.search}`, url), 301);
    }
    const legacyUpload = /^\/wp-content\/uploads\/(\d{4}\/(?:0[1-9]|1[0-2])\/[a-z0-9][a-z0-9._-]*\.(?:jpe?g|png|webp))$/i.exec(pathname);
    if (legacyUpload) {
      const destination = new URL(`/media/${legacyUpload[1]}`, url);
      const original = await env.ASSETS.fetch(new Request(destination, { method: "HEAD" }));
      if (original.status === 200 && original.headers.get("Content-Type")?.startsWith("image/")) {
        destination.search = url.search;
        return Response.redirect(destination, 301);
      }
    }
    const pathWithSlash = pathname === "/" || pathname.endsWith("/") ? pathname : `${pathname}/`;
    const legacyTarget = legacyRoutes.get(pathWithSlash);
    if (legacyTarget) {
      const destination = new URL(legacyTarget, url);
      destination.search = url.search;
      return Response.redirect(destination, 301);
    }
    if (pathname !== "/" && !pathname.endsWith("/") && routes.has(`${pathname}/`)) {
      return Response.redirect(new URL(`${pathname}/${url.search}`, url), 301);
    }
    if (pathname === fittingFilm.src) {
      return securityHeaders(await fetchFittingFilm(request, env.ASSETS), pathname);
    }
    if (!publicPhotoArchives.has(pathname) && isPhotoArchivePath(pathname, url)) {
      return notFound(request, env, url);
    }
    const markdownRoute = pathname.replace(/\/index\.md$/, "/");
    const explicitMarkdown = markdownRoute !== pathname;
    if (routes.has(markdownRoute) && (explicitMarkdown || prefersMarkdown(request.headers.get("Accept")))) {
      const asset = await env.ASSETS.fetch(new Request(new URL(markdownAssetPath(markdownRoute), url), request));
      // Preserve a temporary failure so clients can retry the requested format.
      if (asset.ok || asset.status === 304 || asset.status === 429 || asset.status >= 500) {
        return securityHeaders(asset, pathname, { markdownRoute });
      }
      if (explicitMarkdown) return notFound(request, env, url);
    }
    if (routes.has(pathname) || pathname === tripadvisorEmbedPath || staticFiles.has(pathname) || staticPrefixes.some((prefix) => pathname.startsWith(prefix))) {
      return securityHeaders(await env.ASSETS.fetch(request), pathname);
    }
    return notFound(request, env, url);
  }
};
