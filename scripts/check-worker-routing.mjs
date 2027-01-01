import test from "node:test";
import { createHash } from "node:crypto";
import { publicSkills, skillIndexPath } from "../src/agent-skills.js";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { recoveryImageRoutes, recoveryRedirects, retiredDirectoryPatterns, retiredFilePatterns } from "./recovery-redirects.mjs";
import { formatDirectoryLinks, pageMarkdown } from "./page-markdown.mjs";
import worker from "../src/worker.js";
import wwwWorker from "../src/www-redirect.js";
import { contentSecurityPolicy, strictTransportSecurity, tripadvisorEmbedPath } from "../src/security-policy.js";
import { matchesWidgetPolicy } from "./verify-widget-policy.mjs";
import { tailoringPages } from "../src/tailoring-pages.js";
import { showcasePages } from "../src/showcase-pages.js";
import { fittingFilm } from "../src/fitting-film.js";
import { publicPhotoArchives } from "../src/public-photo-archives.js";
import { legacyUploadsPrefix, legacyUploadTarget, renamedMedia } from "../src/legacy-media.js";
import { legacyRoutes } from "../src/legacy-routes.js";
import { agentApiCatalogLink, agentApiCatalogPath, agentPageDirectoryPath, agentPageIndexPath, agentPhotoIndexPath, agentSearchDescriptionPath, agentSearchMetadata, ardPath, contentSignal, crawlerDirectoryLinks, discoveryGuideLink, inspectAgentSearchMetadata, markdownAssetPath, markdownPublicPath, poppyPath, publicAgentFiles } from "../src/agent-discovery.js";

const env = {
  ASSETS: {
    fetch: async (request) => new Response(new URL(request.url).pathname === "/not-found"
      ? "Page not found" : "Published page", { headers: { "Content-Type": "text/html" } })
  }
};

test("Markdown separates card directories without breaking prose, image links or inline pairs", () => {
  const labels = ["Cloth / Vải", "Fittings / Thử đồ", "Care / Bảo quản"];
  const metadata = { canonical: "https://sttailor.com/", title: "S.T Tailor" };
  const cards = labels.map((label, i) => `<a href="/guide-${i}/">${label}</a>`);
  const links = labels.map((label, i) => `[${label}](<https://sttailor.com/guide-${i}/>)`);
  const raw = pageMarkdown(`<nav>${cards.join("")}</nav>`, metadata);
  const formatted = formatDirectoryLinks(raw);
  assert.ok(formatted.endsWith(links.map(link => "- " + link).join("\n") + "\n"));
  assert.equal(formatDirectoryLinks(formatted), formatted);
  for (const line of [
    links.slice(0, 2).join(" "), links.join(" and "), "Read " + links.join(" "),
    "[!" + links[0] + "](<https://sttailor.com/>) " + links.join(" ")
  ]) assert.equal(formatDirectoryLinks(line), line);
});

test("Cloudflare's managed search instructions and the HTML agree", () => {
  const managed = "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.";
  const source = Object.entries(agentSearchMetadata).map(([key, value]) =>
    `<meta name="agent:${key}" content="${value}">`).join("\n");
  const inspect = (instructions) => inspectAgentSearchMetadata(
    `<head><meta name="agent:instructions" content="${instructions}">${source}</head>`);
  assert.deepEqual(inspect(managed), { invalid: [], repeated: ["instructions"] });
  assert.deepEqual(inspect("Conflicting guidance").invalid, ["instructions"]);
});

for (const status of [429, 503]) {
  test(`HTTP ${status} defers hosted search and checks direct Markdown and JSON independently`, async t => {
    const logs = [];
    let probes = 0;
    t.mock.method(console, "log", text => logs.push(text));
    t.mock.method(globalThis, "fetch", async url => {
      const { pathname } = url;
      if (pathname === "/.well-known/search") {
        probes++;
        return new Response(null, { status, headers: { "Retry-After": "3600" } });
      }
      const file = pathname.endsWith("/index.md") ? "/__markdown" + pathname : pathname;
      const body = readFileSync(new URL("../dist" + file, import.meta.url), "utf8");
      // A stale photograph index must not invalidate working direct pages.
      if (status === 503 && pathname === agentPhotoIndexPath) {
        return Response.json({ ...JSON.parse(body), revision: "stale" });
      }
      const type = file.endsWith(".md") ? "text/markdown" : file.endsWith(".json") ? "application/json" : "text/plain";
      return new Response(body, { headers: { "Content-Type": type + "; charset=utf-8" } });
    });
    const original = process.exitCode;
    try {
      await import(`./verify-agent-search.mjs?test=${status}`);
      assert.equal(process.exitCode, 1, "working fallback must not mask hosted service status");
    } finally {
      process.exitCode = original;
    }
    assert.equal(probes, 1);
    const output = logs.join("\n");
    assert.match(output, /0 of 1 completed probes. Deferred: 3/);
    assert.match(output, /Bilingual search fallback verified/);
    assert.match(output, status === 429 ? /Bilingual JSON search verified/ : /page and photograph revisions do not match/);
  });
}

test("the deployed review policy allows only the original header or the exact Cloudflare bridge addition", () => {
  const url = "https://sttailor.com/scripts/tripadvisor-abcdef123456.js";
  const original = contentSecurityPolicy(tripadvisorEmbedPath, url);
  const bridge = "https://sttailor.com/.webmcp/bridge.js";
  const managed = original.replace("; script-src-attr", ` ${bridge}; script-src-attr`);
  assert.ok(!original.includes(bridge));
  assert.ok(matchesWidgetPolicy(original, url));
  assert.ok(matchesWidgetPolicy(managed, url));
  for (const altered of [null, managed.replace(bridge, "'self'"), managed.replace(bridge, bridge + ".other"),
    managed.replace(bridge, bridge + " " + bridge), managed.replace(url, "https://example.org"),
    managed.replace("script-src-attr 'none'", "script-src-attr 'unsafe-inline'")]) {
    assert.equal(matchesWidgetPolicy(altered, url), false);
  }
});

test("anonymous access guide and downloadable showroom contact use public data in both languages", async () => {
  for (const [file, type] of [["auth.md", "text/markdown"], ["st-tailor.vcf", "text/vcard"]]) {
    const body = readFileSync(new URL("../dist/" + file, import.meta.url), "utf8");
    for (const method of ["GET", "HEAD"]) {
      const response = await worker.fetch(new Request("https://sttailor.com/" + file, { method }), env);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("content-type"), type + "; charset=utf-8");
      assert.equal(response.headers.get("cache-control"), "public, max-age=0, must-revalidate");
      if (file.endsWith(".vcf")) assert.equal(response.headers.get("content-disposition"), 'attachment; filename="st-tailor.vcf"');
    }
    assert.equal(body, body.normalize("NFC"));
    if (file.endsWith(".vcf")) {
      const card = body.replaceAll("\r\n ", "");
      assert.ok(body.split("\r\n").every(line => Buffer.byteLength(line) <= 75));
      assert.ok(card.startsWith("BEGIN:VCARD\r\nVERSION:3.0\r\n") && card.endsWith("\r\nEND:VCARD\r\n"));
      for (const field of ["+84909556258", "contact.sttailor@gmail.com", "Lầu 1", "258 Lê Thánh Tôn", "Phường Tân Định", "1st Floor", "09:00–20:00", "https://www.google.com/maps/search/"]) assert.ok(card.includes(field), field);
    } else {
      assert.match(body, /^# Auth\.md for S\.T Tailor\r?$/m);
      for (const item of ["No account", "không cần tài khoản", "search-index.json", "photo-index.json", "Retry-After"]) assert.ok(body.includes(item));
    }
  }
});

test("agent discovery serves only the public guides and matches their exact SHA-256 digests", async () => {
  const origin = "https://sttailor.com";
  const read = path => readFileSync(new URL("../dist" + path, import.meta.url), "utf8");
  const catalog = JSON.parse(read(skillIndexPath));
  assert.equal(catalog.$schema, "https://schemas.agentskills.io/discovery/0.2.0/schema.json");
  assert.ok(read("/llms.txt").includes(origin + skillIndexPath));
  assert.deepEqual(catalog.skills.map(({ digest, ...entry }) => entry), publicSkills);
  const available = new Set(JSON.parse(read("/search-index.json")).pages.map(page => page.url));
  for (const path of [agentPageIndexPath, agentPhotoIndexPath, "/st-tailor.vcf"]) available.add(origin + path);
  for (const { url, name, description, digest } of catalog.skills) {
    const text = read(url);
    assert.equal(text, text.normalize("NFC"));
    assert.ok(text.startsWith(`---\nname: ${name}\ndescription: ${JSON.stringify(description)}\n---\n`));
    assert.equal(digest, "sha256:" + createHash("sha256").update(text).digest("hex"));
    for (const [link] of text.matchAll(/https?:\/\/[^\s)]+/g)) assert.ok(available.has(link), link);
  }
  for (const [path, type] of publicAgentFiles) {
    const body = read(path);
    assert.equal(body, body.normalize("NFC"));
    for (const method of ["GET", "HEAD"]) {
      const response = await worker.fetch(new Request(origin + path, { method }), env);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("content-type"), type + "; charset=utf-8");
      assert.equal(response.headers.get("access-control-allow-origin"), "*");
      assert.equal(response.headers.get("cache-control"), "public, max-age=0, must-revalidate");
    }
    assert.equal((await worker.fetch(new Request(origin + path, { method: "POST" }), env)).status, 405);
  }
  assert.equal((await worker.fetch(new Request(origin + "/.well-known/agent-skills/other/SKILL.md"), env)).status, 404);
});

test("the agent catalog advertises public guides and search, with only signed-out access in Poppy", async () => {
  const origin = "https://sttailor.com";
  const read = path => readFileSync(new URL("../dist" + path, import.meta.url), "utf8");
  const catalog = JSON.parse(read(ardPath));
  assert.equal(read(ardPath), read("/.well-known/ai-catalog.json"));
  assert.equal(catalog.specVersion, "1.0");
  assert.equal(catalog.host.displayName, "S.T Tailor");
  assert.equal(catalog.host.documentationUrl, origin + "/auth.md");
  assert.ok(read("/index.html").includes(`<link rel="ard" href="${ardPath}" type="application/json">`));
  assert.deepEqual(JSON.parse(read(poppyPath)), {
    protocol_version: "1.0", organization: { name: "S.T Tailor", domain: "sttailor.com" }, web: {}
  });
  for (const path of [ardPath, poppyPath]) assert.ok(read("/llms.txt").includes(origin + path));
  const targets = new Map(publicSkills.map(skill => [origin + skill.url, 'text/markdown; profile="urn:air:agent-skills"']));
  targets.set(origin + agentSearchDescriptionPath, "application/json");
  assert.equal(new Set(catalog.entries.map(entry => entry.identifier)).size, targets.size);
  for (const entry of catalog.entries) {
    assert.match(entry.identifier, /^urn:air:sttailor\.com:(guide|api):[a-z-]+$/);
    assert.ok(entry.displayName && entry.description && !("data" in entry));
    assert.equal(entry.type, targets.get(entry.url));
    const served = await worker.fetch(new Request(entry.url, { method: "HEAD" }), env);
    assert.equal(served.status, 200);
    assert.equal(served.headers.get("content-type").replace(/; charset=utf-8$/, ""), entry.type);
    assert.ok(targets.delete(entry.url), entry.url);
    assert.ok(entry.representativeQueries.length >= 2 && entry.representativeQueries.length <= 5);
    assert.ok(entry.representativeQueries.some(query => /[À-ỹ]/u.test(query)));
    assert.ok(entry.representativeQueries.some(query => /^[\x20-\x7e]+$/.test(query)));
  }
  assert.equal(targets.size, 0);
});

test("public discovery advertises a read-only site search API", async () => {
  const origin = "https://sttailor.com";
  const searchUrl = `${origin}/.well-known/search`;
  const catalogUrl = `${origin}${agentApiCatalogPath}`;
  const descriptionUrl = `${origin}${agentSearchDescriptionPath}`;
  const fetchRoute = (url, method = "GET") => worker.fetch(new Request(url, { method }), env);

  const catalog = await fetchRoute(catalogUrl);
  assert.equal(catalog.status, 200);
  assert.equal(catalog.headers.get("Content-Type"), 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"');
  const { linkset } = await catalog.json();
  const searchLinks = linkset.find(({ anchor }) => anchor === searchUrl);
  assert.equal(linkset.find(({ anchor }) => anchor === catalogUrl).item[0].href, searchUrl);
  assert.equal(searchLinks["service-desc"][0].href, descriptionUrl);
  assert.ok(searchLinks.related.some(({ href, type }) => href === `${origin}${agentPageDirectoryPath}` && type === "text/plain"));
  assert.ok(searchLinks.related.some(({ href, type }) => href === `${origin}${agentPageIndexPath}` && type === "application/json"));

  const description = await fetchRoute(descriptionUrl);
  assert.equal(description.status, 200);
  assert.equal(description.headers.get("Content-Type"), "application/json");
  const spec = await description.json();
  assert.equal(spec.openapi, "3.2.1");
  assert.equal(spec.servers[0].url, origin);
  const { get, query } = spec.paths["/.well-known/search"];
  assert.ok(get.parameters.some(({ name, in: location, required }) => name === "q" && location === "query" && required));
  assert.equal(get.responses["200"].content["text/markdown"].schema.type, "string");
  assert.equal(get.responses["429"].headers["Retry-After"].schema.type, "string");
  assert.match(get.responses["429"].description, /https:\/\/sttailor\.com\/llms\.txt/);
  const directory = spec.paths[agentPageDirectoryPath].get;
  const index = spec.paths[agentPageIndexPath].get;
  assert.equal(directory.responses["200"].content["text/plain"].schema.type, "string");
  assert.deepEqual(index.responses["200"].content["application/json"].schema.required, ["revision", "pages"]);
  const photos = spec.paths[agentPhotoIndexPath].get;
  assert.deepEqual(photos.responses["200"].content["application/json"].schema.required, ["revision", "photos"]);
  assert.ok(searchLinks.related.some(({ href }) => href === origin + agentPhotoIndexPath));
  const galleryResponse = await fetchRoute(new URL(agentPhotoIndexPath, origin));
  assert.equal(galleryResponse.status, 200);
  assert.equal(galleryResponse.headers.get("Content-Type"), "application/json; charset=utf-8");
  assert.equal(galleryResponse.headers.get("Cache-Control"), "public, max-age=0, must-revalidate");
  for (const status of ["429", "503"]) {
    assert.equal(get.responses[status].links.Photographs.operationId, photos.operationId);
    assert.equal(get.responses[status].links.PageDirectory.operationId, directory.operationId);
    assert.equal(get.responses[status].links.PageIndex.operationId, index.operationId);
  }
  assert.equal(query.requestBody.required, true);
  const requestFormats = query.requestBody.content;
  assert.deepEqual(requestFormats["text/plain"].schema, { type: "string", minLength: 1 });
  assert.deepEqual(requestFormats["application/json"].schema.required, ["q"]);
  assert.deepEqual(requestFormats["application/json"].schema.properties.q, requestFormats["text/plain"].schema);
  assert.deepEqual(query.responses, get.responses);

  for (const route of [catalogUrl, descriptionUrl]) {
    const head = await fetchRoute(route, "HEAD");
    assert.equal(head.status, 200);
    assert.equal(head.headers.get("access-control-allow-origin"), "*");
    assert.equal(head.body, null);
    assert.equal(head.headers.get("Cache-Control"), "public, max-age=0, must-revalidate");
    assert.equal((await fetchRoute(route, "POST")).status, 405);
  }
  for (const route of ["/", "/llms.txt"]) {
    const response = await fetchRoute(new URL(route, origin));
    assert.ok(response.headers.get("Link").includes(agentApiCatalogLink), route);
  }
  const indexResponse = await fetchRoute(new URL(agentPageIndexPath, origin));
  assert.equal(indexResponse.status, 200);
  assert.equal(indexResponse.headers.get("Content-Type"), "application/json; charset=utf-8");
  assert.equal(indexResponse.headers.get("Cache-Control"), "public, max-age=0, must-revalidate");
  for (const response of [indexResponse, galleryResponse]) {
    assert.equal(response.headers.get("access-control-allow-origin"), "*");
    assert.equal(response.headers.get("access-control-allow-credentials"), null);
  }
});

test("public discovery files and article Markdown expose links and publisher signals without credentials", async () => {
  const readable = [
    "/auth.md", "/llms.txt", "/robots.txt", "/sitemap.xml", "/updates.xml", "/index.md", "/lien-he/index.md",
    agentPageIndexPath, agentPhotoIndexPath, agentApiCatalogPath, agentSearchDescriptionPath,
    ...publicAgentFiles.map(([path]) => path)
  ];
  const excluded = ["/lien-he/", "/st-tailor.vcf", "/healthz", "/build-manifest.json", "/image-manifest.json", "/unknown-page/index.md"];
  for (const path of [...readable, ...excluded]) {
    for (const method of ["GET", "HEAD"]) {
      const headers = { Origin: "https://reader.example" };
      const response = await worker.fetch(new Request("https://sttailor.com" + path, { method, headers }), env);
      const guide = readable.includes(path);
      assert.equal(response.status, path.startsWith("/unknown-page/") ? 404 : 200, path);
      assert.equal(response.headers.get("access-control-allow-origin"), guide ? "*" : null, path);
      assert.equal(response.headers.get("access-control-expose-headers"), guide ? "Link, Content-Signal" : null, path);
      assert.equal(response.headers.get("access-control-allow-credentials"), null, path);
      if (guide) {
        assert.equal(response.headers.get("content-signal"), contentSignal, path);
        for (const link of [discoveryGuideLink, agentApiCatalogLink]) {
          assert.equal((response.headers.get("link") ?? "").split(link).length, 2, `${method} ${path}: ${link}`);
        }
      }
      await response.body?.cancel();
    }
  }
});

test("crawler policy and sitemap link once to the independent directories on GET, HEAD and revalidation", async () => {
  const targets = [agentPageDirectoryPath, agentApiCatalogPath, agentPageIndexPath, agentPhotoIndexPath, ardPath, skillIndexPath, "/updates.xml"];
  for (const method of ["GET", "HEAD"]) {
    for (const status of [200, 304]) {
      // An asset binding may already have the static recovery Link header.
      const assets = { ASSETS: { fetch: async () => new Response(null, {
        status, headers: { Link: `<${ardPath}>; rel="ard"` }
      }) } };
      for (const path of ["/robots.txt", "/sitemap.xml", "/llms.txt", agentPageIndexPath, agentPhotoIndexPath]) {
        const response = await worker.fetch(new Request("https://sttailor.com" + path, { method }), assets);
        const label = `${method} ${path} (${status})`;
        assert.equal(response.status, status, label);
        const links = [...response.headers.get("link").matchAll(/<([^>]+)>/g)].map(([, href]) => href);
        const expected = path === "/robots.txt" || path === "/sitemap.xml" ? targets : [agentPageDirectoryPath, agentApiCatalogPath];
        assert.deepEqual(links.sort(), [...expected].sort(), label);
      }
    }
  }
});

test("failed requests for discovery files do not advertise a public document", async () => {
  const failedAssets = { ASSETS: { fetch: async () => new Response(null, { status: 503 }) } };
  for (const route of ["/sitemap.xml", "/robots.txt", agentPageIndexPath, agentPhotoIndexPath, "/lien-he/index.md"]) {
    const response = await worker.fetch(new Request("https://sttailor.com" + route), failedAssets);
    assert.equal(response.status, 503, route);
    assert.equal(response.headers.get("cache-control"), "no-store", route);
    for (const key of ["link", "content-signal", "access-control-allow-origin", "access-control-expose-headers"]) {
      assert.equal(response.headers.get(key), null, `${route} ${key}`);
    }
  }
});

test("the fitting film supports media seeking on Workers Static Assets", async () => {
  const file = new Uint8Array([0, 1, 2, 3, 4, 5]);
  const filmEnv = {
    ASSETS: {
      fetch: async (request) => {
        assert.equal(new URL(request.url).pathname, fittingFilm.src);
        return new Response(request.method === "HEAD" ? null : file, {
          headers: { "Content-Type": "video/mp4", "Content-Length": String(file.length), ETag: '"film-revision"' }
        });
      }
    }
  };
  const fetchFilm = (headers, method = "GET", path = fittingFilm.src) =>
    worker.fetch(new Request(`https://sttailor.com${path}`, { headers, method }), filmEnv);

  const head = await fetchFilm({}, "HEAD");
  assert.equal(head.status, 200);
  assert.equal(head.headers.get("Accept-Ranges"), "bytes");
  assert.equal(head.headers.get("Content-Length"), "6");
  assert.equal(head.body, null);

  for (const [range, start, end] of [["bytes=0-1", 0, 1], ["bytes=4-", 4, 5], ["bytes=-2", 4, 5], ["bytes=1-99", 1, 5]]) {
    const partial = await fetchFilm({ Range: range, "If-Range": '"film-revision"' });
    assert.equal(partial.status, 206, range);
    assert.equal(partial.headers.get("Content-Type"), "video/mp4", range);
    assert.equal(partial.headers.get("Content-Range"), `bytes ${start}-${end}/6`, range);
    assert.equal(partial.headers.get("Content-Length"), String(end - start + 1), range);
    assert.deepEqual(new Uint8Array(await partial.arrayBuffer()), file.subarray(start, end + 1), range);
  }

  const stale = await fetchFilm({ Range: "bytes=0-1", "If-Range": '"previous-revision"' });
  assert.equal(stale.status, 200);
  assert.deepEqual(new Uint8Array(await stale.arrayBuffer()), file);

  const playback = await fetchFilm({ Range: "bytes=2-3", "If-Range": '"film-revision"' }, "GET", fittingFilm.playback);
  assert.equal(playback.status, 206);
  assert.equal(playback.headers.get("Content-Range"), "bytes 2-3/6");
  assert.deepEqual(new Uint8Array(await playback.arrayBuffer()), file.subarray(2, 4));

  for (const range of ["bytes=6-", "bytes=3-2", "bytes=-0"]) {
    const unsatisfiable = await fetchFilm({ Range: range });
    assert.equal(unsatisfiable.status, 416, range);
    assert.equal(unsatisfiable.headers.get("Content-Range"), "bytes */6", range);
    assert.equal(unsatisfiable.body, null, range);
  }
});

test("retired query endpoints return a non-indexable 404 without redirecting", async () => {
  for (const query of ["attachment_id=3263", "wc-ajax=%25%25endpoint%25%25", "wc-ajax=get_refreshed_fragments"]) {
    const response = await worker.fetch(new Request(`https://sttailor.com/?${query}`), env);
    assert.equal(response.status, 404, query);
    assert.equal(response.headers.get("Location"), null, query);
    assert.match(response.headers.get("X-Robots-Tag"), /noindex/, query);
    assert.equal(await response.text(), "Page not found", query);
  }
});

test("retired sand jacket photos redirect to the matching published views", async () => {
  const origin = "https://sttailor.com";
  for (const prefix of ["/media", "/wp-content/uploads"]) {
    for (const [retired, published] of [["02", "01"], ["06", "05"]]) {
      const path = `${prefix}/2026/11/st-tailor-sand-patch-pocket-jacket-${retired}.webp?preview=full`;
      const response = await worker.fetch(new Request(`${origin}${path}`, { method: "HEAD" }), env);
      assert.equal(response.status, 301, path);
      assert.equal(response.headers.get("Location"), `${origin}/media/2026/11/st-tailor-sand-patch-pocket-jacket-${published}.webp?preview=full`, path);
      assert.ok(existsSync(new URL(`../source/media/2026/11/st-tailor-sand-patch-pocket-jacket-${published}.webp`, import.meta.url)));
    }
  }
});

test("the internal error documents and asset headers are not public routes", async () => {
  const requestedAssets = [];
  const errorEnv = { ASSETS: { fetch: async (request) => {
    requestedAssets.push(new URL(request.url).pathname);
    return new Response(request.method === "HEAD" ? null : "Page not found", { headers: { "Content-Type": "text/html" } });
  } } };
  for (const route of ["/404.html", "/404", "/not-found.html", "/not-found", "/_headers"]) {
    for (const method of ["GET", "HEAD"]) {
      const response = await worker.fetch(new Request(`https://sttailor.com${route}`, { method }), errorEnv);
      assert.equal(response.status, 404, route);
      assert.equal(response.headers.get("Location"), null, route);
      assert.equal(response.headers.get("X-Robots-Tag"), "noindex, follow", route);
      assert.equal(await response.text(), method === "GET" ? "Page not found" : "", route);
    }
  }
  assert.deepEqual([...new Set(requestedAssets)], ["/not-found"]);
});

test("approved photo archives are indexable and unapproved archives return 404", async () => {
  const requestedAssets = [];
  const archiveEnv = { ASSETS: { fetch: async (request) => {
    const { pathname } = new URL(request.url);
    requestedAssets.push(pathname);
    return new Response(null, { headers: { "Content-Type": pathname === "/not-found" ? "text/html" : "image/heic" } });
  } } };
  for (const asset of publicPhotoArchives.keys()) {
    const response = await worker.fetch(new Request(`https://sttailor.com${asset}`, { method: "HEAD" }), archiveEnv);
    assert.equal(response.status, 200, asset);
    assert.doesNotMatch(response.headers.get("X-Robots-Tag") ?? "", /\b(?:noindex|noimageindex|none)\b/i, asset);
  }
  const blocked = [
    "/media/sources/2026/11/unpublished.heic",
    "/media/sources/2026/11/unpublished.pdf",
    "/media/%73ources/2026/11/unpublished.pdf"
  ];
  for (const asset of blocked) {
    const response = await worker.fetch(new Request(`https://sttailor.com${asset}`, { method: "HEAD" }), archiveEnv);
    assert.equal(response.status, 404, asset);
    assert.equal(response.headers.get("X-Robots-Tag"), "noindex, follow", asset);
    assert.equal(response.headers.get("Cache-Control"), "no-store", asset);
  }
  assert.deepEqual(requestedAssets, [...publicPhotoArchives.keys(), ...blocked.map(() => "/not-found")]);
});

test("conditions for a missing URL cannot strip the 404 page body", async () => {
  const errorEnv = { ASSETS: { fetch: async (request) => {
    assert.equal(request.headers.get("If-None-Match"), null);
    assert.equal(request.headers.get("Range"), null);
    return new Response("Page not found", { headers: { ETag: '"fallback-page"' } });
  } } };
  const request = new Request("https://sttailor.com/missing/", {
    headers: { "If-None-Match": '"fallback-page"', Range: "bytes=0-1" }
  });
  const response = await worker.fetch(request, errorEnv);
  assert.equal(response.status, 404);
  assert.equal(response.headers.get("Cache-Control"), "no-store");
  assert.equal(response.headers.get("ETag"), null);
  assert.equal(await response.text(), "Page not found");
});

test("former pricing links reach the wardrobe guide in one hop and preserve the requested format", async () => {
  const query = "?utm_source=guide&ref=navy%20suit";
  for (const root of ["/bang-gia", "/pricing", "/en/bang-gia"]) {
    for (const suffix of ["", "/", "/index.html", "/index.md", "/index.html/", "/index.md/"]) {
      const url = "https://sttailor.com" + root + suffix + query;
      const target = "https://sttailor.com/trang-phuc/" + (suffix.includes(".md") ? "index.md" : "") + query;
      for (const method of ["GET", "HEAD"]) {
        const response = await worker.fetch(new Request(url, { method }), env);
        assert.equal(response.status, 301, url);
        assert.equal(response.headers.get("Location"), target, url);
      }
    }
  }
  for (const path of ["/trang-phuc/", "/trang-phuc/index.md"]) {
    const page = await worker.fetch(new Request("https://sttailor.com" + path + query), env);
    assert.equal(page.status, 200, path);
    assert.equal(page.headers.get("Location"), null);
  }
});

test("campaign parameters remain on published pages and legacy redirects", async () => {
  const page = await worker.fetch(new Request("https://sttailor.com/?utm_source=facebook&utm_medium=social&fbclid=test"), env);
  assert.equal(page.status, 200);
  assert.equal(await page.text(), "Published page");
  const legacy = await worker.fetch(new Request("https://sttailor.com/contact/?utm_source=instagram"), env);
  assert.equal(legacy.status, 301);
  assert.equal(legacy.headers.get("Location"), "https://sttailor.com/lien-he/?utm_source=instagram");
  for (const [alias, destination] of [
    ["/contact/index.html", "/lien-he/"],
    ["/services/index.html/", "/dich-vu/"],
    ["/shop/index.html", "/san-pham/"],
    ["/en/thuong-hieu/s-t-tailor/index.html", "/gioi-thieu/"],
    ["/en/thuong-hieu/s-t-tailor/index.md", "/gioi-thieu/index.md"]
  ]) {
    const index = await worker.fetch(new Request(`https://sttailor.com${alias}?utm_source=legacy`, { method: "HEAD" }), env);
    assert.equal(index.status, 301, alias);
    assert.equal(index.headers.get("Location"), `https://sttailor.com${destination}?utm_source=legacy`, alias);
  }
  const oldSitemap = await worker.fetch(new Request("https://sttailor.com/wp-sitemap.xml"), env);
  assert.equal(oldSitemap.status, 301);
  assert.equal(oldSitemap.headers.get("Location"), "https://sttailor.com/sitemap.xml");
  for (const suffix of ["", "/", "/index.html", "/index.md"]) {
    const oldShirtAlbum = await worker.fetch(new Request(`https://sttailor.com/gallery/so-mi-va-quan-tay${suffix}?utm_source=instagram`), env);
    const destination = suffix === "/index.md" ? "index.md" : "";
    assert.equal(oldShirtAlbum.status, 301);
    assert.equal(oldShirtAlbum.headers.get("Location"), `https://sttailor.com/gallery/so-mi-may-do/${destination}?utm_source=instagram`);
  }
  const icon = await worker.fetch(new Request("https://sttailor.com/favicon.ico", { method: "HEAD" }), env);
  assert.equal(icon.status, 301);
  assert.equal(icon.headers.get("Location"), "https://sttailor.com/icons/sttailor-favicon-48.png");
});

test("nested canonical redirects retain query parameters and unknown child paths return 404", async () => {
  const routes = ["/", ...[...tailoringPages, ...showcasePages].map(({ route }) => route)];
  for (const route of routes) {
    const aliases = route === "/" ? ["/index.html"] : [route.slice(0, -1), `${route}index.html`];
    for (const alias of aliases) {
      const response = await worker.fetch(new Request(`https://sttailor.com${alias}?utm_source=profile`), env);
      assert.equal(response.status, 301, alias);
      assert.equal(response.headers.get("Location"), `https://sttailor.com${route}?utm_source=profile`, alias);
    }
  }
  for (const route of ["/dich-vu/not-a-service/", "/san-pham/not-a-garment/", "/du-an/not-a-project/index.html", "/contact/not-a-page/index.html"]) {
    const missing = await worker.fetch(new Request(new URL(route, "https://sttailor.com")), env);
    assert.equal(missing.status, 404);
    assert.equal(missing.headers.get("Location"), null);
  }
});

test("canonical HTML and public discovery files declare UTF-8 on GET, HEAD and cache revalidation", async () => {
  const copy = "Địa chỉ: Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định";
  const etag = '"bilingual-fixture"';
  const cases = [
    ["/", "text/html", `<p lang="vi">${copy}</p>`],
    ["/llms.txt", "text/plain", copy],
    ["/robots.txt", "text/plain", "User-agent: *\nAllow: /\n"],
    ["/updates.xml", "application/atom+xml", `<feed xmlns="http://www.w3.org/2005/Atom"><title>${copy}</title></feed>`],
    ["/sitemap.xml", "application/xml", '<?xml version="1.0" encoding="UTF-8"?><urlset/>']
  ];
  for (const [route, contentType, body] of cases) {
    const url = `https://sttailor.com${route}`;
    const isBilingual = route === "/" || route === "/llms.txt" || route === "/updates.xml";
    const html = contentType === "text/html";
    const revalidate = "public, max-age=0, must-revalidate";
    const browserCache = html ? "public, max-age=60, must-revalidate" : revalidate;
    const textEnv = { ASSETS: { fetch: async (request) => {
      const validated = request.headers.get("If-None-Match") === etag;
      return new Response(!validated && request.method === "GET" ? body : null, {
        status: validated ? 304 : 200,
        headers: { "Content-Type": contentType, ETag: etag }
      });
    } } };
    for (const method of ["GET", "HEAD"]) {
      const response = await worker.fetch(new Request(url, { method }), textEnv);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("Content-Type"), `${contentType}; charset=utf-8`, `${method} ${route}`);
      assert.equal(response.headers.get("Content-Language"), isBilingual ? "en, vi" : null);
      assert.equal(response.headers.get("Content-Signal"), contentSignal);
      assert.equal(response.headers.get("Cache-Control"), browserCache);
      assert.equal(response.headers.get("Cloudflare-CDN-Cache-Control"), html ? revalidate : null);
      assert.equal(await response.text(), method === "GET" ? body : "");
    }
    const cached = await worker.fetch(new Request(url, { headers: { "If-None-Match": etag } }), textEnv);
    assert.equal(cached.status, 304);
    assert.equal(cached.headers.get("Content-Type"), `${contentType}; charset=utf-8`, route);
    assert.equal(cached.headers.get("Content-Language"), isBilingual ? "en, vi" : null);
    assert.equal(cached.headers.get("Content-Signal"), contentSignal);
    if (!html) {
      assert.equal(cached.headers.get("Access-Control-Allow-Origin"), "*", route);
      assert.equal(cached.headers.get("Access-Control-Expose-Headers"), "Link, Content-Signal", route);
      const directoryLinks = route === "/robots.txt" || route === "/sitemap.xml" ? crawlerDirectoryLinks : [];
      assert.equal(cached.headers.get("Link"), [discoveryGuideLink, agentApiCatalogLink, ...directoryLinks].join(", "), route);
    }
    assert.equal(cached.headers.get("Cache-Control"), browserCache);
    assert.equal(cached.headers.get("Cloudflare-CDN-Cache-Control"), html ? revalidate : null);
    assert.equal(cached.body, null);
  }
});

test("canonical pages negotiate separate, cache-safe HTML and Markdown representations", async () => {
  const route = "/du-an/nina-campos/";
  const url = `https://sttailor.com${route}`;
  const markdownUrl = new URL(markdownPublicPath(route), url);
  const markdownLink = [
    `<${url}>; rel=canonical`,
    '</search-index.json>; rel="index"; type="application/json"',
    '</photo-index.json>; rel="related"; type="application/json"; title="Gallery captions"',
    '</updates.xml>; rel="alternate"; type="application/atom+xml"; title="S.T Tailor"',
    discoveryGuideLink,
    agentApiCatalogLink
  ].join(", ");
  const heading = "Niña Campos · Trang phục sân khấu";
  const textEnv = { ASSETS: { fetch: async (request) => {
    const { pathname } = new URL(request.url);
    assert.ok([route, markdownAssetPath(route), "/not-found"].includes(pathname));
    const isMarkdown = pathname === markdownAssetPath(route);
    const etag = isMarkdown ? '"markdown"' : '"html"';
    const validates = request.headers.get("If-None-Match") === etag;
    const body = isMarkdown ? `# ${heading}` : `<h1>${heading}</h1>`;
    return new Response(validates || request.method === "HEAD" ? null : body, {
      status: validates ? 304 : 200,
      headers: { "Content-Type": isMarkdown ? "application/octet-stream" : "text/html", ETag: etag, Vary: "Accept-Encoding" }
    });
  } } };
  for (const [accept, type] of [
    [null, "text/html"], ["*/*", "text/html"], ["text/*", "text/html"],
    ["text/html, text/markdown;q=0.2", "text/html"],
    ["text/markdown;q=0, */*", "text/html"], ["text/markdown", "text/markdown"],
    ["text/markdown; charset=UTF-8, text/html;q=0.7", "text/markdown"],
    ["text/markdown;q=1.000, */*;q=0.5", "text/markdown"],
    ["text/markdown; q=0, text/html", "text/html"],
    ["TEXT/MARKDOWN; q=0.8, text/html; q=0.5, */*", "text/markdown"],
    ["text/html;q=0, text/*;q=0.8", "text/markdown"],
    ["text/html;q=0, */*;q=0.8", "text/markdown"],
    ["text/html;q=0.8, text/*;q=0.9", "text/markdown"],
    ["text/markdown;q=0.5, text/*;q=0.8", "text/html"]
  ]) {
    const varied = await worker.fetch(new Request(url, { headers: accept ? { Accept: accept } : {} }), textEnv);
    assert.equal(varied.status, 200, accept);
    assert.equal(varied.headers.get("Content-Type"), `${type}; charset=utf-8`, accept);
    assert.equal(varied.headers.get("Vary"), "Accept-Encoding, Accept", accept);
    assert.equal(varied.headers.get("Content-Signal"), contentSignal, accept);
    assert.equal(varied.headers.get("X-Robots-Tag"), "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1", accept);
    const links = varied.headers.get("Link");
    for (const resource of ["/search-index.json", "/photo-index.json", "/updates.xml"]) {
      assert.equal(links.split(`<${resource}>`).length, 2, `Expected one discovery link to ${resource} on ${type}`);
    }
    if (type === "text/markdown") {
      assert.equal(varied.headers.get("Cache-Control"), "public, max-age=0, must-revalidate", accept);
      assert.equal(varied.headers.get("Cloudflare-CDN-Cache-Control"), null, accept);
      assert.equal(links, markdownLink, accept);
    } else {
      assert.ok(links.includes(`<${markdownUrl}>; rel="alternate"; type="text/markdown"`), accept);
      assert.ok(links.includes(discoveryGuideLink), accept);
      assert.match(links, /; rel=preload; as=style/, accept);
      assert.match(links, /<\/fonts\/noto-sans-vi-[\w-]+\.woff2>; rel=preload; as=font; type="font\/woff2"; crossorigin/, accept);
    }
    assert.equal(await varied.text(), type === "text/markdown" ? `# ${heading}` : `<h1>${heading}</h1>`, accept);
  }
  const htmlConditional = await worker.fetch(new Request(url, { headers: { Accept: "text/markdown", "If-None-Match": '"html"' } }), textEnv);
  assert.equal(htmlConditional.status, 200);
  const markdownConditional = await worker.fetch(new Request(url, { headers: { Accept: "text/markdown", "If-None-Match": '"markdown"' } }), textEnv);
  assert.equal(markdownConditional.status, 304);
  assert.equal(markdownConditional.headers.get("access-control-allow-origin"), "*");
  assert.equal(markdownConditional.headers.get("Link"), markdownLink);
  const head = await worker.fetch(new Request(url, { method: "HEAD", headers: { Accept: "text/markdown" } }), textEnv);
  assert.equal(head.headers.get("Content-Type"), "text/markdown; charset=utf-8");
  assert.equal(head.headers.get("Link"), markdownLink);
  assert.equal(head.body, null);

  for (const method of ["GET", "HEAD"]) {
    const direct = await worker.fetch(new Request(markdownUrl, { method, headers: { Accept: "text/html" } }), textEnv);
    assert.equal(direct.status, 200);
    assert.equal(direct.headers.get("Content-Type"), "text/markdown; charset=utf-8");
    assert.equal(direct.headers.get("Content-Language"), "en, vi");
    assert.equal(direct.headers.get("Vary"), "Accept-Encoding");
    assert.equal(direct.headers.get("Content-Signal"), contentSignal);
    assert.equal(direct.headers.get("X-Robots-Tag"), "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    assert.equal(direct.headers.get("Link"), markdownLink);
    assert.equal(direct.headers.get("Cache-Control"), "public, max-age=0, must-revalidate");
    assert.equal(await direct.text(), method === "GET" ? `# ${heading}` : "");
  }
  const directConditional = await worker.fetch(new Request(markdownUrl, { headers: { "If-None-Match": '"markdown"' } }), textEnv);
  assert.equal(directConditional.status, 304);
  assert.equal(directConditional.headers.get("Link"), markdownLink);
  assert.equal(directConditional.body, null);
  const unknownMarkdown = await worker.fetch(new Request(new URL("/no-such-page/index.md", url)), textEnv);
  assert.equal(unknownMarkdown.status, 404);
  assert.equal(unknownMarkdown.headers.get("X-Robots-Tag"), "noindex, follow");
  const directAsset = await worker.fetch(new Request(new URL(markdownAssetPath(route), url)), textEnv);
  assert.equal(directAsset.status, 404);
  assert.equal(directAsset.headers.get("X-Robots-Tag"), "noindex, follow");
});

test("Markdown fallback preserves temporary failures and retry information", async () => {
  const route = "/du-an/nina-campos/";
  const origin = "https://sttailor.com";
  for (const status of [404, 429, 503]) {
    const assetEnv = { ASSETS: { fetch: async (request) => {
      const { pathname } = new URL(request.url);
      if (pathname === markdownAssetPath(route)) {
        return new Response(null, { status, headers: status === 404 ? {} : { "Retry-After": "30" } });
      }
      return new Response(null, { headers: { "Content-Type": "text/html" } });
    } } };
    for (const pathname of [route, markdownPublicPath(route)]) {
      const response = await worker.fetch(new Request(new URL(pathname, origin), {
        method: "HEAD", headers: { Accept: "text/markdown" }
      }), assetEnv);
      const canonical = pathname === route;
      assert.equal(response.headers.get("Vary"), canonical ? "Accept" : null);
      if (status === 404 && canonical) {
        assert.equal(response.status, 200);
        assert.equal(response.headers.get("Content-Type"), "text/html; charset=utf-8");
      } else {
        assert.equal(response.status, status);
        assert.equal(response.headers.get("Cache-Control"), "no-store");
        assert.equal(response.headers.get("Retry-After"), status === 404 ? null : "30");
      }
    }
  }
});

test("only fingerprinted asset paths are immutable and errors cannot enter the browser cache", async () => {
  const revalidate = "public, max-age=0, must-revalidate";
  const immutable = "public, max-age=31536000, immutable";
  const cases = [
    ["/scripts/site.js?v=old", 200, revalidate],
    ["/styles/site.css", 200, revalidate],
    ["/scripts/site-123456789abc.js", 200, immutable],
    ["/scripts/collection-finder-123456789abc.js", 200, immutable],
    ["/scripts/tripadvisor-123456789abc.js", 304, immutable],
    ["/styles/page-123456789abc.css", 200, immutable],
    ["/styles/site-123456789abc.css", 200, immutable],
    ["/fonts/noto-sans-vi-8b0a1d0-e12f32fc44c4.woff2", 200, immutable],
    ["/fonts/noto-sans-vi.woff2", 200, revalidate],
    ["/fonts/missing-ffffffffffff.woff2", 404, "no-store"],
    ["/robots.txt", 200, revalidate],
    ["/sitemap.xml", 304, revalidate],
    ["/media/_responsive/archive-share-123456789abc.jpg", 200, immutable],
    ["/media/_responsive/2026/09/logo-sttailor-160-123456789abc.webp", 200, immutable],
    ["/media/_responsive/2026/09/logo-sttailor-1000x1024-160-123456789abc.webp", 304, immutable],
    ["/media/_responsive/2026/06/background-hero-trang-lien-he-sttailor-portrait-860-123456789abc.avif", 304, immutable],
    ["/media/_responsive/2026/09/st-tailor-gallery-brocade-dinner-jacket-672-q68-123456789abc.webp", 200, immutable],
    ["/media/_responsive/2026/06/background-hero-trang-lien-he-sttailor-portrait-860.avif", 200, "public, max-age=86400"],
    ["/media/_responsive/2026/09/logo-sttailor-160.webp", 304, "public, max-age=86400"],
    ["/media/archive.webp", 200, "public, max-age=604800"],
    ["/media/missing.webp", 404, "no-store"],
    ["/scripts/site-ffffffffffff.js", 404, "no-store"],
    ["/media/_responsive/missing-share-ffffffffffff.jpg", 503, "no-store"]
  ];
  for (const [asset, status, cacheControl] of cases) {
    const assetEnv = { ASSETS: { fetch: async () => new Response(null, { status, headers: { ETag: '"fixture"' } }) } };
    const response = await worker.fetch(new Request(`https://sttailor.com${asset}`, { method: "HEAD" }), assetEnv);
    assert.equal(response.status, status, asset);
    assert.equal(response.headers.get("Cache-Control"), cacheControl, asset);
    assert.equal(response.headers.get("ETag"), '"fixture"', asset);
    assert.equal(response.headers.get("Strict-Transport-Security"), strictTransportSecurity, asset);
  }
});

test("the www redirect applies one-year host-only HSTS", async () => {
  const response = await wwwWorker.fetch(new Request("https://www.sttailor.com/gallery/?utm_source=test"));
  assert.equal(response.status, 301);
  assert.equal(response.headers.get("Location"), "https://sttailor.com/gallery/?utm_source=test");
  assert.equal(response.headers.get("Strict-Transport-Security"), "max-age=31536000");
});

test("operational endpoints stay accessible without appearing in search", async () => {
  const readiness = await worker.fetch(new Request("https://sttailor.com/healthz"), env);
  assert.equal(readiness.status, 200);
  assert.equal(readiness.headers.get("Cache-Control"), "no-store");
  assert.equal(readiness.headers.get("X-Robots-Tag"), "noindex");
  assert.equal((await readiness.json()).ok, true);

  const healthHead = await worker.fetch(new Request("https://sttailor.com/healthz", { method: "HEAD" }), env);
  assert.equal(healthHead.body, null);

  const jsonEnv = { ASSETS: { fetch: async () => new Response(null, {
    status: 304, headers: { "Content-Type": "application/json", ETag: '"manifest-revision"' }
  }) } };
  for (const asset of ["/build-manifest.json", "/image-manifest.json"]) {
    const response = await worker.fetch(new Request(`https://sttailor.com${asset}`, { headers: { "If-None-Match": '"manifest-revision"' } }), jsonEnv);
    assert.equal(response.status, 304, asset);
    assert.equal(response.headers.get("Cache-Control"), "public, max-age=0, must-revalidate", asset);
    assert.equal(response.headers.get("X-Robots-Tag"), "noindex", asset);
  }
});

test("unmatched retired products retain a true 404 instead of a homepage redirect", async () => {
  const response = await worker.fetch(new Request("https://sttailor.com/product/diamond-necklace/"), env);
  assert.equal(response.status, 404);
  assert.equal(response.headers.get("Location"), null);
});

test("former archive image URLs point to the same published originals and responsive sizes", async () => {
  const originals = [
    ["one", "navy-coastal-suit", [360, 480, 672, 768]],
    ["two", "grey-double-breasted-suit", [360, 480]],
    ["three", "grey-patterned-jacket", [360, 480, 672]],
    ["four", "red-patterned-lining", [360, 480, 672, 768]]
  ];
  for (const [old, current, widths] of originals) {
    const legacy = `st-tailor-archive-atelier-${old}`;
    const canonical = `st-tailor-archive-${current}`;
    const redirects = [
      [`/media/2026/09/${legacy}.jpg`, `/media/2026/09/${canonical}.jpg`],
      [`/wp-content/uploads/2026/09/${legacy}.jpg`, `/media/2026/09/${canonical}.jpg`],
      ...widths.map((width) => [`/media/_responsive/2026/09/${legacy}-${width}.webp`, `/media/_responsive/2026/09/${canonical}-${width}.webp`])
    ];
    for (const [from, to] of redirects) {
      assert.ok(existsSync(new URL(`../dist${to}`, import.meta.url)), to);
      const response = await worker.fetch(new Request(`https://sttailor.com${from}?v=old`, { method: "HEAD" }), env);
      assert.equal(response.status, 301, from);
      assert.equal(response.headers.get("Location"), `https://sttailor.com${to}?v=old`);
    }
  }
});

test("retired social preview URLs resolve to the current JPEGs for those photographs", async () => {
  const manifest = JSON.parse(readFileSync(new URL("../dist/image-manifest.json", import.meta.url), "utf8"));
  for (const [asset, oldHash] of [
    ["2026/12/st-tailor-100-percent-silk-collection.webp", "bdbd16df3c09"],
    ["2026/09/st-tailor-magenta-floral-wrap-dress-and-navy-suit.jpg", "048ec52077af"]
  ]) {
    const current = manifest[asset].share.src;
    const oldPath = current.replace(/-[a-f0-9]{12}\.jpg$/, `-${oldHash}.jpg`);
    assert.notEqual(oldPath, current);
    assert.ok(existsSync(new URL(`../dist${current}`, import.meta.url)), current);
    for (const method of ["GET", "HEAD"]) {
      const response = await worker.fetch(new Request(`https://sttailor.com${oldPath}?v=1`, { method }), env);
      assert.equal(response.status, 301, oldPath);
      assert.equal(response.headers.get("Location"), `https://sttailor.com${current}?v=1`, oldPath);
    }
  }
});

test("unversioned WebP and AVIF URLs reuse only their own verified image without an extra upload", async () => {
  const aliases = Object.entries(JSON.parse(readFileSync(new URL("../artifacts/responsive-aliases.json", import.meta.url))));
  assert.ok(aliases.length);
  const images = JSON.parse(readFileSync(new URL("../dist/image-manifest.json", import.meta.url)));
  const urls = new Set(Object.values(images).flatMap(image => [...image.responsive, ...(image.responsive_avif ?? [])].map(item => item.src)));
  for (const [alias, src] of aliases) {
    assert.ok(urls.has(src));
    assert.equal(alias, src.replace(/-[a-f0-9]{12}(?=\.(?:avif|webp)$)/, ""));
    assert.ok(!existsSync(new URL("../dist" + alias, import.meta.url)));
  }
  for (const suffix of ["360.webp", "480.webp", "608.webp", ".avif"]) {
    const [alias, src] = aliases.find(([name]) => name.endsWith(suffix));
    const type = suffix.endsWith("webp") ? "image/webp" : "image/avif";
    for (const method of ["GET", "HEAD"]) {
      const request = new Request("https://sttailor.com" + alias + "?ref=gallery", { method, headers: { Range: "bytes=0-1" } });
      const response = await worker.fetch(request, { ASSETS: { fetch: async asset => {
        assert.equal(asset.url, "https://sttailor.com" + src + "?ref=gallery");
        assert.equal(asset.method, method);
        assert.equal(asset.headers.get("Range"), "bytes=0-1");
        return new Response(method === "HEAD" ? null : "ab", { status: 206, headers: { "Content-Type": type } });
      } } });
      assert.equal(response.headers.get("Content-Type"), type);
      assert.equal(response.status, 206);
      assert.equal(await response.text(), method === "HEAD" ? "" : "ab");
      assert.equal(response.headers.get("Cache-Control"), "public, max-age=86400", alias);
    }
    const cached = await worker.fetch(new Request("https://sttailor.com" + alias), {
      ASSETS: { fetch: async () => new Response(null, {
        headers: { "Cache-Control": "public, max-age=31536000, immutable", "Content-Type": type }
      }) }
    });
    assert.equal(cached.status, 200);
    assert.equal(cached.headers.get("Cache-Control"), "public, max-age=86400", alias);
  }
});

test("the static release fits the file budget with every page, original and public Markdown guide", () => {
  const files = readdirSync(new URL("../dist/", import.meta.url), { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile());
  // Markdown is relocated one for one. Allow room for health and both API
  // descriptors even if one is already present. Include control files here
  // for a conservative bound before the release job starts.
  const upperBound = files.length + 3;
  assert.ok(upperBound <= 20_000, "Static recovery could need " + upperBound + " assets");
});

test("the static release fits the redirect budget without wildcard redirects for missing images", async () => {
  const { routes } = JSON.parse(readFileSync(new URL("../dist/build-manifest.json", import.meta.url)));
  const paths = readdirSync(new URL("../dist/media/", import.meta.url), { recursive: true })
    .map(path => path.replaceAll("\\", "/"));
  const aliases = JSON.parse(readFileSync(new URL("../artifacts/responsive-aliases.json", import.meta.url)));
  const { redirects, uploadRoutes } = recoveryRedirects(routes, paths, aliases);
  const patterns = recoveryImageRoutes(aliases);
  assert.equal(redirects.get("/product"), "/san-pham/");
  assert.equal(redirects.has("/product/"), false);
  assert.equal(redirects.get("/en"), "/");
  for (const name of ["about", "services", "shop", "gallery-page", "bang-gia", "pricing", "payment", "payment-methods", "alterations", "our-services", "contact", "tailoring-guide"]) {
    const root = "/" + name;
    const target = legacyRoutes.get(root + "/");
    assert.ok(target && routes.includes(target));
    assert.equal(redirects.get(root), target);
    for (const suffix of ["/", "/index.html", "/index.md"]) {
      assert.ok(retiredDirectoryPatterns.includes(root + "/*"));
      assert.equal(redirects.has(root + suffix), false);
      const response = await worker.fetch(new Request("https://sttailor.com" + root + suffix + "?ref=guide"), env);
      assert.equal(response.status, 301);
      const file = suffix.endsWith(".md") ? "index.md" : "";
      assert.equal(response.headers.get("Location"), "https://sttailor.com" + target + file + "?ref=guide");
    }
  }
  for (const alias of ["/en/", "/en/lien-he/index.md", "/danh-muc/blog/", "/category/blog/feed/"]) {
    assert.ok(retiredDirectoryPatterns.some(pattern => alias.startsWith(pattern.slice(0, -1))));
    assert.equal(redirects.has(alias), false);
  }
  assert.ok(patterns.length > 0 && patterns.length + uploadRoutes.length + retiredFilePatterns.length + retiredDirectoryPatterns.length + 7 <= 100);
  for (const pattern of retiredDirectoryPatterns) {
    const missing = pattern.slice(0, -1) + "not-a-real-item/";
    assert.throws(() => recoveryRedirects([missing], []), /retired directory/);
    const res = await worker.fetch(new Request("https://sttailor.com" + missing), env);
    assert.equal(res.status, 404, missing);
  }
  for (const [from, to] of recoveryRedirects(routes, paths, aliases).aliases) {
    if (retiredDirectoryPatterns.some(pattern => from.startsWith(pattern.slice(0, -1)))) {
      for (const alias of [from, from.slice(0, -1)]) {
        // Reproduce directory prefix matching at the edge, before worker.fetch.
        if (!retiredDirectoryPatterns.some(pattern => alias.startsWith(pattern.slice(0, -1)))) {
          assert.equal(redirects.get(alias), to, alias);
          continue;
        }
        assert.equal(redirects.has(alias), false);
        for (const method of ["GET", "HEAD"]) {
          const res = await worker.fetch(new Request("https://sttailor.com" + alias + "?ref=old", { method }), env);
          assert.equal(res.status, 301, alias);
          assert.equal(res.headers.get("Location"), "https://sttailor.com" + to + "?ref=old", alias);
        }
      }
      continue;
    }
    if (!/\/index\.(html|md)\/$/.test(from)) continue;
    const bare = from.slice(0, -1);
    if (bare.endsWith("/index.html")) {
      assert.equal(redirects.has(bare), false);
      const alias = await worker.fetch(new Request("https://sttailor.com" + bare + "?via=file"), env);
      assert.equal(alias.status, 301);
      assert.equal(alias.headers.get("Location"), "https://sttailor.com" + to + "?via=file");
    } else assert.equal(redirects.get(bare), to);
    assert.ok(retiredFilePatterns.some(pattern => from.endsWith(pattern.slice(2))));
    assert.equal(redirects.has(from), false);
    const res = await worker.fetch(new Request("https://sttailor.com" + from + "?ref=old"), env);
    assert.equal(res.status, 301, from);
    assert.equal(res.headers.get("Location"), "https://sttailor.com" + to + "?ref=old");
  }
  const matches = path => patterns.some(pattern => {
    const [start, end] = pattern.split("*");
    return path.startsWith(start) && path.endsWith(end);
  });
  for (const [alias, target] of Object.entries(aliases)) {
    assert.ok(matches(alias));
    assert.ok(!matches(target));
  }
  assert.throws(() => recoveryImageRoutes({ "/other/file-360.avif": "/media/photo.avif" }), /Unexpected/);
  assert.throws(() => recoveryImageRoutes({
    "/media/_responsive/2026/12/suit-360.webp": "/media/_responsive/2026/12/suit-360-123456789abc.avif"
  }), /Unexpected/);
  assert.ok(redirects.size <= 2000);
  assert.ok(uploadRoutes.length + 7 <= 100);
  assert.ok(uploadRoutes.includes("/wp-content/uploads/2026/*"));
  assert.ok(uploadRoutes.every(pattern => /^\/wp-content\/uploads\/\d{4}\/\*$/.test(pattern)));
  assert.deepEqual(recoveryRedirects([], [
    "2026/06/shop.webp", "2026/12/suit.jpg", "2027/01/coat.webp", "2028/13/bad.jpg", "2029/04/data.txt"
  ]).uploadRoutes, ["/wp-content/uploads/2026/*", "/wp-content/uploads/2027/*"]);
  assert.ok([...redirects.keys()].every(from => !from.includes("*")));
  assert.ok(retiredFilePatterns.includes("/*/index.html"));
  assert.equal(redirects.get("/index.html"), "/");
  for (const route of routes) {
    if (route === "/") continue;
    assert.equal(redirects.has(route + "index.html"), false);
    assert.equal(redirects.get(route.slice(0, -1)), route);
    const alias = await worker.fetch(new Request("https://sttailor.com" + route + "index.html?via=file", {method: "HEAD"}), env);
    assert.equal(alias.status, 301);
    assert.equal(alias.headers.get("Location"), "https://sttailor.com" + route + "?via=file");
  }
  assert.equal(redirects.has("/wp-content/uploads/2026/06/store-sttailor-1.webp"), false);
  assert.throws(() => recoveryRedirects(Array.from({ length: 2001 }, (_, i) => `/test-${i}/`), []), /2000/);
});

test("every dated photo retains its static or checked Worker alias in recovery", async () => {
  const { routes } = JSON.parse(readFileSync(new URL("../dist/build-manifest.json", import.meta.url)));
  const photos = readdirSync(new URL("../dist/media/", import.meta.url), { recursive: true })
    .map(path => path.replaceAll("\\", "/")).filter(path => legacyUploadTarget(legacyUploadsPrefix + path));
  const responsive = JSON.parse(readFileSync(new URL("../artifacts/responsive-aliases.json", import.meta.url)));
  const { redirects, uploadRoutes } = recoveryRedirects(routes, photos, responsive);
  const available = new Set(photos.map(path => "/media/" + path));
  const photoEnv = { ASSETS: { fetch: async request => {
    assert.equal(request.method, "HEAD");
    assert.ok(available.has(new URL(request.url).pathname), request.url);
    return new Response(null, { headers: { "Content-Type": "image/webp" } });
  } } };
  for (const photo of photos) {
    const alias = legacyUploadsPrefix + photo;
    const target = "/media/" + photo;
    if (uploadRoutes.some(pattern => alias.startsWith(pattern.slice(0, -1)))) {
      const request = new Request(`https://sttailor.com${alias}?source=reference`, { method: "HEAD" });
      const response = await worker.fetch(request, photoEnv);
      assert.equal(response.status, 301, alias);
      assert.equal(response.headers.get("Location"), `https://sttailor.com${target}?source=reference`, alias);
    } else {
      assert.equal(redirects.get(alias), target, alias);
    }
  }
  const workerRoutes = [...uploadRoutes, ...recoveryImageRoutes(responsive)];
  for (const [from, to] of renamedMedia) {
    const routed = workerRoutes.some(pattern => {
      const [start, end] = pattern.split("*");
      return from.startsWith(start) && from.endsWith(end);
    });
    if (!routed) {
      assert.equal(redirects.get(from), to, from);
      continue;
    }
    assert.equal(redirects.has(from), false, from);
    for (const method of ["GET", "HEAD"]) {
      const request = new Request("https://sttailor.com" + from + "?ref=archive", { method });
      const response = await worker.fetch(request, photoEnv);
      assert.equal(response.status, 301, from);
      assert.equal(response.headers.get("Location"), "https://sttailor.com" + to + "?ref=archive", from);
    }
  }
});

test("legacy uploads redirect only to an existing original image", async () => {
  const requestedPaths = [];
  const uploadsEnv = { ASSETS: { fetch: async (request) => {
    const { pathname, search } = new URL(request.url);
    requestedPaths.push([pathname, search, request.method]);
    if (pathname === "/media/2026/06/store-sttailor-1.webp" || pathname === "/media/2026/12/st-tailor-navy-yellow-buttonhole.webp") {
      return new Response(null, { headers: { "Content-Type": "image/webp" } });
    }
    if (pathname === "/media/2026/06/file-with-html.webp") {
      return new Response(null, { headers: { "Content-Type": "text/html" } });
    }
    return new Response(null, { status: pathname === "/not-found" ? 200 : 404 });
  } } };
  const fetchPath = (pathname, method = "GET") =>
    worker.fetch(new Request(`https://sttailor.com${pathname}`, { method }), uploadsEnv);

  for (const method of ["GET", "HEAD"]) {
    const redirect = await fetchPath("/wp-content/uploads/2026/06/store-sttailor-1.webp?source=old", method);
    assert.equal(redirect.status, 301, method);
    assert.equal(redirect.headers.get("Location"), "https://sttailor.com/media/2026/06/store-sttailor-1.webp?source=old");
  }
  const native = await fetchPath("/wp-content/uploads/2026/12/st-tailor-navy-yellow-buttonhole.webp?source=photo", "HEAD");
  assert.equal(native.status, 301);
  assert.equal(native.headers.get("Location"), "https://sttailor.com/media/2026/12/st-tailor-navy-yellow-buttonhole.webp?source=photo");
  for (const pathname of [
    "/wp-content/uploads/2026/12/missing.jpg",
    "/wp-content/uploads/2026/12/private-record.pdf",
    "/wp-content/uploads/2026/06/missing.jpg",
    "/wp-content/uploads/2026/06/file-with-html.webp",
    "/wp-content/uploads/2026/06/private-record.pdf",
    "/wp-content/uploads/sources/2026/11/source.heic"
  ]) {
    const missing = await fetchPath(pathname);
    assert.equal(missing.status, 404, pathname);
    assert.equal(missing.headers.get("Location"), null, pathname);
    assert.equal(missing.headers.get("X-Robots-Tag"), "noindex, follow", pathname);
  }
  assert.deepEqual(requestedPaths.filter(([pathname]) => pathname !== "/not-found"), [
    ["/media/2026/06/store-sttailor-1.webp", "", "HEAD"],
    ["/media/2026/06/store-sttailor-1.webp", "", "HEAD"],
    ["/media/2026/12/st-tailor-navy-yellow-buttonhole.webp", "", "HEAD"],
    ["/media/2026/12/missing.jpg", "", "HEAD"],
    ["/media/2026/06/missing.jpg", "", "HEAD"],
    ["/media/2026/06/file-with-html.webp", "", "HEAD"]
  ]);
});

test("security disclosure is a public text resource while unknown well-known paths remain missing", async () => {
  const disclosureEnv = { ASSETS: { fetch: async () => new Response("Contact: mailto:contact.sttailor@gmail.com\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } }) } };
  for (const method of ["GET", "HEAD"]) {
    const response = await worker.fetch(new Request("https://sttailor.com/.well-known/security.txt", { method }), disclosureEnv);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("Content-Type"), /^text\/plain/);
    assert.equal(response.headers.get("Cache-Control"), "public, max-age=3600");
  }
  const missing = await worker.fetch(new Request("https://sttailor.com/.well-known/private.txt"), env);
  assert.equal(missing.status, 404);
});

test("retired tailoring pages redirect to related content and preserve campaign parameters", async () => {
  const redirects = [
    ["/product-category/blazer/", "/dich-vu/ao-khoac-may-do/"],
    ["/danh-muc-san-pham/jacket/", "/dich-vu/ao-khoac-may-do/"],
    ["/san-pham/double-breasted-blazer-peak-lapels-six-button/", "/san-pham/blazer-xanh-hai-hang-khuy/"],
    ["/thuong-hieu/s-t-tailor/", "/gioi-thieu/"],
    ["/en/thuong-hieu/s-t-tailor/", "/gioi-thieu/"],
    ["/product-category/trouser/trouser-women/", "/dich-vu/quan-tay-may-do/quan-tay-nu/"],
    ["/product/mens-formal-blazer-jacket/", "/dich-vu/ao-khoac-may-do/"],
    ["/san-pham/blazer-mau-be-may-do-cao-cap-thanh-lich-tinh-te-theo-phong-cach-y/", "/san-pham/blazer-mau-be/"],
    ["/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chuc/", "/du-an/trang-phuc-hoi-nghi/chuan-bi-trang-phuc-cho-doan/anh-tap-the-chinh-thuc/"],
    ["/mens-suits-a-timeless-wardrobe-essential-for-the-modern-gentleman/", "/dich-vu/suit-may-do/"],
    ["/office-suits-a-professional-appearance-that-leads-to-success/", "/cam-nang-may-do/xay-dung-tu-do-cong-so/"],
    ["/7-bi-quyet-chon-bo-vest-phu-hop-voi-dang-nguoi-nam-gioi/", "/cam-nang-may-do/kiem-tra-phom-suit/"],
  ];
  for (const [oldPath, newPath] of redirects) {
    const destination = new URL(newPath, "https://sttailor.com");
    destination.search = "?utm_source=google";
    const response = await worker.fetch(new Request(`https://sttailor.com${oldPath}?utm_source=google`), env);
    assert.equal(response.status, 301, oldPath);
    assert.equal(response.headers.get("Location"), destination.href, oldPath);
    assert.ok(existsSync(new URL(`../dist${destination.pathname}index.html`, import.meta.url)), newPath);
  }
});

test("retired site, collection and article feeds lead to the bilingual Atom feed in both serving modes", async () => {
  const article = "10-cach-bao-quan-vest-nam-luon-nhu-moi-bi-quyet-giu-phom-chuan-theo-thoi-gian/";
  const { routes } = JSON.parse(readFileSync(new URL("../dist/build-manifest.json", import.meta.url)));
  // Match the release router. The Worker handles old image widths, so
  // omitting the alias manifest charges those paths to the static budget.
  const responsive = JSON.parse(readFileSync(new URL("../artifacts/responsive-aliases.json", import.meta.url)));
  const { redirects } = recoveryRedirects(routes, [], responsive);
  assert.match(readFileSync(new URL("../dist/updates.xml", import.meta.url), "utf8"), /<feed\b/);
  const prefixes = [
    "/", "/en/", "/" + article, "/en/" + article,
    "/en/the/vest-doanh-nhan/",
    "/en/quy-trinh-may-do-vest-cao-cap-tai-s-t-tailor-dien-ra-nhu-the-nao/",
    "/danh-muc-san-pham/jacket/",
  ];
  for (const prefix of prefixes) {
    for (const path of [prefix + "feed", prefix + "feed/"]) {
      const checkedByWorker = retiredDirectoryPatterns.some(pattern => path.startsWith(pattern.slice(0, -1)));
      if (checkedByWorker) assert.equal(redirects.has(path), false, path);
      else assert.equal(redirects.get(path), "/updates.xml", path);
      for (const method of ["GET", "HEAD"]) {
        const res = await worker.fetch(new Request(`https://sttailor.com${path}?ref=reader`, { method }), env);
        assert.equal(res.status, 301);
        assert.equal(res.headers.get("Location"), "https://sttailor.com/updates.xml?ref=reader");
      }
    }
  }
});

test("former Vietnamese product and editorial links retain HTML, Markdown and campaign parameters", async () => {
  for (const [oldPath, destination] of [
    ["/en/chinh-sach-bao-mat/", "/chinh-sach-bao-mat/"],
    ["/en/phuong-thuc-thanh-toan/", "/phuong-thuc-thanh-toan/"],
    ["/en/dieu-khoan-dieu-kien/", "/dieu-khoan-dieu-kien/"],
    ["/en/the/may-do-vest-cao-cap/", "/dich-vu/suit-may-do/"],
    ["/dich-vu-may-do-cao-cap/", "/dich-vu/"],
    ["/product-category/blazer/blazer-men/", "/dich-vu/ao-khoac-may-do/"],
    ["/shop-listing/", "/san-pham/"],
    ["/danh-muc-san-pham/phu-kien/", "/cam-nang-may-do/phu-kien-cho-suit/"],
    ["/san-pham/ao-khoac-mau-nga/vai-sau-va-khuy-tay/", "/du-an/chi-tiet-khong-gian-nha-may/anh-sang-tren-vai-va-tay-ao/"],
    ["/en/10-cach-bao-quan-vest-nam-luon-nhu-moi-bi-quyet-giu-phom-chuan-theo-thoi-gian/", "/bao-quan-giat-la/"],
    ["/en/vest-may-do-la-gi-vi-sao-doanh-nhan-nen-chon-vest-may-do/", "/dich-vu/suit-may-do/"],
    ["/vest-may-do-la-gi-vi-sao-doanh-nhan-nen-chon-vest-may-do/", "/dich-vu/suit-may-do/"],
    ["/product-category/shirt/page/2/", "/dich-vu/so-mi-may-do/"],
    ["/san-pham/blazer-xanh-duong/", "/san-pham/ao-khoac-xanh-da-troi/"],
    ["/san-pham/blazer-xanh-navy-2/", "/san-pham/blazer-xanh-hai-hang-khuy/"],
    ["/danh-muc/blog/", "/cam-nang-may-do/"],
    ["/tag-san-pham/thoitrangnam/", "/dich-vu/trang-phuc-nam/"],
    ["/danh-muc-san-pham/blazer/", "/dich-vu/ao-khoac-may-do/"],
    ["/danh-muc-san-pham/so-mi/", "/dich-vu/so-mi-may-do/"],
    ["/danh-muc-san-pham/tuxedo/", "/gallery/le-phuc/"],
    ["/san-pham/so-mi-trang/", "/san-pham/so-mi-trang-co-mo-rong/"],
    ["/san-pham/so-mi-lua-to-tam/", "/san-pham/trang-phuc-lua-satin-hoa-tiet/"],
    ["/san-pham/suite-nu/", "/dich-vu/trang-phuc-nu/"],
    ["/san-pham/shawl-lapel-satin/", "/san-pham/tuxedo-den-ve-sam/"],
    ["/san-pham/tuxedo-lua-lanh-my-a/", "/cam-nang-may-do/trang-phuc-black-tie/"],
    ["/trai-nghiem-san-pham-cua-khach-hang/", "/gallery/chan-dung-khach-hang/"],
    ["/quy-trinh-may-do-vest-cao-cap-tai-s-t-tailor-dien-ra-nhu-the-nao/", "/quy-trinh-thu-do/"]
  ]) {
    assert.ok(existsSync(new URL(`../dist${destination}index.html`, import.meta.url)), destination);
    assert.ok(existsSync(new URL(`../dist/__markdown${destination}index.md`, import.meta.url)), destination);
    for (const method of ["GET", "HEAD"]) {
      for (const suffix of ["", "index.html", "index.md"]) {
        const source = `https://sttailor.com${oldPath}${suffix}?utm_source=archive`;
        const target = suffix === "index.md" ? destination + suffix : destination;
        const response = await worker.fetch(new Request(source, { method }), env);
        assert.equal(response.status, 301, source);
        assert.equal(response.headers.get("Location"), `https://sttailor.com${target}?utm_source=archive`, source);
      }
    }
  }
  const emptyTag = await worker.fetch(new Request("https://sttailor.com/tag-san-pham/unknown-tag/"), env);
  assert.equal(emptyTag.status, 404);
  assert.equal(emptyTag.headers.get("Location"), null);
});

test("the Worker serves every public route with its current stylesheet hint", async () => {
  const { routes, routeStyles } = JSON.parse(readFileSync(new URL("../dist/build-manifest.json", import.meta.url), "utf8"));
  assert.ok(routes.length);
  for (const route of routes) {
    const response = await worker.fetch(new Request(new URL(route, "https://sttailor.com")), env);
    assert.equal(response.status, 200, route);
    assert.ok(response.headers.get("Link")?.includes(`<${routeStyles[route].href}>; rel=preload; as=style`), route);
    assert.match(response.headers.get("X-Robots-Tag"), /^index, follow\b/, route);
    const policy = response.headers.get("Content-Security-Policy");
    assert.match(policy, /(?:^|; )script-src 'self' 'sha256-/);
    assert.match(policy, /(?:^|; )script-src-attr 'none'/);
    assert.doesNotMatch(policy, /'unsafe-(?:inline|eval)'/);
    assert.ok(!policy.includes("https://www.tripadvisor.com"), route);
    assert.equal(await response.text(), "Published page", route);
  }
});

test("the review embed has its own script policy and stays out of search results", async () => {
  const embed = await worker.fetch(new Request(`https://sttailor.com${tripadvisorEmbedPath}`), env);
  assert.equal(embed.status, 200);
  assert.equal(embed.headers.get("X-Robots-Tag"), "noindex, follow");
  const policy = embed.headers.get("Content-Security-Policy");
  assert.match(policy, /script-src https:\/\/sttailor\.com\/scripts\/tripadvisor-[a-f0-9]{12}\.js https:\/\/www\.jscache\.com https:\/\/www\.tripadvisor\.com/);
  assert.doesNotMatch(policy, /script-src[^;]*'self'|n31x|googletagmanager|clarity\.ms|facebook\.net/);
});

const retiredArticles = [
  ["/the/vest-nam-dep/", "/dich-vu/suit-may-do/", "?utm_source=archive"],
  ["/en/the/vest-nam-dep/", "/dich-vu/suit-may-do/", "?utm_source=archive&lang=en"],
  ["/10-cach-bao-quan-vest-nam-luon-nhu-moi-bi-quyet-giu-phom-chuan-theo-thoi-gian/", "/bao-quan-giat-la/", "?utm_source=bing"],
  ["/how-to-choose-the-right-mens-suit-for-your-body-type/", "/cam-nang-may-do/kiem-tra-phom-suit/", "?utm_source=google&gclid=example"]
];

for (const [oldPath, destination, campaign] of retiredArticles) {
  test(`retired article ${oldPath} preserves its format and campaign parameters`, async () => {
    for (const method of ["GET", "HEAD"]) {
      for (const [suffix, target] of [["", destination], ["index.html", destination], ["index.md", `${destination}index.md`]]) {
        const url = `https://sttailor.com${oldPath}${suffix}${campaign}`;
        const response = await worker.fetch(new Request(url, { method }), env);
        assert.equal(response.status, 301, `${method} ${suffix}`);
        assert.equal(response.headers.get("Location"), `https://sttailor.com${target}${campaign}`, `${method} ${suffix}`);
      }
    }
  });
}
