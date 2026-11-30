import assert from "node:assert/strict";
import test from "node:test";
import { pageModificationDate, publishedPages } from "./published-page-dates.mjs";

const original = "a".repeat(64);
const changed = "b".repeat(64);
const previousDate = "2026-11-30T17:20:00Z";
const revisionDate = "2026-11-30T18:07:00Z";
const buildDate = "2026-11-30T18:13:00Z";
const manifest = { routes: ["/", "/gallery/"], indexNowPageSignatures: { "/": original, "/gallery/": original } };
const sitemapRow = (route, date) => `<url><loc>https://sttailor.com${route}</loc><lastmod>${date}</lastmod></url>`;
const sitemap = `<urlset>${sitemapRow("/", "2026-11-28")}${sitemapRow("/gallery/", previousDate)}</urlset>`;
const previous = publishedPages(manifest, sitemap);

test("the existing live sitemap and release signatures must cover the same unique routes", () => {
  assert.equal(previous.size, 2);
  assert.deepEqual(previous.get("/gallery/"), { signature: original, date: previousDate });
  assert.equal(publishedPages(manifest, sitemap.replace('/gallery/', '/contact/')), null);
  assert.equal(publishedPages(manifest, sitemap.replace('/gallery/', '/')), null);
  assert.equal(publishedPages(manifest, sitemap.replace(previousDate, "invalid")), null);
  assert.equal(publishedPages({ routes: manifest.routes }, sitemap), null);
});

test("identical content keeps its published date after shared source files change", () => {
  assert.equal(pageModificationDate(previous, "/", original, buildDate, revisionDate, buildDate), "2026-11-28");
  assert.equal(pageModificationDate(previous, "/gallery/", original, buildDate, revisionDate, buildDate), previousDate);
});

test("changed or newly published pages get an appropriate newer date", () => {
  const earlierSource = "2026-11-29T10:00:00Z";
  const updatedSource = "2026-11-30T18:04:00Z";
  assert.equal(pageModificationDate(previous, "/gallery/", changed, earlierSource, revisionDate, buildDate), revisionDate);
  assert.equal(pageModificationDate(previous, "/gallery/", changed, updatedSource, revisionDate, buildDate), updatedSource);
  assert.equal(pageModificationDate(previous, "/gallery/", changed, earlierSource, earlierSource, buildDate), buildDate);
  assert.equal(pageModificationDate(previous, "/new/", changed, earlierSource, revisionDate, buildDate), revisionDate);
  assert.equal(pageModificationDate(null, "/gallery/", changed, earlierSource, revisionDate, buildDate), earlierSource);
});
