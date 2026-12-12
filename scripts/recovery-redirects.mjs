import { legacyUploadsPrefix, legacyUploadTarget, renamedMedia } from "../src/legacy-media.js";
import { legacyIndexRedirects, legacyRoutes } from "../src/legacy-routes.js";

// A native photograph has no WordPress page, but old clients can still construct
// an uploads URL. Use the Worker's existing HEAD check for those aliases only.
// Keep the real /media/ files, original imports and canonical pages on Static Assets.
export function recoveryRedirects(routes, mediaPaths) {
  const published = new Set(routes);
  const redirects = new Map(renamedMedia);
  const workerPrefixes = new Set();
  const aliases = [...legacyRoutes, ...legacyIndexRedirects(published)];
  function add(from, to) {
    if (published.has(from) || (redirects.has(from) && redirects.get(from) !== to)) {
      throw new Error(`Conflicting legacy alias ${from}`);
    }
    redirects.set(from, to);
  }
  for (const [from, to] of aliases) {
    add(from.slice(0, -1), to);
    add(from, to);
  }
  for (const route of routes) {
    if (route !== "/") add(route.slice(0, -1), route);
    add(`${route}index.html`, route);
  }
  for (const mediaPath of mediaPaths) {
    const from = legacyUploadsPrefix + mediaPath;
    const to = legacyUploadTarget(from);
    if (!to || redirects.has(from)) continue;
    const month = mediaPath.slice(0, 7);
    if (month >= "2026/12") workerPrefixes.add(legacyUploadsPrefix + month + "/*");
    else add(from, to);
  }
  if (redirects.size > 2000) throw new Error(`Static release needs ${redirects.size} redirects. Limit is 2000.`);
  return { aliases, redirects, uploadRoutes: [...workerPrefixes].sort() };
}
