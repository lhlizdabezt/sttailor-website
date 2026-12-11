export const contentSignal = "search=yes, ai-input=yes";
export const discoveryGuideLink = '</llms.txt>; rel="describedby"; type="text/plain"';
const siteOrigin = "https://sttailor.com";
const searchPath = "/.well-known/search";
const searchUrl = `${siteOrigin}${searchPath}`;
const searchDocumentation = "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/";
const searchTitle = "S.T Tailor bilingual site search";
export const agentApiCatalogPath = "/.well-known/api-catalog";
export const agentSearchDescriptionPath = "/search.openapi.json";
export const agentPageDirectoryPath = "/llms.txt";
const pageDirectoryUrl = `${siteOrigin}${agentPageDirectoryPath}`;
const pageDirectoryOperation = "readBilingualPageDirectory";
const catalogFormat = "application/linkset+json";
export const agentApiCatalogLink = `<${agentApiCatalogPath}>; rel="api-catalog"; type="${catalogFormat}"`;
export const agentSearchEndpoint = `${searchUrl}?q={query}`;
export const agentSearchMetadata = {
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.",
  endpoint: agentSearchEndpoint,
  method: "GET",
  documentation: searchDocumentation
};
export const agentSearchFrontMatter = `agent:
  instructions: "Search the site in English or Vietnamese. Results contain relevant passages and page URLs in Markdown."
  endpoint: "${agentSearchEndpoint}"
  method: "GET"
  fallback: "${pageDirectoryUrl}"
  documentation: "${searchDocumentation}"`;

export function inspectAgentSearchMetadata(html) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1] ?? "";
  const tags = Array.from(head.matchAll(/<meta\b[^>]*>/gi), ([tag]) => ({
    name: tag.match(/\sname\s*=\s*["']agent:([^"']+)["']/i)?.[1],
    value: tag.match(/\scontent\s*=\s*["']([^"']*)["']/i)?.[1]
  }));
  const invalid = [];
  const repeated = [];
  for (const [name, expected] of Object.entries(agentSearchMetadata)) {
    const matches = tags.filter((tag) => tag.name === name);
    if (!matches.length || matches.some(({ value }) => value !== expected)) invalid.push(name);
    if (matches.length > 1) repeated.push(name);
  }
  return { invalid, repeated };
}

const apiCatalog = {
  linkset: [
    {
      anchor: `${siteOrigin}${agentApiCatalogPath}`,
      item: [{ href: searchUrl, title: searchTitle }]
    },
    {
      anchor: searchUrl,
      "service-desc": [{ href: `${siteOrigin}${agentSearchDescriptionPath}`, type: "application/json" }],
      "service-doc": [{ href: searchDocumentation, type: "text/html" }],
      related: [{ href: pageDirectoryUrl, type: "text/plain", title: "Bilingual page directory" }]
    }
  ]
};
const searchTerm = { type: "string", minLength: 1 };
const retryAfterHeader = {
  "Retry-After": { description: "Minimum delay in seconds or the HTTP date when a retry may be attempted.", schema: { type: "string" } }
};
const markdownFallback = `Read the bilingual page directory at ${pageDirectoryUrl} while waiting to retry.`;
const pageDirectoryLink = {
  PageDirectory: {
    operationId: pageDirectoryOperation,
    description: "Read the directory of direct English and Vietnamese Markdown pages."
  }
};
const searchResponses = {
  "200": {
    description: "Search results in Markdown. Matching passages include canonical source URLs and relevance scores.",
    content: { "text/markdown": { schema: { type: "string" } } }
  },
  "429": {
    description: `The hosted search service has rate limited this request. ${markdownFallback}`,
    headers: retryAfterHeader,
    content: { "text/plain": { schema: { type: "string" } } },
    links: pageDirectoryLink
  },
  "503": {
    description: `The hosted index is temporarily unavailable. ${markdownFallback}`,
    headers: retryAfterHeader,
    links: pageDirectoryLink
  },
  default: { description: "Search service error." }
};

const searchDescription = {
  openapi: "3.2.1",
  info: { title: searchTitle, version: "1.2.0" },
  servers: [{ url: siteOrigin }],
  paths: {
    [searchPath]: {
      get: {
        operationId: "searchPublicTailoringPages",
        summary: "Find public tailoring services, garments, commissions, and client care information",
        description: "Search in English or Vietnamese. The response contains relevant passages with links to their source pages.",
        parameters: [{
          name: "q", in: "query", required: true,
          description: "Search words or a question in English or Vietnamese.",
          schema: searchTerm
        }],
        responses: searchResponses
      },
      query: {
        operationId: "queryPublicTailoringPages",
        summary: "Find public tailoring content with a request body",
        requestBody: {
          required: true,
          description: "Search words or a question in English or Vietnamese, encoded as UTF-8 text or a JSON object.",
          content: {
            "text/plain": { schema: searchTerm },
            "application/json": {
              schema: { type: "object", required: ["q"], properties: { q: searchTerm } }
            }
          }
        },
        responses: searchResponses
      }
    },
    [agentPageDirectoryPath]: {
      get: {
        operationId: pageDirectoryOperation,
        summary: "Read the bilingual directory of public pages",
        description: "Browse public services, guides, projects and Gallery categories. Each link resolves to a UTF-8 Markdown page.",
        responses: {
          "200": {
            description: "Bilingual page directory and direct Markdown links.",
            content: { "text/plain": { schema: { type: "string" } } }
          }
        }
      }
    }
  }
};

const apiDocuments = new Map([
  [agentApiCatalogPath, {
    type: `${catalogFormat}; profile="https://www.rfc-editor.org/info/rfc9727"`,
    body: `${JSON.stringify(apiCatalog)}\n`
  }],
  [agentSearchDescriptionPath, {
    type: "application/json",
    body: `${JSON.stringify(searchDescription)}\n`
  }]
]);

export function agentApiResponse(pathname, method) {
  const document = apiDocuments.get(pathname);
  if (!document) return;
  return new Response(method === "HEAD" ? null : document.body, {
    headers: { "Content-Type": document.type, "Cache-Control": "public, max-age=0, must-revalidate" }
  });
}

export function markdownPublicPath(route) {
  return `${route}index.md`;
}

export function markdownAssetPath(route) {
  return `/__markdown${markdownPublicPath(route)}`;
}

export function prefersMarkdown(accept) {
  let markdown;
  let html;
  let text;
  let any = 0;
  for (const entry of (accept || "").split(",")) {
    const [type, ...parameters] = entry.trim().toLowerCase().split(/\s*;\s*/);
    const qualityParameter = parameters.find((parameter) => /^q\s*=/.test(parameter));
    const quality = qualityParameter === undefined ? 1 : Number(qualityParameter.split("=")[1]);
    if (!Number.isFinite(quality) || quality < 0 || quality > 1) continue;
    if (type === "text/markdown") markdown = Math.max(markdown ?? 0, quality);
    if (type === "text/html") html = Math.max(html ?? 0, quality);
    if (type === "text/*") text = Math.max(text ?? 0, quality);
    if (type === "*/*") any = Math.max(any, quality);
  }
  const htmlQuality = html ?? text ?? any;
  const markdownQuality = markdown ?? text ?? any;
  // A more specific range wins for each format, even when it forbids that
  // format. Wildcard-only ties keep HTML as the browser default.
  return markdownQuality > 0 && (markdownQuality > htmlQuality ||
    (markdown !== undefined && markdownQuality === htmlQuality));
}
