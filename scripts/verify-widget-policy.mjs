import { contentSecurityPolicy, tripadvisorEmbedPath } from "../src/security-policy.js";

// Cloudflare can append the Content Credentials bridge to the response CSP
// even when the sandboxed preview itself gets no bridge tag. Compare the
// complete header in both cases. Never add the bridge to the origin policy.
export function matchesWidgetPolicy(actual, scriptUrl) {
  const expected = contentSecurityPolicy(tripadvisorEmbedPath, scriptUrl);
  const withBridge = expected.replace(/(script-src [^;]+);/, "$1 https://sttailor.com/.webmcp/bridge.js;");
  return actual === expected || actual === withBridge;
}
