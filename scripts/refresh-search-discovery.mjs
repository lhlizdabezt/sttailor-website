import { readFile } from "node:fs/promises";
import { agentApiCatalogPath, agentApiResponse, agentPageIndexPath, agentPhotoIndexPath, agentSearchDescriptionPath, publicAgentFiles } from "../src/agent-discovery.js";
import { fetchWithRetry } from "./fetch-with-retry.mjs";

const api = "https://api.cloudflare.com/client/v4";
const origin = "https://sttailor.com";
const discoveryPaths = ["/sitemap.xml", "/robots.txt", "/llms.txt", "/auth.md", "/updates.xml",
  agentPageIndexPath, agentPhotoIndexPath, agentApiCatalogPath, agentSearchDescriptionPath, ...publicAgentFiles.map(([url]) => url)];

async function compareFile(path) {
  // Static recovery materializes the same two API documents directly from the Worker.
  const document = agentApiResponse(path, "GET");
  const expected = document ? Buffer.from(await document.arrayBuffer()) : await readFile(new URL(`../dist${path}`, import.meta.url));
  try {
    const response = await fetchWithRetry(`${origin}${path}`, { redirect: "manual" }, 2);
    if (response.status !== 200) {
      await response.body?.cancel();
      return { path, state: "unreachable" };
    }
    const live = Buffer.from(await response.arrayBuffer());
    return { path, state: live.equals(expected) ? "current" : "stale" };
  } catch {
    return { path, state: "unreachable" };
  }
}

const statuses = [];
for (let start = 0; start < discoveryPaths.length; start += 5) {
  statuses.push(...await Promise.all(discoveryPaths.slice(start, start + 5).map(compareFile)));
}

const unreachable = statuses.filter(({ state }) => state === "unreachable");
if (unreachable.length) {
  throw new Error(`Could not read ${unreachable.map(({ path }) => path).join(", ")} before production verification.`);
}

const files = statuses.filter(({ state }) => state === "stale").map(({ path }) => `${origin}${path}`);
if (files.length) {
  await purgeFiles(files);
  console.log(`Cloudflare accepted the discovery cache refresh for ${files.map((url) => new URL(url).pathname).join(", ")}.`);
} else {
  console.log("The live crawler and search discovery files already match the release.");
}

async function purgeFiles(files) {
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!token) throw new Error("CLOUDFLARE_API_TOKEN is required to refresh stale search discovery files.");

  const zones = await request("/zones?name=sttailor.com&status=active", token);
  if (!Array.isArray(zones) || zones.length !== 1 || zones[0].name !== "sttailor.com" || !/^[a-f0-9]{32}$/.test(zones[0].id)) {
    throw new Error("Could not resolve the active Cloudflare zone for sttailor.com.");
  }

  // Purge only stale URLs so fingerprinted images, scripts and styles stay warm.
  await request(`/zones/${zones[0].id}/purge_cache`, token, {
    method: "POST",
    body: JSON.stringify({ files })
  });
}

async function request(path, token, options) {
  const response = await fetch(`${api}${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(15000)
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok || payload?.success !== true) {
    const codes = (payload?.errors ?? []).map(({ code }) => code).filter(Number.isSafeInteger);
    throw new Error(`Cloudflare discovery refresh returned HTTP ${response.status}${codes.length ? ` (codes ${codes.join(", ")})` : ""}.`);
  }
  return payload.result;
}
