# Redirect inventory

| Source | Destination | Status | Reason |
| --- | --- | --- | --- |
| `http://sttailor.com/*` | HTTPS equivalent | 301 | HTTPS normalization |
| `https://www.sttailor.com/*` | `https://sttailor.com/*` | 301 | Canonical hostname; preserves query string |
| Published paths without their trailing slash or ending in `index.html` | Corresponding canonical page | 301 | Both serving modes preserve query parameters |
| `/en/` | `/` | 301 | Retired language directory; the homepage is bilingual |
| `/en/lien-he/` | `/lien-he/` | 301 | Retired page with a bilingual equivalent |
| `/en/shop/` | `/san-pham/` | 301 | Retired page with a bilingual equivalent |
| `/product/` | `/san-pham/` | 301 | Retired page with a bilingual equivalent |
| `/en/dich-vu/` | `/dich-vu/` | 301 | Retired page with a bilingual equivalent |
| `/our-services/` | `/dich-vu/` | 301 | Retired page with a bilingual equivalent |
| `/danh-muc/dich-vu/` | `/dich-vu/` | 301 | Retired page with a bilingual equivalent |
| `/danh-muc-san-pham/suit/` | `/dich-vu/suit-may-do/` | 301 | Retired page with a bilingual equivalent |
| `/category/blog/` | `/cam-nang-may-do/` | 301 | Retired page with a bilingual equivalent |
| `/product-category/somi/` | `/dich-vu/so-mi-may-do/` | 301 | Retired page with a bilingual equivalent |
| `/product-category/quan-tay/` | `/dich-vu/quan-tay-may-do/` | 301 | Retired page with a bilingual equivalent |
| `/product/double-breasted-blazer/` | `/san-pham/blazer-xanh-hai-hang-khuy/` | 301 | Retired page with a bilingual equivalent |
| `/en/product/blazer-xanh-navy-2/` | `/san-pham/blazer-xanh-hai-hang-khuy/` | 301 | Retired page with a bilingual equivalent |
| `/en/product/so-mi-trang/` | `/san-pham/so-mi-trang-co-mo-rong/` | 301 | Retired page with a bilingual equivalent |
| `/en/product-category/phu-kien/` | `/cam-nang-may-do/phu-kien-cho-suit/` | 301 | Retired page with a bilingual equivalent |
| `/en/trai-nghiem-san-pham-cua-khach-hang/` | `/gallery/chan-dung-khach-hang/` | 301 | Retired page with a bilingual equivalent |
| `/en/gioi-thieu/` | `/gioi-thieu/` | 301 | Retired language directory |
| `/about/` | `/gioi-thieu/` | 301 | Legacy English slug |
| `/services/` | `/dich-vu/` | 301 | Legacy English slug |
| `/gallery-page/` | `/gallery/` | 301 | Legacy gallery slug |
| `/gallery/so-mi-va-quan-tay/`, `/gallery/so-mi-va-quan-tay/index.html`, `/gallery/so-mi-va-quan-tay/index.md` | `/gallery/so-mi-may-do/` and its Markdown representation | 301 | The shirts and trousers collections now have their own albums |
| `/product-category/blazer/`, `/product/mens-formal-blazer-jacket/` | `/dich-vu/ao-khoac-may-do/` | 301 | Made-to-measure jackets and blazers |
| `/danh-muc-san-pham/blazer/` | `/dich-vu/ao-khoac-may-do/` | 301 | Former Vietnamese blazer category |
| `/danh-muc-san-pham/so-mi/` | `/dich-vu/so-mi-may-do/` | 301 | Made-to-measure shirts |
| `/danh-muc-san-pham/tuxedo/` | `/gallery/le-phuc/` | 301 | Tuxedos and evening tailoring |
| `/san-pham/so-mi-trang/` | `/san-pham/so-mi-trang-co-mo-rong/` | 301 | White tailored shirt |
| `/san-pham/so-mi-lua-to-tam/` | `/san-pham/trang-phuc-lua-satin-hoa-tiet/` | 301 | Mulberry silk shirts and matching separates |
| `/san-pham/suite-nu/` | `/dich-vu/trang-phuc-nu/` | 301 | Tailored suits for women |
| `/san-pham/shawl-lapel-satin/` | `/san-pham/tuxedo-den-ve-sam/` | 301 | Tuxedo with a satin shawl collar |
| `/san-pham/tuxedo-lua-lanh-my-a/` | `/cam-nang-may-do/trang-phuc-black-tie/` | 301 | The guide describes the peak-lapel Lãnh Mỹ Á dinner jacket separately from the shawl-collar example. |
| `/trai-nghiem-san-pham-cua-khach-hang/` | `/gallery/chan-dung-khach-hang/` | 301 | Clients wearing their finished garments |
| `/quy-trinh-may-do-vest-cao-cap-tai-s-t-tailor-dien-ra-nhu-the-nao/` | `/quy-trinh-thu-do/` | 301 | Consultation, measuring, fitting and collection |
| `/product-category/trouser/trouser-women/` | `/dich-vu/quan-tay-may-do/quan-tay-nu/` | 301 | Made-to-measure trousers for women |
| `/bang-gia/`, `/pricing/`, `/en/bang-gia/` | `/trang-phuc/` | 301 | Wardrobe guide. All three former paths go directly to the guide. Their `index.md` links go directly to `/trang-phuc/index.md`. |
| `/payment/`, `/payment-methods/` | `/phuong-thuc-thanh-toan/` | 301 | Retained payment destinations |
| `/contact/` | `/lien-he/` | 301 | Legacy English slug |
| `/tailoring-guide/` | `/cam-nang-may-do/` | 301 | Current tailoring guide |
| `/office-suits-a-professional-appearance-that-leads-to-success/` | `/cam-nang-may-do/xay-dung-tu-do-cong-so/` | 301 | Guide to a tailored work wardrobe |
| `/fabric-guide/`, `/suit-fabrics-the-key-element-that-defines-true-elegance/` | `/chon-vai-may-do/` | 301 | Current cloth guide |
| `/fitting-process/` | `/quy-trinh-thu-do/` | 301 | Current fitting guide |
| `/how-to-choose-the-right-mens-suit-for-your-body-type/`, `/7-bi-quyet-chon-bo-vest-phu-hop-voi-dang-nguoi-nam-gioi/` | `/cam-nang-may-do/kiem-tra-phom-suit/` | 301 | Both articles and their `index.html` aliases point to the fit checklist. Their `index.md` aliases point to the Markdown version. |
| `/alterations/` | `/chinh-sua-trang-phuc/` | 301 | Current alterations guide |
| `/garment-care/` | `/bao-quan-giat-la/` | 301 | Current care guide |
| `/10-cach-bao-quan-vest-nam-luon-nhu-moi-bi-quyet-giu-phom-chuan-theo-thoi-gian/` | `/bao-quan-giat-la/` | 301 | The article and its `index.html` alias point to the bilingual care guide. Its `index.md` alias points to the Markdown version. |
| `/refund_returns/` | `/doi-tra-hoan-tien/` | 301 | Current returns and refunds policy |
| `/bao-hanh-sua-chua/` | `/dich-vu/` | 301 | Closest existing service page |
| `/wp-content/uploads/YYYY/MM/<image>` | `/media/YYYY/MM/<image>` | 301 | An exact matching, published JPEG, PNG or WebP exists. The redirect preserves query parameters. |

Unknown paths return HTTP `404`. The zone's `www` Redirect Rule preserves the path and query string. The dedicated `www` Worker implements the same redirect when a request reaches it.

For former page paths, both serving modes generate the corresponding `index.html` and `index.md` redirects, preserving the requested format and query string. The retired empty menswear tag has no replacement and returns `404`.

Two previously shared JPEG links for the silk collection and the magenta wrap dress with navy suit resolve to the latest preview of the same photograph. Keep the exact old filenames in `src/legacy-media.js`. If the encoder changes a current preview hash, update its target against the image manifest. The Worker tests check each target and the static recovery checks fetch the images.

The former jacket category `/danh-muc-san-pham/jacket/` leads to `/dich-vu/ao-khoac-may-do/`. The old double-breasted blazer URL `/san-pham/double-breasted-blazer-peak-lapels-six-button/` leads to the blue peak-lapel blazer showcase. The former brand archive `/thuong-hieu/s-t-tailor/` leads to `/gioi-thieu/`. These redirects also cover the old `index.html` and `index.md` forms. Markdown aliases lead to the corresponding Markdown pages.

## Retired WordPress query URLs

The normal Worker returns `404` with `noindex, follow` for retired WordPress attachment (`attachment_id`) and WooCommerce AJAX (`wc-ajax`) query URLs. Static recovery serves published HTML directly. The Cloudflare zone's URL Rewrite Rule **Retire WordPress attachment and checkout query URLs** applies the same query-parameter check to GET and HEAD requests on every apex path.

```text
(http.host eq "sttailor.com" and http.request.uri.path ne "/retired-wordpress-request/" and http.request.method in {"GET" "HEAD"} and any(url_decode(http.request.uri.args.names[*])[*] in {"attachment_id" "wc-ajax"}))
```

The rule rewrites the path to `/retired-wordpress-request/` and preserves the query. Keep that destination unpublished so the original URL receives the bilingual 404 with `noindex, follow`. The zone's response header rule applies `Cache-Control: no-store` to 404 responses. Test `/?attachment_id=3263` and `/lien-he/?wc-ajax=get_refreshed_fragments` for `404`, `/lien-he/?utm_source=release-check` for `200`, and a `www` URL for a path- and query-preserving `301`. Disable this individual rule in Cloudflare's Rules overview to undo the rewrite.
