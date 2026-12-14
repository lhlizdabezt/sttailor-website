// Validate both local output and deployed HTML against the owner's page scope.
export function clientCareFailures(html, payment = false) {
  const failures = [];
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  if (!main) return ["Main content is missing"];
  const plainMain = main.toLowerCase();
  for (const removed of ["st-info-law", "legal reference", "căn cứ tham khảo", "congbao.chinhphu.vn", "kimbespoke.com.vn", "written confirmation", "in writing", "bằng văn bản"]) {
    if (plainMain.includes(removed)) failures.push(`Removed reference or formal wording remains: ${removed}`);
  }
  if (payment) {
    if ((main.match(/class="st-payment-methods"/g) ?? []).length !== 1 || (main.match(/class="st-payment-card"/g) ?? []).length !== 3) failures.push("Payment must keep one method band with three cards: showroom/bank, international cards and NFC");
    for (const removed of ["st-payment-hero", "st-payment-intro", "st-payment-compliance", "st-payment-gallery-suite", "st-payment-security", "st-payment-terms", "st-policy-refund-link"]) {
      if (main.includes(removed)) failures.push(`Removed payment band remains: ${removed}`);
    }
    for (const expected of ['<h1 id="st-methods-title">Payment methods', "Phương thức thanh toán", "Vietnamese dong (VND) only", "chỉ nhận tiền mặt bằng đồng Việt Nam (VND)", 'id="st-payment-wallets"', "Contactless payments with NFC", "Thanh toán chạm qua NFC", "Apple Pay", "Google Pay", "Samsung Pay"]) {
      if (!main.includes(expected)) failures.push(`Payment channel or bilingual cash information missing: ${expected}`);
    }
    const topics = main.match(/<nav\b[^>]*\bst-payment-topics\b[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
    const links = [...topics.matchAll(/<a\b[^>]*href="#st-payment-([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    if (links.map(([, slug]) => slug).join("|") !== "showroom|cards|networks|wallets|guides|help") {
      failures.push("Payment navigation must follow the six sections in reading order.");
    }
    for (const [, slug, label] of links) {
      const target = main.match(new RegExp('<[^>]* id="st-payment-' + slug + '"[^>]*>'))?.[0] ?? "";
      if (!target.includes('tabindex="-1"') || !/<span lang="en">[^<]+<\/span>\s*<span lang="vi">[^<]+<\/span>/.test(label)) {
        failures.push("Payment section needs separate bilingual labels and a focusable target: " + slug);
      }
    }
    const cards = main.match(/<article\b[^>]* id="st-payment-cards"[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
    if (!/<h2>Payment cards[\s\S]*?<\/h2>[\s\S]*?<h3 id="st-payment-networks-title">[^<]+<span lang="vi">[^<]+<\/span><\/h3>/.test(cards)) {
      failures.push("Payment networks must have a bilingual third-level heading inside the card section.");
    }
    for (const expected of ["Visa Debit", "Visa Electron", "Debit Mastercard", "Maestro", "American Express", "JCB", "UnionPay", "Discover", "Diners Club International", "RuPay", "NAPAS", "credit and debit", "thẻ tín dụng", "thẻ ghi nợ", "prepaid cards", "thẻ trả trước", "charge cards", "thẻ thanh toán toàn bộ dư nợ khi đến hạn"]) {
      if (!cards.includes(expected)) failures.push(`Showroom card network or type missing: ${expected}`);
    }
    for (const route of ["/dieu-khoan-dieu-kien/#payment", "/doi-tra-hoan-tien/#refund"]) {
      if (!main.includes(`href="${route}"`)) failures.push(`Payment page is missing its policy link: ${route}`);
    }
    const guideIndex = main.match(/<nav\b[^>]*id="st-payment-guides"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
    for (const method of ["visa", "mastercard", "apple-pay", "samsung-wallet", "google-wallet"]) {
      if (!guideIndex.includes(`href="/phuong-thuc-thanh-toan/${method}/"`)) failures.push(`Payment guide is missing from the method index: ${method}`);
    }
    for (const mark of ["visa-brand-mark.webp", "mastercard-symbol.webp"]) {
      if (!guideIndex.includes(`/media/payments/${mark}`)) failures.push(`Payment network artwork is missing: ${mark}`);
    }
  } else {
    const sections = [...main.matchAll(/<section\b[^>]*class="st-info-section"[^>]*>([\s\S]*?)<\/section>/g)];
    const topics = main.match(/<nav class="st-client-care__topics"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? "";
    const topicLinks = [...topics.matchAll(/\bhref="#([^"]+)"/g)].map(([, id]) => id);
    const sectionIds = sections.map(([section]) => /<section\b[^>]*\bid="([^"]+)"/.exec(section)?.[1]);
    if (sections.length < 5 || sections.length > 6) failures.push("Client care must remain concise: five or six topics");
    if (sectionIds.join("|") !== topicLinks.join("|")) failures.push("Client-care topic navigation must match the policy sections in order");
    for (const [section] of sections) {
      if (!section.includes('<p lang="en">') || !section.includes('<p lang="vi">')) failures.push("A client-care topic is missing its English or Vietnamese paragraph");
    }
    if (main.replace(topics, "").replace(/<[^>]*>/g, " ").trim().split(/\s+/).length > 1100) failures.push("Client-care copy exceeds its concise content budget");
    if (!main.includes('href="/lien-he/"')) failures.push("Client care has no direct contact route");
  }
  return failures;
}
