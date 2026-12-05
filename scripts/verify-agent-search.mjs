import { agentSearchEndpoint } from "../src/agent-discovery.js";

const queries = [
  { language: "English", text: "Vietnamese silk at S.T Tailor", route: "/chon-vai-may-do/lua-viet-nam/" },
  { language: "Vietnamese", text: "Hẹn thử đồ qua tin nhắn tại S.T Tailor và cho biết giờ rảnh", route: "/cham-soc-khach-hang/hen-thu-do-qua-tin-nhan/" },
  {
    language: "English",
    text: "S.T Tailor showroom address Tan Dinh",
    route: "/lien-he/",
    contentType: "text/plain; charset=utf-8"
  },
  {
    language: "Vietnamese",
    text: "Lụa tơ tằm dâu Việt Nam tại S.T Tailor",
    route: "/chon-vai-may-do/lua-viet-nam/",
    contentType: "application/json"
  }
];
const results = await Promise.all(queries.map(async ({ language, text, route, contentType }) => {
  const url = new URL(agentSearchEndpoint);
  const headers = { Accept: "text/markdown" };
  const method = contentType ? "QUERY" : "GET";
  const probe = { language, route, method, contentType };
  let body;
  if (contentType) {
    url.search = "";
    headers["Content-Type"] = contentType;
    body = contentType === "application/json" ? JSON.stringify({ q: text }) : text;
  } else {
    url.searchParams.set("q", text);
  }
  try {
    const response = await fetch(url, {
      method, headers, body, redirect: "error", signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) {
      const retryAfter = response.headers.get("Retry-After");
      const retry = retryAfter && /^\d+$/.test(retryAfter) ? ` (retry after ${retryAfter} seconds)` : "";
      await response.body?.cancel();
      return { ...probe, state: `hosted search returned HTTP ${response.status}${retry}` };
    }
    if (!/^text\/markdown(?:;|$)/i.test(response.headers.get("Content-Type") ?? "")) {
      await response.body?.cancel();
      return { ...probe, state: "hosted search response lacks the Markdown media type" };
    }
    const markdown = new TextDecoder("utf-8", { fatal: true }).decode(await response.arrayBuffer());
    const expected = new URL(route, url).href;
    const matches = [...markdown.matchAll(/^##\s+(https:\/\/[^\s]+)(?:\s+\(score:|\s*$)/gm)];
    const found = matches.some(([, source]) => source === expected);
    const state = found ? "retrieved canonical source" : `canonical source missing from ${new Set(matches.map(([, source]) => source)).size} distinct results`;
    return { ...probe, state, found };
  } catch (error) {
    return { ...probe, state: `request or UTF-8 check failed (${error.name})` };
  }
}));

for (const { language, method, contentType, route, state } of results) {
  const transport = contentType ? `${method} (${contentType})` : method;
  console.log(`${language} Search for Agents ${transport} probe for ${route}: ${state}.`);
}
if (results.some(({ found }) => !found)) process.exitCode = 1;
