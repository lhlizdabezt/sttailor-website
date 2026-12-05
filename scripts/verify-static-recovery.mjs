import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { agentApiCatalogPath, agentSearchDescriptionPath, markdownPublicPath } from "../src/agent-discovery.js";
import { fittingFilm } from "../src/fitting-film.js";
import { contentSecurityPolicy, strictTransportSecurity, tripadvisorEmbedPath } from "../src/security-policy.js";

const canonical = "https://sttailor.com";
const origin = process.env.STTAILOR_RECOVERY_ORIGIN || canonical;
const { revision, routes, routeStyles } = JSON.parse(readFileSync(new URL("../dist/build-manifest.json", import.meta.url), "utf8"));
const expected = process.env.EXPECTED_BUILD_REVISION ?? revision;
const utf8 = new TextDecoder("utf-8", { fatal: true });

async function request(path, expectedStatus = 200) {
  const response = await fetch(new URL(path, origin), { redirect: "manual", signal: AbortSignal.timeout(15_000) });
  assert.equal(response.status, expectedStatus, path);
  return response;
}

async function read(path, type, expectedStatus = 200) {
  const response = await request(path, expectedStatus);
  assert.equal(response.headers.get("content-type")?.split(";")[0], type, path);
  return utf8.decode(await response.arrayBuffer());
}

const health = await request("/healthz");
assert.equal(health.headers.get("cache-control"), "no-store");
assert.equal(health.headers.get("x-robots-tag"), "noindex");
assert.deepEqual(await health.json(), { ok: true, site: "S.T Tailor", mode: "static-recovery", revision: expected });

const sitemap = await read("/sitemap.xml", "application/xml");
assert.deepEqual([...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map(([, url]) => url).sort(),
  routes.map(path => `${canonical}${path}`).sort());
assert.ok((await read("/robots.txt", "text/plain")).includes(`Sitemap: ${canonical}/sitemap.xml`));
assert.match(await read("/llms.txt", "text/plain"), /S\.T Tailor/);
assert.ok(JSON.parse(await read(agentApiCatalogPath, "application/linkset+json")).linkset.length);
assert.ok(JSON.parse(await read(agentSearchDescriptionPath, "application/json")).openapi);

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

async function verifyRoute(route) {
  const response = await request(route);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html(?:;|$)/i, route);
  assert.equal(response.headers.get("content-security-policy"), contentSecurityPolicy(route));
  assert.equal(response.headers.get("strict-transport-security"), strictTransportSecurity);
  assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /\b(?:noindex|noimageindex)\b/i, route);
  if (/^\/(?:[a-z0-9-]+\/)?$/.test(route)) {
    assert.ok(response.headers.get("link")?.includes(`<${routeStyles[route].href}>; rel=preload; as=style`), `Missing stylesheet hint for ${route}`);
  }
  const html = utf8.decode(await response.arrayBuffer());
  assert.ok(html.includes(`name="sttailor-build-revision" content="${expected}"`), route);
  assert.ok(html.includes(`<link rel="canonical" href="${canonical}${route}">`), route);
  const alternate = await request(markdownPublicPath(route));
  assert.equal(alternate.headers.get("content-type"), "text/markdown; charset=utf-8", route);
  // Wrangler rewrites canonical response headers to the preview origin in local mode.
  const canonicalLink = `<${new URL(route, origin)}>; rel=canonical`;
  assert.ok(alternate.headers.get("link")?.includes(canonicalLink), `Missing Markdown canonical link for ${route}`);
  const markdown = utf8.decode(await alternate.arrayBuffer());
  assert.match(markdown, /[à-ỹ]/u, route);
}

let nextRoute = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (nextRoute < routes.length) await verifyRoute(routes[nextRoute++]);
}));

const widget = await request(tripadvisorEmbedPath);
assert.equal(widget.headers.get("content-security-policy"), contentSecurityPolicy(tripadvisorEmbedPath));
assert.equal(widget.headers.get("x-robots-tag"), "noindex, follow");
await widget.body?.cancel();

const legacy = await request("/contact/?source=smoke", 301);
assert.equal(new URL(legacy.headers.get("location"), origin).href, `${origin}/lien-he/?source=smoke`);
await legacy.body?.cancel();
assert.ok((await read("/sttailor-missing-recovery-probe", "text/html", 404)).includes('name="robots" content="noindex, follow"'));

if (origin === canonical) {
  const www = await request("https://www.sttailor.com/gallery/?source=smoke", 301);
  assert.equal(www.headers.get("location"), `${canonical}/gallery/?source=smoke`);
  await www.body?.cancel();
}

console.log(`Static recovery verified for ${routes.length} sitemap URLs at revision ${expected}.`);
