import { strictTransportSecurity } from "./security-policy.js";

const canonicalHost = "sttailor.com";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = canonicalHost;
    return new Response(null, { status: 301, headers: {
      Location: url.toString(),
      "Cache-Control": "public, max-age=86400",
      "Strict-Transport-Security": strictTransportSecurity,
      "X-Content-Type-Options": "nosniff"
    } });
  }
};
