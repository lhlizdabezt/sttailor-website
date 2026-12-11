import { setTimeout as delay } from "node:timers/promises";
import { agentPageDirectoryPath, agentSearchEndpoint, markdownPublicPath } from "../src/agent-discovery.js";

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

function retryWindow(headers) {
  const retryAfter = headers.get("Retry-After");
  if (!retryAfter) return null;
  const milliseconds = /^\d+$/.test(retryAfter) ? Number(retryAfter) * 1000 : Date.parse(retryAfter) - Date.now();
  return Number.isFinite(milliseconds) ? Math.max(0, milliseconds) : null;
}

async function checkQuery({ text, route, contentType }) {
  const url = new URL(agentSearchEndpoint);
  const headers = { Accept: "text/markdown" };
  const method = contentType ? "QUERY" : "GET";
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
      const retryAfterMs = retryWindow(response.headers);
      const retry = retryAfterMs === null ? "" : ` (retry after ${Math.ceil(retryAfterMs / 1000)} seconds)`;
      await response.body?.cancel();
      return { status: response.status, retryAfterMs, state: `hosted search returned HTTP ${response.status}${retry}` };
    }
    if (!/^text\/markdown(?:;|$)/i.test(response.headers.get("Content-Type") ?? "")) {
      await response.body?.cancel();
      return { state: "hosted search response lacks the Markdown media type" };
    }
    const markdown = new TextDecoder("utf-8", { fatal: true }).decode(await response.arrayBuffer());
    const expected = new URL(route, url).href;
    const matches = [...markdown.matchAll(/^##\s+(https:\/\/[^\s]+)(?:\s+\(score:|\s*$)/gm)];
    const found = matches.some(([, source]) => source === expected);
    const state = found ? "retrieved canonical source" : `canonical source missing from ${new Set(matches.map(([, source]) => source)).size} distinct results`;
    return { state, found };
  } catch (error) {
    return { state: `request or UTF-8 check failed (${error.name})` };
  }
}

function shouldBackOff({ status }) {
  return status === 429 || status === 503;
}

async function readPublicUtf8(url, mediaType) {
  const response = await fetch(url, {
    headers: { Accept: mediaType }, redirect: "error", signal: AbortSignal.timeout(15000)
  });
  const actualType = response.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase();
  if (response.status !== 200 || actualType !== mediaType) {
    await response.body?.cancel();
    throw new Error(`HTTP ${response.status}, expected ${mediaType}`);
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(await response.arrayBuffer());
}

async function verifyPageDirectory() {
  const directoryUrl = new URL(agentPageDirectoryPath, agentSearchEndpoint);
  try {
    const directory = await readPublicUtf8(directoryUrl, "text/plain");
    if (!directory.startsWith("# S.T Tailor\n") || directory !== directory.normalize("NFC")) {
      throw new Error("invalid bilingual page directory");
    }

    const routes = [...new Set(queries.map(({ route }) => route))];
    const verified = await Promise.allSettled(routes.map(async (route) => {
      const canonical = new URL(route, directoryUrl).href;
      const markdownUrl = new URL(markdownPublicPath(route), directoryUrl);
      if (!directory.includes(`](${markdownUrl.href})`)) throw new Error("missing directory link");
      const markdown = await readPublicUtf8(markdownUrl, "text/markdown");
      if (!markdown.startsWith("---\n") ||
          !markdown.includes(`\ncanonical: ${JSON.stringify(canonical)}\nlanguages: ["en","vi"]\n`)) {
        throw new Error("unexpected canonical URL or language metadata");
      }
    }));
    const unavailable = routes.filter((_, index) => verified[index].status === "rejected");
    if (unavailable.length) throw new Error(`could not verify Markdown for ${unavailable.join(", ")}`);
    console.log(`Bilingual search fallback verified at ${directoryUrl.href} with ${routes.length} direct Markdown pages.`);
  } catch (error) {
    console.log(`Bilingual search fallback failed at ${directoryUrl.href}: ${error.message}.`);
  }
}

const maxRetryAfterMs = 15000;
let retriedBackoff = false;
let completed = 0;
let found = 0;
let hostedUnavailable = false;
for (const query of queries) {
  const { language, contentType, route } = query;
  const transport = contentType ? `QUERY (${contentType})` : "GET";
  const label = `${language} Search for Agents ${transport} probe for ${route}`;
  let result = await checkQuery(query);
  if (shouldBackOff(result) && !retriedBackoff && result.retryAfterMs !== null && result.retryAfterMs <= maxRetryAfterMs) {
    console.log(`${label}: ${result.state}. Retrying this probe once.`);
    retriedBackoff = true;
    await delay(result.retryAfterMs);
    result = await checkQuery(query);
  }
  console.log(`${label}: ${result.state}.`);
  completed += 1;
  if (result.found) found += 1;
  if (shouldBackOff(result)) {
    hostedUnavailable = true;
    if (completed < queries.length) {
      console.log(`Deferred ${queries.length - completed} further probes while the hosted search service is unavailable.`);
    }
    break;
  }
}
if (hostedUnavailable) await verifyPageDirectory();
console.log(`Search for Agents retrieved ${found} of ${queries.length} expected canonical pages.`);
if (found !== queries.length) process.exitCode = 1;
