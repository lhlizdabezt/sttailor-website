import { legacyUploadsPrefix, legacyUploadTarget, renamedMedia } from "../src/legacy-media.js";
import { legacyIndexRedirects, legacyRoutes } from "../src/legacy-routes.js";

// The Worker resolves index.html against the exact published and historical
// path maps. One suffix rule replaces a static redirect for each nested page.
// Normal pages and their direct index.md documents remain static.
export const retiredFilePatterns = ["/*/index.html/", "/*/index.md/", "/*/index.html"];

// The Worker checks exact historical paths under these retired WordPress
// directories. Leave unknown products at 404 and keep live pages static.
// The bilingual site consolidated the old English and category trees.
// A single Worker route per retired tree covers both page and file aliases
// without spending a new static rule for each historical spelling.
export const retiredDirectoryPatterns = [
  "/product-category/*", "/tag-san-pham/*", "/product/*",
  "/en/*", "/category/*", "/danh-muc/*", "/danh-muc-san-pham/*", "/thuong-hieu/*",
  // Former English landing pages and their index files share the exact
  // legacy map. Keep bare names static and unknown descendants at 404.
  "/about/*", "/services/*", "/shop/*", "/payment/*", "/payment-methods/*",
  // The short fabric, fitting and garment care guides use exact static
  // redirects, leaving Worker capacity for additional upload years.
  "/bang-gia/*", "/gallery-page/*", "/pricing/*",
  "/alterations/*", "/our-services/*", "/contact/*", "/tailoring-guide/*"
];
const retiredDirectory = path => retiredDirectoryPatterns.some(pattern => path.startsWith(pattern.slice(0, -1)));

// With 404-page handling, a missing static file can be answered before the
// Worker sees it. Match only the old numeric width suffix, never the current
// fingerprinted URL. The Worker still checks the complete path in its map.
const responsiveSuffix = path => path.match(/^\/media\/_responsive\/\d{4}\/\d{2}\/[\w.-]+-(\d{1,5}\.(?:avif|webp))$/)?.[1];

export function recoveryImageRoutes(aliases) {
  const suffixes = new Set();
  for (const [alias, target] of Object.entries(aliases)) {
    const suffix = responsiveSuffix(alias);
    if (!suffix || target === alias || target.replace(/-[a-f0-9]{12}(?=\.(?:avif|webp)$)/, "") !== alias) {
      throw new Error("Unexpected responsive image alias: " + alias);
    }
    suffixes.add(suffix);
  }
  return [...suffixes].sort().map(suffix => "/media/_responsive/*-" + suffix);
}

export function recoveryRedirects(routes, mediaPaths, responsiveAliases = {}) {
  const activeWidths = new Set(recoveryImageRoutes(responsiveAliases));
  const published = new Set(routes);
  const redirects = new Map();
  const workerPrefixes = new Set();
  // Both families already pass through the Worker's exact renamedMedia lookup.
  // Reserve static rules for original and fingerprinted URLs outside those routes.
  for (const [from, to] of renamedMedia) {
    if (legacyUploadTarget(from)) workerPrefixes.add(from.slice(0, legacyUploadsPrefix.length + 4) + "/*");
    else if (!activeWidths.has("/media/_responsive/*-" + responsiveSuffix(from))) redirects.set(from, to);
  }
  const aliases = [...legacyRoutes, ...legacyIndexRedirects(published)];
  for (const route of published) {
    if (retiredDirectory(route)) throw new Error(`Published page in retired directory: ${route}`);
  }
  function add(from, to) {
    if (published.has(from) || (redirects.has(from) && redirects.get(from) !== to)) {
      throw new Error(`Conflicting legacy alias ${from}`);
    }
    redirects.set(from, to);
  }
  for (const [from, to] of aliases) {
    // "/product/*" covers "/product/" but cannot match bare "/product".
    // Classify the two URL forms independently before using a static rule.
    const bare = from.slice(0, -1);
    if (!retiredDirectory(bare) && !bare.endsWith("/index.html")) add(bare, to);
    if (retiredDirectory(from)) continue;
    if (!retiredFilePatterns.some(pattern => from.endsWith(pattern.slice(2)))) add(from, to);
  }
  for (const route of routes) {
    if (route === "/") add("/index.html", route);
    else add(route.slice(0, -1), route);
  }
  for (const mediaPath of mediaPaths) {
    const from = legacyUploadsPrefix + mediaPath;
    if (!legacyUploadTarget(from) || redirects.has(from)) continue;
    // One Worker route per upload year. The Worker still checks the month,
    // filename, asset status and image type before redirecting. The public
    // /media/ paths remain static, including the original photographs.
    workerPrefixes.add(legacyUploadsPrefix + mediaPath.slice(0, 4) + "/*");
  }
  if (redirects.size > 2000) throw new Error(`Static release needs ${redirects.size} redirects. Limit is 2000.`);
  return { aliases, redirects, uploadRoutes: [...workerPrefixes].sort() };
}
