# Cloudflare production settings

## Release capacity and compatibility

The build stores fingerprinted images, originals, WebP fallbacks and social previews as static files. For photographs from November 2026 onward, the Worker can serve an unversioned AVIF address from its matching fingerprinted file. The build compares both files before omitting the duplicate. Keep the generated lookup under `artifacts/` available to Wrangler. All public page references use the static files.

The Worker checks individual legacy upload paths from September 2026 onward against the original image before redirecting them. Check a valid image and a missing one together. Confirm the counts of static files, exact redirects and header rules before deployment. On landing pages, check that HTML advertises the stylesheet and anonymous Vietnamese font preload once each. Neither hint belongs on Markdown.

On 13 December 2026 the zone began exposing the existing `Link` and `Retry-After` headers to anonymous cross-origin GET and HEAD requests at `/.well-known/search` when the service returns a plain-text, non-cacheable 429 or 503. The response rule excludes requests with cookies or authorization. Check with a credential-free browser request, retain the provider status and respect its retry interval. The 429 case was observed in production.

The table records the production settings verified during the 28 November 2026 audit in Ho Chi Minh City.

For a current read-only API check, run **Audit Cloudflare production (read-only)** from GitHub Actions, or `gh workflow run audit-cloudflare.yml --ref main`. It uses the existing encrypted production token, runs the audit's GET-only and secret-redaction test, and reports each endpoint's status in the run summary and sanitized job log. A denied or unreachable endpoint is marked unverified and causes the audit to fail. The production deployment runs separately.

| Setting | Value | Purpose | Risk / verification |
| --- | --- | --- | --- |
| Always Use HTTPS | On | Permanently upgrades HTTP | Verify `http://sttailor.com` returns HTTPS 301 |
| Minimum TLS | 1.2 | Rejects obsolete TLS | Test a modern browser and `https://sttailor.com` |
| TLS 1.3 | On | Faster secure handshakes | Cloudflare setting reports `zrt` |
| HTTP/3 | On | QUIC support | Check browser protocol/network tools |
| 0-RTT | On | Faster resumed visits | Safe for this read-only site |
| Early Hints | On | Starts critical asset fetches earlier | Check page delivery after a deploy |
| Brotli | On | Compresses text assets | Inspect response headers in browser tools |
| Browser Cache TTL | Respect existing headers | Lets Worker distinguish HTML and assets | Confirm `Cache-Control` with a header request |
| Rocket Loader | Off | Avoids JavaScript ordering changes | Keep off unless benchmarked |
| Cache level | No query string (`basic`) | Stable asset URLs use their file path as the cache key | The Worker sends the cache lifetime for each response |

Browsers can reuse canonical HTML for 60 seconds. Cloudflare's separate cache policy requires immediate revalidation, as do browser requests for negotiated Markdown, SEO discovery files, and stable CSS and JavaScript aliases. CSS, JavaScript, fonts and social previews with versioned filenames can be cached as immutable for one year. Stable media and icon URLs can be cached for seven days. HTML and static-asset errors use `no-store` so browsers retry missing paths on later requests.

Two response-header rules on the production zone also apply in static recovery mode. Successful `200`, `206` and `304` responses under `/media/_responsive/` receive one year of immutable browser caching when their WebP, AVIF or JPEG preview filename contains a 12-digit hexadecimal fingerprint. Stable derivative aliases expire after one day. The error-response rule sets `Cache-Control: no-store` on apex `404` responses and on other responses with status `400` or higher under `/media/_responsive/`. The canonical recovery check tests both successful image responses and missing media, styles, scripts, fonts and icons. The static `_headers` file supplies the one-day responsive asset policy outside the production zone.

## Hosted search availability

The response header rule `sttailor_search_unavailable_directory_links` was enabled on 12 December 2026 and extended on 13 December for the exact apex path `/.well-known/search`. It appends discovery links on HTTP 429 and 503. Verify the links to both JSON indexes, the public guides including Client Care, `/llms.txt`, `/.well-known/api-catalog`, the Atom feed at `/updates.xml` and the public access notes at `/auth.md`. Preserve the original status, cache policy and Retry-After guidance. Check the hosted query and ingestion state separately from the public files.

## Markdown negotiation in static recovery

Keep the `sttailor_public_markdown_directory_links` response rule scoped to public Markdown with `http.response.code in {200 304}`. Both fresh and revalidated responses need the page index, photograph index and Atom feed alongside the canonical URL, agent guide and API catalogue. Preserve the existing duplicate guards when changing the rule. The production checks exercise direct and negotiated Markdown with GET, HEAD and an ETag validator when available. Local previews omit zone transforms.

The production zone rewrites `GET` and `HEAD` requests for slash-terminated pages to their deployed `index.md` files when the first Accept header starts with `text/markdown,` or equals `text/markdown`. Whether the Markdown range appears alone or first in a comma-separated list, it accepts a single `charset=utf-8`, `q=1`, `q=1.0`, `q=1.00` or `q=1.000` parameter after the semicolon, with zero or one space. The comparison ignores case. Paths ending in `/index.md/` are exempt so legacy file URLs can reach their permanent redirects. The rewrite preserves campaign parameters, embed and discovery paths, and the WordPress retirement rule. The generated Markdown includes both languages and a canonical HTML link. The regular Worker evaluates weighted Accept lists. Static recovery readers can use the direct `index.md` link for other Accept lists.

The rule references in Cloudflare are `sttailor_negotiate_public_markdown`, `sttailor_vary_public_markdown` and `sttailor_missing_public_markdown`. The first rewrites the request path. The second adds `Vary: Accept` to canonical responses so caching clients distinguish HTML and Markdown. The third preserves an HTML error response and removes the canonical Link header when a Markdown URL is missing. If delivery needs to be rolled back, disable the request rule first, then disable the matching response-header rules. The explicit Markdown URLs remain available. The production static-recovery smoke test reads both formats and checks a missing Markdown URL.

The apex Worker and `www` redirect set a one-year HSTS policy per hostname. The read-only audit reports Cloudflare's zone HSTS separately so an edge configuration change can be checked for a conflict with the Worker response.

HTML responses enforce a script allowlist. Tripadvisor scripts run on the dedicated embed route inside the About page's sandboxed iframe. If Cloudflare changes its Google tag gateway snippets, review the returned script contents and update the matching hashes in `src/security-policy.js`. To verify changes, test GA4 page views and consultation events, Clarity, the Meta Pixel and the Tripadvisor link in a real browser. The live smoke check verifies the policy and inline hashes on every published route.
