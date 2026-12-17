import { publicSkills, skillFiles, skillIndexPath, skillMediaType } from "./agent-skills.js";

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
export const agentPageIndexPath = "/search-index.json";
export const agentPhotoIndexPath = "/photo-index.json";
export const ardPath = "/.well-known/ard.json";
export const poppyPath = "/.well-known/poppy.json";

// Readers starting with robots.txt or the sitemap can use these public files
// even while the hosted search service is rate limited.
export const crawlerDirectoryLinks = [
  `<${agentPageIndexPath}>; rel="index"; type="application/json"; title="Bilingual page index"`,
  `<${agentPhotoIndexPath}>; rel="related"; type="application/json"; title="Gallery captions"`,
  `<${ardPath}>; rel="ard"; type="application/json"; title="Agent resource directory"`,
  `<${skillIndexPath}>; rel="related"; type="application/json"; title="Public guides"`,
  '</updates.xml>; rel="related"; type="application/atom+xml"; title="Fitting journal"'
];

// Publish the same entries at ard.json and the earlier ai-catalog.json URL.
const guideTopics = {
  "st-tailor-cloth": {
    displayName: "S.T Tailor fabrics and swatch references",
    representativeQueries: [
      "Where can I see Vitale Barberis Canonico cloth at S.T Tailor?",
      "Làm sao đối chiếu màu vải với mẫu lụa đã chọn?"
    ]
  },
  "st-tailor-visit": {
    displayName: "S.T Tailor showroom and fittings",
    representativeQueries: [
      "How do I find S.T Tailor on Le Thanh Ton?",
      "Tôi có thể đến thử đồ tại S.T Tailor vào giờ nào?"
    ]
  },
  "st-tailor-photos": {
    displayName: "S.T Tailor garment photographs",
    representativeQueries: [
      "Show me photographs of navy jackets made by S.T Tailor.",
      "Tôi có thể xem ảnh chi tiết lớp lót áo ở đâu?"
    ]
  },
  "st-tailor-care": {
    displayName: "S.T Tailor Client Care",
    representativeQueries: [
      "Can a friend collect my suit on my behalf?",
      "Tôi đã về nước và muốn gửi áo về nhà may để sửa thì cần làm gì?"
    ]
  }
};
const resourceCatalog = {
  specVersion: "1.0",
  host: { displayName: "S.T Tailor", documentationUrl: `${siteOrigin}/auth.md` },
  entries: [
    ...publicSkills.map(({ name, url, description }) => ({
      identifier: `urn:air:sttailor.com:guide:${name}`,
      ...guideTopics[name], description, type: skillMediaType, url: siteOrigin + url
    })),
    {
      identifier: "urn:air:sttailor.com:api:public-search",
      displayName: searchTitle,
      description: "Read the OpenAPI description of site search and its independent page and photo indexes.",
      type: "application/json",
      url: siteOrigin + agentSearchDescriptionPath,
      representativeQueries: [
        "Which S.T Tailor pages describe Vietnamese silk?",
        "Tìm danh mục song ngữ về dịch vụ may đo và chỉnh sửa trang phục."
      ]
    }
  ]
};
// Poppy 1.0 section 3.1. The site offers ordinary signed-out browsing only.
const websiteAccess = {
  protocol_version: "1.0",
  organization: { name: "S.T Tailor", domain: new URL(siteOrigin).hostname },
  web: {}
};
export const agentManifests = new Map([
  [ardPath, resourceCatalog],
  ["/.well-known/ai-catalog.json", resourceCatalog],
  [poppyPath, websiteAccess]
]);
export const publicAgentFiles = [
  ...skillFiles,
  ...[...agentManifests.keys()].map(url => [url, "application/json"])
];

const photoIndexUrl = `${siteOrigin}${agentPhotoIndexPath}`;
const photoIndexOperation = "readGalleryPhotographs";
const pageIndexUrl = `${siteOrigin}${agentPageIndexPath}`;
const pageIndexOperation = "readPublicPageIndex";
const pageDirectoryUrl = `${siteOrigin}${agentPageDirectoryPath}`;
const pageDirectoryOperation = "readBilingualPageDirectory";
const catalogFormat = "application/linkset+json";
export const agentApiCatalogLink = `<${agentApiCatalogPath}>; rel="api-catalog"; type="${catalogFormat}"`;
export const agentSearchEndpoint = `${searchUrl}?q={query}`;
export const agentSearchMetadata = {
  // Search for Agents also inserts this field at the edge. Keep fallback guidance
  // in the Markdown front matter, OpenAPI description and response links.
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
  page_index: "${pageIndexUrl}"
  photo_index: "${photoIndexUrl}"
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
      related: [
        { href: pageDirectoryUrl, type: "text/plain", title: "Bilingual page directory" },
        { href: pageIndexUrl, type: "application/json", title: "Bilingual page index" },
        { href: photoIndexUrl, type: "application/json", title: "Bilingual Gallery captions and photograph URLs" }
      ]
    }
  ]
};
const searchTerm = { type: "string", minLength: 1 };
const retryAfterHeader = {
  "Retry-After": { description: "Minimum delay in seconds or the HTTP date when a retry may be attempted.", schema: { type: "string" } }
};
const searchFallback = `Read the bilingual page directory at ${pageDirectoryUrl} or filter the page index at ${pageIndexUrl} while waiting to retry.`;
const fallbackLinks = {
  Photographs: {
    operationId: photoIndexOperation,
    description: "Filter Gallery captions in English or Vietnamese, then open the matching photograph in context."
  },
  PageDirectory: {
    operationId: pageDirectoryOperation,
    description: "Read the directory of direct English and Vietnamese Markdown pages."
  },
  PageIndex: {
    operationId: pageIndexOperation,
    description: "Filter bilingual titles and summaries, then open the Markdown URL of a match."
  }
};
const searchResponses = {
  "200": {
    description: "Search results in Markdown. Matching passages include canonical source URLs and relevance scores.",
    content: { "text/markdown": { schema: { type: "string" } } }
  },
  "429": {
    description: `The hosted search service has rate limited this request. ${searchFallback}`,
    headers: retryAfterHeader,
    content: { "text/plain": { schema: { type: "string" } } },
    links: fallbackLinks
  },
  "503": {
    description: `The hosted index is temporarily unavailable. ${searchFallback}`,
    headers: retryAfterHeader,
    links: fallbackLinks
  },
  default: { description: "Search service error." }
};

const searchDescription = {
  openapi: "3.2.1",
  info: { title: searchTitle, version: "1.5.0" },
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
    },
    [agentPhotoIndexPath]: {
      get: {
        operationId: photoIndexOperation,
        summary: "Look up photographs by their bilingual captions",
        description: "Filter captions locally. Use url for the Gallery position, thumbnailUrl for a small preview, image for the original and showcase for an associated garment or project. Dimensions refer to the original in pixels.",
        responses: {
          "200": {
            description: "All public Gallery photographs, including close-ups, exactly once.",
            content: { "application/json": { schema: {
              type: "object", required: ["revision", "photos"],
              properties: {
                revision: { type: "string" },
                photos: { type: "array", items: {
                  type: "object", required: ["url", "image", "caption", "width", "height", "closeUp"],
                  properties: {
                    url: { type: "string", format: "uri" },
                    image: { type: "string", format: "uri" },
                    thumbnailUrl: { type: "string", format: "uri", description: "Small uncropped WebP preview of this photograph, when available." },
                    showcase: { type: "string", format: "uri", description: "A public garment or project page displaying this photograph." },
                    caption: { $ref: "#/components/schemas/BilingualText" },
                    width: { type: "integer", minimum: 1 },
                    height: { type: "integer", minimum: 1 },
                    closeUp: { type: "boolean" }
                  }
                } }
              }
            } } }
          }
        }
      }
    },
    [agentPageIndexPath]: {
      get: {
        operationId: pageIndexOperation,
        summary: "Read the static bilingual index of public pages",
        description: "Filter canonical URLs, titles and descriptions locally. Each entry links to HTML and bilingual Markdown.",
        responses: {
          "200": {
            description: "A UTF-8 JSON object containing the deployed revision and an array of public page records.",
            content: { "application/json": { schema: {
              type: "object",
              required: ["revision", "pages"],
              properties: {
                revision: { type: "string" },
                pages: { type: "array", items: {
                  type: "object",
                  required: ["url", "markdown", "title", "description", "parent", "modified", "image"],
                  properties: {
                    url: { type: "string", format: "uri" },
                    markdown: { type: "string", format: "uri" },
                    parent: { type: ["string", "null"], format: "uri", description: "Parent in the public breadcrumb trail, or null on the homepage." },
                    modified: { oneOf: [{ type: "string", format: "date" }, { type: "string", format: "date-time" }] },
                    image: {
                      type: "object", required: ["url", "caption"],
                      properties: { url: { type: "string", format: "uri" }, caption: { type: "string" } }
                    },
                    title: { $ref: "#/components/schemas/BilingualText" },
                    description: { $ref: "#/components/schemas/BilingualText" }
                  }
                } }
              }
            } } }
          }
        }
      }
    }
  },
  components: { schemas: { BilingualText: {
    type: "object", required: ["en", "vi"], properties: { en: { type: "string" }, vi: { type: "string" } }
  } } }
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
    headers: {
      "Content-Type": document.type,
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Access-Control-Allow-Origin": "*"
    }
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
