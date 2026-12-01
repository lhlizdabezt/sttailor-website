const api = "https://api.cloudflare.com/client/v4";
const origin = "https://sttailor.com";
const token = process.env.CLOUDFLARE_API_TOKEN;

if (!token) throw new Error("CLOUDFLARE_API_TOKEN is required to refresh the search discovery cache.");

async function request(path, options) {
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

const zones = await request("/zones?name=sttailor.com&status=active");
if (!Array.isArray(zones) || zones.length !== 1 || zones[0].name !== "sttailor.com" || !/^[a-f0-9]{32}$/.test(zones[0].id)) {
  throw new Error("Could not resolve the active Cloudflare zone for sttailor.com.");
}

// Release-critical discovery documents have stable public URLs. A URL purge
// leaves the existing cache of fingerprinted images, styles and scripts warm.
const files = ["/sitemap.xml", "/robots.txt", "/llms.txt"].map((path) => `${origin}${path}`);
await request(`/zones/${zones[0].id}/purge_cache`, {
  method: "POST",
  body: JSON.stringify({ files })
});
console.log("Cloudflare accepted the URL cache refresh for the sitemap, robots.txt and llms.txt.");
