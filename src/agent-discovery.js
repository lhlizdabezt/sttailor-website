export const contentSignal = "search=yes, ai-input=yes";
export const discoveryGuideLink = '</llms.txt>; rel="describedby"; type="text/plain"';
export const agentSearchEndpoint = "https://sttailor.com/.well-known/search?q={query}";
export const agentSearchFrontMatter = `agent:
  instructions: "Search the site in English or Vietnamese. Results contain relevant passages and page URLs in Markdown."
  endpoint: "${agentSearchEndpoint}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"`;

export function markdownPublicPath(route) {
  return `${route}index.md`;
}

export function markdownAssetPath(route) {
  return `/__markdown${markdownPublicPath(route)}`;
}

export function prefersMarkdown(accept) {
  let markdown = 0;
  let html;
  let text;
  let any = 0;
  for (const entry of (accept || "").split(",")) {
    const [type, ...parameters] = entry.trim().toLowerCase().split(/\s*;\s*/);
    const qualityParameter = parameters.find((parameter) => /^q\s*=/.test(parameter));
    const quality = qualityParameter === undefined ? 1 : Number(qualityParameter.split("=")[1]);
    if (!Number.isFinite(quality) || quality < 0 || quality > 1) continue;
    if (type === "text/markdown") markdown = Math.max(markdown, quality);
    if (type === "text/html") html = Math.max(html ?? 0, quality);
    if (type === "text/*") text = Math.max(text ?? 0, quality);
    if (type === "*/*") any = Math.max(any, quality);
  }
  return markdown > 0 && markdown >= (html ?? text ?? any);
}
