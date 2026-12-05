import { fetchWithRetry } from "./fetch-with-retry.mjs";

const publishedGtmUrl = "https://www.googletagmanager.com/gtm.js?id=GTM-TQSDB6XT";
const metaPixelId = "2294442874726399";

// Inspect the published container's JSON resource without executing its code.
// The runtime after this object is JavaScript and must never be evaluated here.
export function parseGtmResource(script) {
  const marker = /"resource"\s*:\s*\{/.exec(script);
  if (!marker) throw new Error("Published GTM JSON resource was not found.");
  const start = marker.index + marker[0].lastIndexOf("{");
  let depth = 0;
  let quoted = false;
  let escaped = false;
  for (let index = start; index < script.length; index += 1) {
    const char = script[index];
    if (quoted) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === "{") depth += 1;
    else if (char === "}" && --depth === 0) {
      const resource = JSON.parse(script.slice(start, index + 1));
      if (!Array.isArray(resource.macros) || !Array.isArray(resource.tags)) {
        throw new Error("Published GTM resource has no macro or tag inventory.");
      }
      return resource;
    }
  }
  throw new Error("Published GTM JSON resource is incomplete.");
}

function dependencies(value, resource) {
  const macros = new Map();
  const missing = new Set();
  const literals = new Set();
  function visit(item) {
    if (Array.isArray(item)) {
      if (item[0] === "macro" && item.length === 2 && Number.isInteger(item[1])) {
        const index = item[1];
        if (macros.has(index) || missing.has(index)) return;
        const macro = resource.macros[index];
        if (!macro || typeof macro !== "object") missing.add(index);
        else {
          macros.set(index, macro);
          visit(macro);
        }
      } else item.forEach(visit);
    } else if (item && typeof item === "object") Object.values(item).forEach(visit);
    else literals.add(item);
  }
  visit(value);
  return { macros, missing, literals };
}

export function metaEventIdFailures(resource, pixelId) {
  const tags = resource.tags.filter((tag) => tag.function !== "__paused" &&
    dependencies(tag.vtp_pixelId, resource).literals.has(pixelId));
  if (!tags.length) return ["The published GTM resource has no active tag for the approved Meta Pixel."];
  const failures = [];
  for (const tag of tags) {
    if (!Object.hasOwn(tag, "vtp_eventId")) {
      failures.push("The approved Meta tag has no explicit event ID for matching browser/server events.");
      continue;
    }
    const eventId = dependencies(tag.vtp_eventId, resource);
    if (eventId.missing.size) failures.push("The Meta event ID references an unavailable GTM variable.");
    if ([...eventId.macros.values()].some((macro) => macro.function === "__jsm")) {
      failures.push("The Meta event ID depends on a Custom JavaScript variable blocked by the site's Content Security Policy.");
    }
    const nativeKeys = new Set([...eventId.macros.values()]
      .filter((macro) => macro.function === "__v")
      .map((macro) => macro.vtp_name));
    if (!nativeKeys.has("st_page_event_id") || !nativeKeys.has("gtm.uniqueEventId")) {
      failures.push("The Meta event ID must combine the native page nonce (st_page_event_id) and GTM's unique event ID.");
    }
  }
  return failures;
}
export async function publishedGtmFailures(fetchContainer = fetchWithRetry) {
  const response = await fetchContainer(publishedGtmUrl);
  if (response.status !== 200) {
    await response.body?.cancel();
    return [`Published GTM container returned HTTP ${response.status}.`];
  }
  const script = await response.text();
  const failures = [];
  if ((script.match(/ymcn0kdqo0/g) ?? []).length !== 1) {
    failures.push("Published GTM container must load the Microsoft Clarity project exactly once.");
  }
  if (script.includes("G-BQDKE20XR0") || script.includes("GT-M3SPT65W")) {
    failures.push("Published GTM container would duplicate the first-party GA4 tag.");
  }
  if (script.indexOf(metaPixelId) < 0 || script.indexOf(metaPixelId) !== script.lastIndexOf(metaPixelId) ||
      !script.includes("connect.facebook.net/en_US/fbevents.js")) {
    failures.push("Published GTM container must contain the approved Meta Pixel exactly once.");
  }
  if (!script.includes('"arg1":"^(gtm|gtag)\\\\."')) {
    failures.push("Published GTM must exclude internal gtm/gtag events from Meta custom-event tracking.");
  }
  try {
    failures.push(...metaEventIdFailures(parseGtmResource(script), metaPixelId));
  } catch {
    failures.push("Could not inspect the published GTM resource for CSP-compatible Meta event IDs.");
  }
  return failures;
}
