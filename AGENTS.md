# S.T Tailor website

- Use [the approved brand data](docs/BRAND-DATA.md) for public business details, bilingual copy, payment methods and social profiles. Keep private business records, customer data, credentials and internal media references outside this repository.
- Edit the source page fragments, route registries and shared assets. Follow [the build and preview workflow](README.md#build-and-preview) to regenerate the public site. Keep each approved photograph unique across the Gallery albums and preserve the original logo files and colors.
- When moving a canonical page, update internal links and keep permanent redirects for the old HTML and Markdown URLs. Verify both serving modes and the new sitemap entry before publishing.
- Run `npm run build` and `npm run check` before publishing. Check affected pages in Microsoft Edge at phone and desktop widths. For Vietnamese typography changes, verify glyph coverage and record the Safari or WebKit environment used.
- Publish through [GitHub Actions](README.md#automated-production-deployment). Verify the deployed revision and use [the search operations guide](docs/SEO-OPERATIONS.md) to check crawler access, sitemap processing and reported indexing status.
- Before publishing new media, check the project’s private selection guidance. Keep existing published masters untouched. Review the new WebPs at phone and desktop sizes and verify their alternative text after any cover changes.
- When showroom details change, check the map pin, downloaded contact card, visible bilingual text and structured business data together. Test that long link labels stay inside the Contact section at 320 and 390 pixels.
- Check the footer directory and the public JSON index against the current sitemap. When hosted search is rate limited, test the independent lookup paths and report the provider response separately.
- For Gallery work, check the captions, dimensions and targets in `/photo-index.json` against the rendered albums. Test English, accented Vietnamese and unaccented searches in Edge. Verify that a failed directory request still leaves the fifteen album links usable.
- Keep public agent guides limited to approved, read-only discovery tasks. After editing one, verify the published UTF-8 bytes against its discovery digest in both serving modes. Keep local operating instructions out of public assets.
- Keep the Gallery finder and its read-only browser tool on the same caption dataset. Check that opening the page makes no photo-index request, a search sends no visitor keywords, and a failed request can be retried.
- Check each new article from its parent page with JavaScript disabled. Some parents use hand-written introductions and link lists. Test the cover at tablet width as well as at phone and desktop widths.
- For address sharing, test success, cancellation and unavailable sharing without sending a message. The embedded map, directions and contact download must be usable independently.
