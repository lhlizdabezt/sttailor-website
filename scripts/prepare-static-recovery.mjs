import { cp, mkdir, readFile, readdir, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { skillFiles } from "../src/agent-skills.js";
import { fileURLToPath } from "node:url";
import { receivesRecoveryStylesheetHint } from "./recovery-stylesheet-hints.mjs";
import { legacyIndexRedirects, legacyRoutes } from "../src/legacy-routes.js";
import { legacyUploadsPrefix, legacyUploadTarget, renamedMedia } from "../src/legacy-media.js";
import { fittingFilm } from "../src/fitting-film.js";
import { contentSecurityPolicy, strictTransportSecurity, tripadvisorEmbedPath } from "../src/security-policy.js";
import { agentApiResponse, agentApiCatalogPath, agentPageIndexPath, agentPhotoIndexPath, agentSearchDescriptionPath, contentSignal, discoveryGuideLink, agentApiCatalogLink } from "../src/agent-discovery.js";

const [destination, revision] = process.argv.slice(2);
if (!destination) throw new Error("Choose a new output directory for the static recovery build.");
if (!/^[a-f0-9]{40}$/.test(revision ?? "")) throw new Error("Use a full source revision.");
const root = fileURLToPath(new URL("../", import.meta.url));
const source = join(root, "dist");
const recovery = resolve(destination);
const assets = join(recovery, "site");
const manifest = JSON.parse(await readFile(join(source, "build-manifest.json"), "utf8"));
if (manifest.revision !== revision) throw new Error("Build dist with STTAILOR_BUILD_REVISION set to the same Git revision.");
if (!manifest.routes.includes("/") || manifest.routes.some((route) => !/^\/(?:[a-z0-9-]+\/)*$/.test(route))) {
  throw new Error("The verified sitemap route manifest is required.");
}
if (!/^\/scripts\/tripadvisor-[a-f0-9]{12}\.js$/.test(manifest.tripadvisorScriptHref)) {
  throw new Error("The static recovery release needs a fingerprinted Tripadvisor runtime.");
}
await mkdir(recovery);
await cp(source, assets, { recursive: true, force: false, errorOnExist: true });

for (const route of manifest.routes) {
  const markdownRelative = `${route.slice(1)}index.md`;
  await cp(join(assets, "__markdown", markdownRelative), join(assets, markdownRelative));
}
await writeFile(join(assets, "healthz"), JSON.stringify({ ok: true, site: "S.T Tailor", mode: "static-recovery", revision }));

for (const endpoint of [agentApiCatalogPath, agentSearchDescriptionPath]) {
  const path = join(assets, endpoint.slice(1));
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, await agentApiResponse(endpoint, "GET").text(), "utf8");
}

const redirects = new Map(renamedMedia);
const publishedRoutes = new Set(manifest.routes);
// The zone rewrites exact Markdown requests before the Static Assets redirect lookup.
for (const [from, to] of [...legacyRoutes, ...legacyIndexRedirects(publishedRoutes)]) {
  const targetFile = publishedRoutes.has(to) ? null : await stat(join(assets, to.slice(1)), { throwIfNoEntry: false });
  if (!publishedRoutes.has(to) && !targetFile?.isFile()) throw new Error(`Unpublished legacy target ${from} → ${to}`);
  for (const alias of [from.slice(0, -1), from]) {
    if (publishedRoutes.has(from) || (redirects.has(alias) && redirects.get(alias) !== to)) {
      throw new Error(`Conflicting legacy alias ${alias}`);
    }
    redirects.set(alias, to);
  }
}
// Static Assets otherwise uses temporary redirects for permanent canonical URLs.
for (const route of manifest.routes) {
  if (route !== "/") redirects.set(route.slice(0, -1), route);
  redirects.set(`${route}index.html`, route);
}
// Use exact published filenames so missing uploads and private paths still return 404.
const mediaRoot = join(assets, "media");
for (const entry of await readdir(mediaRoot, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const mediaPath = relative(mediaRoot, join(entry.parentPath, entry.name)).split(sep).join("/");
  const from = `${legacyUploadsPrefix}${mediaPath}`;
  const to = legacyUploadTarget(from);
  if (to && !redirects.has(from)) redirects.set(from, to);
}
const redirectRules = [...redirects].map(([from, to]) => `${from} ${to} 301`);
if (redirectRules.length > 2000) throw new Error("The static release exceeds Cloudflare's exact redirect limit.");
await writeFile(join(assets, "_redirects"), `${redirectRules.join("\n")}\n`, "utf8");

const revalidate = "public, max-age=0, must-revalidate";
const immutable = "public, max-age=31536000, immutable";
// Exact rules hint the current stylesheet without sending it on Markdown or media requests.
const landingStyles = manifest.routes.filter(receivesRecoveryStylesheetHint);
const styleHints = landingStyles.map(route => {
  const { href } = manifest.routeStyles[route];
  return `${route}\n  Link: <${href}>; rel=preload; as=style`;
}).join("\n\n");
const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN
  Strict-Transport-Security: ${strictTransportSecurity}
  Content-Security-Policy: ${contentSecurityPolicy("/")}
  Content-Language: en, vi
  Content-Signal: ${contentSignal}
  Link: ${discoveryGuideLink}, ${agentApiCatalogLink}

${styleHints}

${tripadvisorEmbedPath}
  ! Content-Security-Policy
  Content-Security-Policy: ${contentSecurityPolicy(tripadvisorEmbedPath, `https://sttailor.com${manifest.tripadvisorScriptHref}`)}
  X-Robots-Tag: noindex, follow
  Cache-Control: ${revalidate}, no-transform

/404.html
  X-Robots-Tag: noindex, follow
  Cache-Control: no-store

/healthz
  Content-Type: application/json; charset=utf-8
  X-Robots-Tag: noindex
  Cache-Control: no-store

/robots.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: ${revalidate}

/sitemap.xml
  Content-Type: application/xml; charset=utf-8
  Cache-Control: ${revalidate}

/llms.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: ${revalidate}

/auth.md
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: ${revalidate}

${skillFiles.map(([url, mime]) => `${url}
  Content-Type: ${mime}; charset=utf-8
  Cache-Control: ${revalidate}`).join("\n\n")}

/st-tailor.vcf
  Content-Type: text/vcard; charset=utf-8
  Cache-Control: ${revalidate}
  Content-Disposition: attachment; filename="st-tailor.vcf"

/*/index.md
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: ${revalidate}
  Link: <https://sttailor.com/:splat/>; rel=canonical

/index.md
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: ${revalidate}
  Link: <https://sttailor.com/>; rel=canonical

${agentApiCatalogPath}
  Content-Type: application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"
  Cache-Control: ${revalidate}

${agentSearchDescriptionPath}
  Content-Type: application/json
  Cache-Control: ${revalidate}

${agentPageIndexPath}
  Content-Type: application/json; charset=utf-8
  Cache-Control: ${revalidate}

${agentPhotoIndexPath}
  Content-Type: application/json; charset=utf-8
  Cache-Control: ${revalidate}

/build-manifest.json
  X-Robots-Tag: noindex
  Cache-Control: ${revalidate}

/image-manifest.json
  X-Robots-Tag: noindex
  Cache-Control: ${revalidate}

/fonts/*
  Access-Control-Allow-Origin: *
  Cache-Control: ${immutable}

/styles/*
  Cache-Control: ${immutable}

/styles/site.css
  ! Cache-Control
  Cache-Control: ${revalidate}

/scripts/*
  Cache-Control: ${immutable}

/scripts/site.js
  ! Cache-Control
  Cache-Control: ${revalidate}

/scripts/review-preview.js
  ! Cache-Control
  Cache-Control: ${revalidate}

/scripts/tripadvisor.js
  ! Cache-Control
  Cache-Control: ${revalidate}

/media/*
  Cache-Control: public, max-age=604800

/media/_responsive/*
  ! Cache-Control
  Cache-Control: public, max-age=86400

/icons/*
  Cache-Control: public, max-age=604800
`;
if (headers.split("\n").filter((line) => line.startsWith("/")).length > 100) {
  throw new Error("The static release exceeds Cloudflare's 100 response header rules.");
}
await writeFile(join(assets, "_headers"), headers, "utf8");

const config = JSON.parse(await readFile(join(root, "wrangler.jsonc"), "utf8"));
delete config.$schema;
config.main = join(root, config.main);
config.assets.directory = assets;
// The original video stays available from Static Assets during Worker quota exhaustion.
// Direct requests for the error document must retain the same 404 status as missing routes.
config.assets.run_worker_first = [
  "/__markdown", "/__markdown/*", "/not-found", "/not-found.html", "/404", "/404.html", fittingFilm.playback
];
config.assets.not_found_handling = "404-page";
config.assets.html_handling = "auto-trailing-slash";
await writeFile(join(recovery, "wrangler.json"), JSON.stringify(config, null, 2));
console.log(JSON.stringify({ routes: manifest.routes.length, explicitMarkdown: manifest.routes.length, redirects: redirects.size, assets, revision }));
