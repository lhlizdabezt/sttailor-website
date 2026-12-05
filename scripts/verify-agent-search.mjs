import { agentSearchEndpoint } from "../src/agent-discovery.js";

const queries = [
  { language: "English", text: "Vietnamese silk at S.T Tailor", route: "/chon-vai-may-do/lua-viet-nam/" },
  { language: "Vietnamese", text: "Hẹn thử đồ qua tin nhắn tại S.T Tailor và cho biết giờ rảnh", route: "/cham-soc-khach-hang/hen-thu-do-qua-tin-nhan/" }
];
const results = await Promise.all(queries.map(async ({ language, text, route }) => {
  try {
    const url = new URL(agentSearchEndpoint.replace("{query}", encodeURIComponent(text)));
    const response = await fetch(url, {
      headers: { Accept: "text/markdown" }, redirect: "error", signal: AbortSignal.timeout(15000)
    });
    if (!response.ok || !/^text\/markdown(?:;|$)/i.test(response.headers.get("Content-Type") ?? "")) {
      await response.body?.cancel();
      return { language, route, state: `unexpected response (HTTP ${response.status})` };
    }
    const markdown = new TextDecoder("utf-8", { fatal: true }).decode(await response.arrayBuffer());
    const expected = new URL(route, url).href;
    const matches = [...markdown.matchAll(/^##\s+(https:\/\/[^\s]+)(?:\s+\(score:|\s*$)/gm)];
    const found = matches.some(([, source]) => source === expected);
    return { language, route, state: found ? "retrieved canonical source" : "canonical source missing from results", found };
  } catch (error) {
    return { language, route, state: `request or UTF-8 check failed (${error.name})` };
  }
}));

for (const { language, route, state } of results) {
  console.log(`${language} Search for Agents probe for ${route}: ${state}.`);
}
if (results.some(({ found }) => !found)) process.exitCode = 1;
