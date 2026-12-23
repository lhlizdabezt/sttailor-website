import buildManifest from "../dist/build-manifest.json" with { type: "json" };
import responsiveAliases from "../artifacts/responsive-aliases.json" with { type: "json" };
import { pagePreloads } from "./critical-assets.js";
import { indexNowKeyFile } from "./indexnow.js";
import { contentSecurityPolicy, strictTransportSecurity, tripadvisorEmbedPath } from "./security-policy.js";
import { fetchFittingFilm, fittingFilm } from "./fitting-film.js";
import { publicPhotoArchives } from "./public-photo-archives.js";
import { agentApiCatalogLink, agentApiCatalogPath, agentApiResponse, agentPageIndexPath, agentPhotoIndexPath, agentSearchDescriptionPath, contentSignal, crawlerDirectoryLinks, discoveryGuideLink, markdownAssetPath, markdownPublicPath, prefersMarkdown, publicAgentFiles } from "./agent-discovery.js";
import { legacyIndexRedirects, legacyRoutes } from "./legacy-routes.js";
import { legacyUploadTarget, renamedMedia } from "./legacy-media.js";

const canonicalHost = "sttailor.com";
// Serve exactly the canonical routes emitted with the sitemap and page assets.
const routes = new Set(buildManifest.routes);
const legacyIndexes = legacyIndexRedirects(routes);
const staticPrefixes = ["/media/", "/icons/", "/styles/", "/scripts/", "/fonts/"];
const discoveryTypes = new Map([
  ...publicAgentFiles,
  ["/robots.txt", "text/plain"],
  ["/sitemap.xml", "application/xml"],
  ["/updates.xml", "application/atom+xml"],
  ["/llms.txt", "text/plain"],
  ["/auth.md", "text/markdown"],
  ["/st-tailor.vcf", "text/vcard"],
  [agentPageIndexPath, "application/json"],
  [agentPhotoIndexPath, "application/json"]
]);
const hourlyFiles = new Set(["/.well-known/security.txt", "/site.webmanifest", `/${indexNowKeyFile}`]);
const buildManifests = new Set(["/build-manifest.json", "/image-manifest.json"]);
const staticFiles = new Set([...discoveryTypes.keys(), ...hourlyFiles, ...buildManifests]);
const immutableAssets = [
  /^\/styles\/(?:page|site|navigation-no-script)-[a-f0-9]{12}\.css$/,
  /^\/scripts\/(?:site|review-preview|tripadvisor|collection-finder)-[a-f0-9]{12}\.js$/,
  /^\/fonts\/[^/]+-(?:[a-f0-9]{7}|[a-f0-9]{12})\.woff2$/,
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

function securityHeaders(response, pathname = "/", { markdownRoute, widgetScriptUrl } = {}) {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("X-Frame-Options", "SAMEORIGIN");
  headers.set("Strict-Transport-Security", strictTransportSecurity);
  const cacheable = response.ok || response.status === 304;
  const discoveryType = discoveryTypes.get(pathname);
  if (discoveryType && cacheable) headers.set("Content-Type", `${discoveryType}; charset=utf-8`);
  if (pathname === "/st-tailor.vcf" && cacheable) {
    headers.set("Content-Disposition", 'attachment; filename="st-tailor.vcf"');
  }
  // Anonymous browser readers can follow the public discovery links and inspect
  // the publisher's signal without gaining access to HTML or operational files.
  const publicDiscovery = (discoveryType && pathname !== "/st-tailor.vcf") ||
    pathname === agentApiCatalogPath || pathname === agentSearchDescriptionPath;
  if (cacheable && (publicDiscovery || (markdownRoute && routes.has(markdownRoute)))) {
    headers.set("Access-Control-Allow-Origin", "*");
    headers.set("Access-Control-Expose-Headers", "Link, Content-Signal");
  }
  if (publicDiscovery && cacheable) {
    if (pathname === "/updates.xml" || pathname === "/llms.txt" || pathname === "/auth.md") {
      headers.set("Content-Language", "en, vi");
    }
    headers.set("Content-Signal", contentSignal);
    headers.set("Link", `${discoveryGuideLink}, ${agentApiCatalogLink}`);
    if (pathname === "/robots.txt" || pathname === "/sitemap.xml") {
      headers.append("Link", crawlerDirectoryLinks.join(", "));
    }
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
      if (stylesheet) headers.set("Link", pagePreloads(stylesheet.href));
      headers.append("Link", `<https://${canonicalHost}${markdownPublicPath(pageRoute)}>; rel="alternate"; type="text/markdown"`);
    }
    headers.append("Link", `<${agentPageIndexPath}>; rel="index"; type="application/json"`);
    headers.append("Link", `<${agentPhotoIndexPath}>; rel="related"; type="application/json"; title="Gallery captions"`);
    headers.append("Link", '</updates.xml>; rel="alternate"; type="application/atom+xml"; title="S.T Tailor"');
    headers.append("Link", discoveryGuideLink);
    headers.append("Link", agentApiCatalogLink);
  }
  // The canonical URL negotiates its format, including when an asset fails.
  if (isCanonicalRoute) {
    const vary = headers.get("Vary")?.toLowerCase().split(/\s*,\s*/) ?? [];
    if (!vary.includes("accept") && !vary.includes("*")) headers.append("Vary", "Accept");
  }
  if (isHtml) {
    headers.set("Content-Security-Policy", contentSecurityPolicy(pathname, widgetScriptUrl));
    if (!isPage) headers.set("X-Robots-Tag", "noindex, follow");
  }
  if (cacheable && buildManifests.has(pathname)) {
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
    } else if (pathname.startsWith("/media/_responsive/")) {
      // The browser requested a stable alias, even when ASSETS read a hashed file.
      // Match the one-day lifetime of aliases served directly by Static Assets.
      headers.set("Cache-Control", "public, max-age=86400");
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
    const renamedPhoto = renamedMedia.get(pathname);
    if (renamedPhoto) return Response.redirect(new URL(`${renamedPhoto}${url.search}`, url), 301);
    // Static Assets already served direct, fingerprinted requests. A historical
    // unversioned URL can reuse the same bytes without a second uploaded file.
    if (Object.hasOwn(responsiveAliases, pathname)) {
      const target = new URL(responsiveAliases[pathname], url);
      target.search = url.search;
      return securityHeaders(await env.ASSETS.fetch(new Request(target, request)), pathname);
    }
    const legacyUpload = legacyUploadTarget(pathname);
    if (legacyUpload) {
      const destination = new URL(legacyUpload, url);
      const original = await env.ASSETS.fetch(new Request(destination, { method: "HEAD" }));
      if (original.status === 200 && original.headers.get("Content-Type")?.startsWith("image/")) {
        destination.search = url.search;
        return Response.redirect(destination, 301);
      }
    }
    const pathWithSlash = pathname === "/" || pathname.endsWith("/") ? pathname : `${pathname}/`;
    const legacyTarget = legacyRoutes.get(pathWithSlash) ?? legacyIndexes.get(pathWithSlash);
    if (legacyTarget) {
      const destination = new URL(legacyTarget, url);
      destination.search = url.search;
      return Response.redirect(destination, 301);
    }
    const canonicalPage = pathname.endsWith("/index.html") ? pathname.slice(0, -"index.html".length) : pathWithSlash;
    if (canonicalPage !== pathname && routes.has(canonicalPage)) {
      return Response.redirect(new URL(`${canonicalPage}${url.search}`, url), 301);
    }
    if (pathname === fittingFilm.src || pathname === fittingFilm.playback) {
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
    if (pathname === tripadvisorEmbedPath) {
      return securityHeaders(await env.ASSETS.fetch(request), pathname, { widgetScriptUrl: new URL(buildManifest.tripadvisorScriptHref, url).href });
    }
    if (routes.has(pathname) || staticFiles.has(pathname) || staticPrefixes.some((prefix) => pathname.startsWith(prefix))) {
      return securityHeaders(await env.ASSETS.fetch(request), pathname);
    }
    return notFound(request, env, url);
  }
};
