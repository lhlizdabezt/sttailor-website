# SEO operations: IndexNow, Google Search Console, and Bing Webmaster Tools

## Finding a page when hosted search is unavailable

Check a nested canonical HTML URL using GET and HEAD. Resolve its Markdown alternate against that URL. The normal Worker supplies the absolute path. The static zone rule supplies a relative `index.md` when the response lacks these discovery links. Each response should advertise the page index, photograph index and Atom feed once. Check that the stylesheet preload survives and that error responses do not advertise page alternates.

For each Gallery image and each page cover, compare the structured image format and pixel dimensions to the master. The thumbnail should use the smallest uncropped WebP at least 320 pixels wide when available. A file fingerprint can change across builds. Compare the thumbnail to the media manifest from the same deployment.

From a browser on another origin, use `fetch(url, { credentials: "omit" })` for both indexes, `/llms.txt`, `/auth.md` and the direct Markdown pages. Check the Markdown response's `Link` header for the canonical page and `Content-Signal` for the publisher's preferences. For example, the Contact page uses `/lien-he/index.md` and links back to `/lien-he/`. Verify these paths on both the Worker and Static Assets. The public vCard should download as an attachment when opened directly.

After an HTTP 429 or 503, respect `Retry-After`. Read the public page and photograph indexes with credentials omitted and search their text locally. Check the revision in each response against the deployed build. Both public indexes allow cross-origin reads in normal and static recovery modes. A successful index download establishes access to the published directory only. Record any managed ingestion errors and the date of the last successful hosted search separately.

The Gallery picker lists the fifteen canonical album paths. Choose an album alone to browse its captions, or combine it with a keyword. The browser tool accepts the same paths in the optional `album` field alongside a required `query`. Check the list after moving an album. The single introductory photograph on the Gallery landing page remains searchable with all albums selected.

`/auth.md` explains public, read-only access in English and Vietnamese. Include `Auth.md` in the first-level heading so that Cloudflare Agent Readiness can identify the document. Check that it serves UTF-8 Markdown directly and that `/llms.txt` links to it. Keep personal measurements and order details out of public indexes. On the Contact page, download `/st-tailor.vcf` in Edge and compare its unfolded UTF-8 address, hours, phone and map pin with the visible details. Treat it as a contact file outside the page sitemap.

The [photograph index](https://sttailor.com/photo-index.json) lists each Gallery view once. Filter `caption.en` and `caption.vi` and use `url` to open the album at the photograph or close-up link. The `image` URL points to the published file. The search field requests the index only after the visitor types. The garment and project searches use the cards already present on each page.

During release verification, compare the live photo index with the built file. Test a result from an album and a close-up. Check that the complete set of album links remains usable with scripts disabled. The Gallery index and hosted AI search have separate availability.

The optional `showcase` URL in each photograph record opens a garment or project with that exact image in its main content. When several articles use the same photograph, the album's own story takes priority. Test both the Gallery destination and the second link. A photograph without a showcase links back to its album. Compare these results with the read-only browser tool and check that the search phrase stays in the browser.

The optional `thumbnailUrl` is the smallest uncropped WebP at least 320 pixels wide. The index and the read-only browser tool expose this URL without downloading the image. The width and height describe the original. Check the preview against the same revision of the image manifest and the album’s structured image data.

Compare the paths in `/sitemap.xml`, `/search-index.json` and the footer directory on the deployed revision. Check a precise URL and a Vietnamese title with and without accents. Open the matching HTML and Markdown pages. The footer can search these links locally even when the hosted search endpoint returns HTTP 429.

In browsers with WebMCP, the read-only `search_st_tailor` tool accepts the same text in `query` and returns up to eight bilingual matches. Record browser support separately from tests that simulate tool registration. Check the existing Cloudflare index and its current allowance before attempting a new crawl.

## Automated crawl notification

Every successful push to `main` follows this order:

1. Save the current production build manifest and sitemap, then build the public static assets and validate technical SEO.
2. Deploy from GitHub Actions. A Cloudflare quota outage selects static recovery behind the existing apex and `www` routes.
3. Verify that production serves the exact Git revision, HTTPS canonical URLs, `robots.txt`, `sitemap.xml`, and the IndexNow ownership key.
4. Compare the prior and current release manifests. Send new, meaningfully updated and retired canonical URLs to Bing IndexNow in one batch. The script verifies that the current release still matches `dist/sitemap.xml`. The first release after introducing these signatures seeds the baseline. Later releases skip the submission when no URLs change.

The protocol key is published at `https://sttailor.com/7fef6e584133598b3cb206cc3a57f7c2d65f3d2aa8a077d84fe34b88b89cf373.txt`. It is public by design and only proves control of the domain. It is unrelated to Cloudflare or GitHub secrets.

Submitted URLs are canonical `https://sttailor.com` page addresses from either the current or prior production release. GitHub Actions caches the pre-deployment manifest for reruns of the same workflow. IndexNow acceptance gives Bing a crawl hint.

The build compares each page's content signature with the previous production release. An unchanged page keeps its published `lastmod`, even when it shares source files with new stories. New or changed pages receive a current content or release date, which is also used in structured data. Local builds fall back to source history. Historical records with a known day use a calendar date.

`https://sttailor.com/llms.txt` summarizes every canonical page in both languages and links to the direct Markdown version of each page. It includes direct contact, directions, reviews and the ten official profiles listed in the site's `LocalBusiness` data. The site serves `robots.txt`, `sitemap.xml` and `llms.txt` with explicitly declared UTF-8. Use `/index.md` under the page path for direct Markdown in either serving mode. Its HTTP `Link` header identifies the canonical HTML page. Sitemaps and IndexNow continue to use canonical URLs.

Canonical URLs also accept `Accept: text/markdown` in both production serving modes. The regular Worker evaluates weighted Accept lists. In static recovery, request Markdown alone or first in a list. Both forms support a UTF-8 charset or a weight of one. Test `text/markdown; charset=UTF-8, text/html;q=0.7` and `text/markdown;q=1.000, */*;q=0.5` with GET and HEAD. See [Cloudflare settings](CLOUDFLARE-SETTINGS.md) for the accepted spellings. Alternate requests for HTML and Markdown on the same path to check cache separation. Confirm that `text/markdown;q=0` alone still receives HTML in static recovery. Both serving modes send `Vary: Accept` for canonical HTML and Markdown. The release checks direct Markdown on every canonical page and verifies negotiated responses. The `Content-Signal` in `robots.txt` and the page and guide responses permits search and AI input.

Cloudflare Search for Agents uses the existing `sttailor-public-search` hosted index. GitHub Actions checks the homepage's endpoint advertisement, then runs `node scripts/verify-agent-search.mjs` to check English and Vietnamese retrieval. The checks run sequentially. After an HTTP 429 or 503 with `Retry-After`, they retry once when the provider's wait is at most 15 seconds. A longer or missing wait time, or another such response after the retry, defers the remaining hosted probes. The script then checks `llms.txt` and the direct bilingual Markdown for its sample pages and records fallback availability alongside the incomplete hosted search check. A successful hosted response confirms retrieval when it includes the expected canonical URL.

The API catalog links to the public page directory and `/search-index.json`. The JSON index is generated from the canonical route list on each release. Consumers can filter the English and Vietnamese titles and summaries locally, then fetch the matching HTML or Markdown. Both the GET and QUERY operations link to these resources from their documented 429 and 503 responses. The public files remain usable during a hosted search outage.

The instance uses the website crawler with **Sitemaps** as its source, a one-hour maximum crawl-cache age and **Discover** parsing. It finds the canonical sitemap in `robots.txt` and has a 24-hour sync interval. Check the active job and its indexed, queued, processing and outdated counts before starting a sync. A replacement sync can cancel an active crawl. If a new URL is absent from search results, look it up by canonical path under **Items**. The crawler can finish collecting pages while their embeddings are still queued or processing. Once the item shows as indexed, test its exact title with `/.well-known/search?q=…`. If search still misses the item, check retrieval settings and cached results before starting a new crawl.

The read-only Cloudflare release audit records `siteInsightsSharing`, `speedBrain` and `nativeMarkdown` with their HTTP coverage. Site and page insight sharing and Speed Brain are enabled on the production zone. The site serves its own Markdown when Cloudflare's native converter is unavailable.

Check hosted indexing and retrieval separately. `agentIndex` summarizes indexing status, and `agentIndexFailureSample` counts ingestion quota errors among up to ten failed items. Provider code `7069` indicates the account has reached its monthly query allowance. A source sync refreshes the index when ingestion capacity is available. Cloudflare resets the query allowance separately. The direct Markdown routes remain available while hosted retrieval is limited.

The fitting film is playable in the womenswear album at `/gallery/trang-phuc-nu/` and on its dedicated `/phim-thu-do/` watch page. The video sitemap and `VideoObject` point to the watch page, where the player is the primary content. The image sitemap lists the Gallery photographs and associates the same image URLs with relevant service, garment and project pages. Image descriptions remain in the visible page content and alt text.

If Bing is unavailable, GitHub Actions retries three times and adds a warning without failing a verified deployment. Re-run the workflow when Bing is reachable. Do not repeatedly submit unchanged URLs by hand.

## AI search crawl access

Google's AI search features use normal Search indexing and snippet eligibility as well as the site's Search generative AI inclusion setting in Search Console. Keep service information in the public HTML, maintain internal links and the sitemap, and check that Cloudflare serves the same canonical page to ordinary visitors and crawlers. `OAI-SearchBot` controls discovery for OpenAI search. `GPTBot` is OpenAI's separate training crawler. Bing uses the sitemap and IndexNow for discovery.

The build checks whether every canonical page can be reached from Home through the primary navigation and page content. Nested pages include each published ancestor in both the visible and structured breadcrumbs. The English and Vietnamese sections share the same canonical URL, with Vietnamese marked in the HTML.

After every deployment, the smoke test verifies the canonical routes and discovers any differences in sampled page and discovery-file responses for user agents such as Googlebot Smartphone, bingbot, OAI-SearchBot, Claude-SearchBot and PerplexityBot. Cloudflare AI Crawl Control and the Google and Bing owner reports provide evidence of verified crawler traffic, processing and indexing. Review those reports if the smoke test flags a difference or discovery drops.

[Google Search Central AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [OpenAI crawler overview](https://developers.openai.com/api/docs/bots) · [Bing guidance on sitemaps in AI search](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/)

## Bing Webmaster Tools

Add and verify the apex property `https://sttailor.com/`, then submit this sitemap once:

```text
https://sttailor.com/sitemap.xml
```

Each week, review:

- **IndexNow Insights** for accepted submissions and crawl feedback.
- **Site Explorer** for indexed URLs, unexpected redirects, 404s, and duplicate paths.
- **Site Scan** for crawl, markup, HTTPS, mobile, and broken-link findings.
- **URL Inspection** after a material change to a single page.
- **Search Performance** and **Keyword Research** to improve titles or content where a real client question is not answered.

## Google Search Console

Add the domain property and submit the same production sitemap. A focused weekly review should cover:

- **Page indexing:** investigate `Crawled - currently not indexed`, `Duplicate`, `Alternate page with proper canonical`, `Soft 404`, robots blocks, or server errors.
- **URL Inspection:** use **Test Live URL** for a materially changed page before requesting indexing.
- **Performance:** filter by page, query, country, device, and search type. Improve pages with meaningful impressions and weak click-through rates using truthful titles, descriptions, imagery, and internal links.
- **Core Web Vitals:** prioritise real mobile data for LCP, CLS, and INP rather than synthetic scores alone.

## Traffic and behaviour measurement

### Verification on 2026-10-16

The production review covered all 16 canonical routes and 515 public assets, plus
64 rendered cases at viewport widths of 320, 375, 768 and 1440 pixels. No overflow,
missing image alt attributes, inverted logo filters, heading-weight hierarchy
failures or automated accessibility violations were found. Automated checks left
some contrast and video-caption items for manual assessment; this is not a claim
of complete accessibility certification or field Core Web Vitals compliance.

Google's aggregate Page indexing report was dated October 12 and still listed
several current pages as excluded. Individual URL Inspection on October 16
reported the gallery, alterations, returns, terms, shipping and privacy pages as
indexed, each with HTTPS and one valid breadcrumb item. Inspect a specific URL
before treating an older aggregate count as a current failure. Bing's four
technical recommendation categories all pointed to the retired suit-care article;
its redirect to the current care guide is covered by live verification. The
separate inbound-link recommendation remains an external discovery concern.

Clarity recorded two `Can't find variable: zaloJSV2` errors in one iOS visit opened
through Zalo. The website source contains no use of that identifier, and no Zalo
SDK was present in the observed script list. Repeating the same campaign URL and
opening the gallery produced no page errors, one GA4 PageView per navigation,
and one loaded Clarity tag and GTM container per document. The iOS/Zalo cause
remains unverified. Do not hide the error or add a placeholder global: obtain a
reproduction or script source before changing the website integration.

Cloudflare AI Crawl Control showed all 32 listed crawler block switches off.
Successful requests were visible for Googlebot, BingBot, OAI-SearchBot and
ChatGPT-User. This does not mean every crawler request succeeded or that any
provider guarantees indexing. Public DNS also retained the domain-ownership TXT
records, a rejecting DMARC policy and `v=spf1 -all` for the domain, which does not
send mail. The business contact address remains the existing Gmail address.

The shared HTML template loads Google Analytics 4 measurement ID `G-BQDKE20XR0` through the first-party `/n31x/` gateway. GTM container `GTM-TQSDB6XT` owns the published Microsoft Clarity project tag `ymcn0kdqo0`. The page initializes the Clarity event queue but does not download a second Clarity tag. Google Analytics measures acquisition, engagement and conversion events; Clarity supplies session recordings, heatmaps and usability signals such as dead clicks and excessive scrolling.

### Meta event IDs under Content Security Policy

The site adds a random 128-bit `st_page_event_id` to the data layer as each document loads. The published GTM version 7 combines it with `gtm.uniqueEventId` through native version-2 Data Layer Variables and keeps the existing Meta event ID prefix. `gtm.start` provides a fallback for older pages without the nonce. The nonce distinguishes documents that begin loading in the same millisecond, while the event ID distinguishes events within a document. The integration uses the existing strict Content Security Policy.

Production verification in Worker and static delivery modes reads the published container's JSON resource and checks the approved Meta tag's event-ID dependencies. It requires the native page nonce and GTM event ID and rejects dependencies on Custom JavaScript variables. After a tagging change, use fresh Edge navigations to confirm that each PageView has one successful request and a distinct complete ID. Verify Conversions API deduplication by comparing event names and IDs from matching browser and server events.

The GTM event queue is available immediately. After document load, the container waits 1.4 seconds before scheduling an idle period with a 1.2-second timeout. A 4.2-second deadline after DOM readiness covers slow resources. Pointer or keyboard interaction starts the loader earlier. The loader inserts the external container once. Verify PageView delivery on fresh navigations after scheduling changes.

An Edge network trace found that Cloudflare can insert the same-origin gateway script before the HTML's hero preload when its API reports automatic tag setup off. The zone inserts its bootstrap commands and the site queues one GA4 configuration. Inspect the HTML and request initiator as well as the zone setting before changing startup timing. The Tripadvisor iframe accepts the exact fingerprinted site widget and its approved provider domains. An injected Google gateway script in that frame is blocked by its policy.

Use the two tools together: find a high-exit or low-conversion page in GA4, then inspect representative Clarity recordings or heatmaps before changing the page. Do not add duplicate analytics snippets through Cloudflare, a tag manager, or a page fragment. Review privacy disclosures and consent obligations applicable to the business before enabling additional advertising, remarketing, or cross-site tracking features.

### Event and Clarity configuration

The site records two deliberate interaction events without visitor-entered data:

- `contact_click` carries `contact_method`, `link_placement`, and `page_type` for telephone, email, WhatsApp, Zalo, Messenger, Instagram, and Maps actions.
- `consultation_intent` carries `link_placement` and `page_type` when a visitor follows an internal contact or booking link.

Register `contact_method`, `link_placement`, and `page_type` as event-scoped custom dimensions in GA4 before using them in detailed reports. Do not mark a raw contact click as a key event until it has been reviewed against real enquiry quality. `consultation_intent` is the appropriate initial key-event candidate; a successful form submission or confirmed appointment should use a separate `generate_lead` event only when that action exists.

Clarity receives non-personal custom tags `page_type` and `site_locale=vi_en`, plus the same interaction event names. Once traffic arrives, create a funnel from a landing page to a service or pricing page, then `consultation_intent` and `contact_click`. Use recordings only to diagnose user experience; do not collect or tag form values.

In GA4 administration, keep Enhanced Measurement on, set event-data retention to 14 months, and link the exact production Search Console property. Create any internal-traffic filter in **Testing** first and activate it only after the shop or office IP ranges have been verified. These account-level controls are intentionally not faked in source code.

## Local discovery standards

Keep the same business name, address, phone, opening hours, website, directions URL, service list, and original photographs across Google Business Profile, Apple Business Connect, Bing Places, social profiles, and eligible directories. The official Threads profile is `https://www.threads.com/@sttailorhcm`, published in the footer and `LocalBusiness.sameAs`. X/Twitter is excluded from all public integrations at the owner's request. External social profiles do not belong in the site's XML sitemap or IndexNow submissions. Request only genuine customer reviews and never use automated reviews, traffic, backlinks, or keyword-stuffed business names.

## Source change gate

Before pushing content or design updates, inspect the working tree and stage only reviewed source files. Do not stage local drafts, backup archives, credentials, or generated output by default. Replace the two example paths below with the files actually changed:

```powershell
Set-Location E:\S.TTailor\cloudflare-worker
npm run build
npm run check
git status --short
git add -- src/styles/standalone-shell.css scripts/build.mjs
git diff --cached --check
git diff --cached --stat
git commit -m "Describe the production change"
git push origin main
```

Then confirm **Build, verify and deploy S.T Tailor** is green in GitHub Actions and `/healthz` reports the published revision. The health response identifies whether production is serving through the Worker or static recovery. Check the IndexNow result separately for crawl notification status.

### Photo lookup in the Gallery

Browsers that expose WebMCP can register `search_st_tailor_photos` on `/gallery/`. Pass a short `query` in English or Vietnamese. Check that accented and unaccented searches return the same links to the matching photographs. Results contain at most eight bilingual captions and the total match count. This tool and the visitor search form share one on-demand request to `/photo-index.json`. Neither sends the search terms to a server. If the provider returns HTTP 429, verify these links independently and report the hosted search status separately.

## Fitting journal

The [Atom feed](https://sttailor.com/updates.xml) lists up to 30 articles by the modification dates in the public page directory. Its HTML and Markdown links identify the same work. Keep the canonical HTML URL as the entry ID across revisions. Test the feed in a browser with an XML parser, check its MIME type and compare the ordering and dates with the sitemap. Visible dates follow the Ho Chi Minh City calendar. Preserve the published date when only the shared presentation changes.
