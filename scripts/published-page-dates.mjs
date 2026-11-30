import { existsSync, readFileSync } from "node:fs";

const signaturePattern = /^[a-f0-9]{64}$/;
const sitemapLocation = /<url>\s*<loc>https:\/\/sttailor\.com([^<]*)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}Z)?)<\/lastmod>/g;

export function publishedPages(manifest, sitemap) {
  const signatures = manifest?.indexNowPageSignatures;
  const routes = manifest?.routes;
  if (!Array.isArray(routes) || !routes.length || !signatures || Object.keys(signatures).length !== routes.length) return null;

  const entries = [...sitemap.matchAll(sitemapLocation)];
  const dates = new Map(entries.map(([, route, date]) => [route, date]));
  if (entries.length !== routes.length || dates.size !== routes.length || new Set(routes).size !== routes.length ||
    routes.some(route => !signaturePattern.test(signatures[route] ?? "") || !Number.isFinite(Date.parse(dates.get(route))))) return null;

  return new Map(routes.map(route => [route, { signature: signatures[route], date: dates.get(route) }]));
}

export function loadPublishedPages(manifestPath, sitemapPath) {
  if (!manifestPath || !sitemapPath || !existsSync(manifestPath) || !existsSync(sitemapPath)) return null;
  try {
    return publishedPages(JSON.parse(readFileSync(manifestPath, "utf8")), readFileSync(sitemapPath, "utf8"));
  } catch {
    return null;
  }
}

export function pageModificationDate(previousPages, route, signature, sourceDate, revisionDate, buildDate) {
  if (!previousPages) return sourceDate;
  const previous = previousPages.get(route);
  if (previous?.signature === signature) return previous.date;
  if (previous && Date.parse(sourceDate) > Date.parse(previous.date)) return sourceDate;

  // The same content on a workflow retry should keep its release timestamp.
  // If the deployment is replaying an older commit, the build date can still be newer.
  return previous && Date.parse(revisionDate) <= Date.parse(previous.date) ? buildDate : revisionDate;
}
