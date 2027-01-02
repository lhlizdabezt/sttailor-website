const reviewSnippets = document.querySelector("#TA_selfserveprop383");
const widget = document.querySelector(".st-tripadvisor__widget");
const fallback = widget.querySelector(".st-tripadvisor__fallback");
const previewStatus = widget.querySelector(".st-tripadvisor__fallback-note");
const unavailableNote = widget.querySelector("[data-review-unavailable]");
const updatingNote = widget.querySelector("[data-review-updating]");
const listing = fallback.href;
const listingOrigin = new URL(listing).origin;
const listingId = new URL(listing).pathname.match(/-d(\d+)\b/)?.[1];
const isEmbedded = window.parent !== window;
// About supplies its own permanent listing action below the official preview.
widget.toggleAttribute("data-embedded", isEmbedded);
let previousReady;
let previousHeight;
let previousCount;
let reviewCount = 0;
let previousUnavailable;
let providerUnavailable = false;
let hasReviews = false;
let providerDeadline;
let widgetUpdatePending = false;
let waitingForReviewFonts = false;
let readingLink;
let reviewLinks = [];
let typedPrefix = "";
let lastTypedAt = 0;
const phraseWindow = 1400;
const inPhrase = now => typedPrefix && now - lastTypedAt < phraseWindow;

function foldReviewWord(word) {
  return word.normalize("NFD").replaceAll("đ", "d").replace(/\p{M}/gu, "");
}

function reviewWords(text) {
  const exact = text.normalize("NFC").toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu) ?? [];
  return { exact, folded: exact.map(foldReviewWord) };
}

// Search common tailoring terms across the two languages. Only a whole
// query can request a translation, and marked syllables must match exactly.
// Keep the provider's spelling and highlight its words in the original title.
const reviewTranslations = [
  ["áo dài", "traditional vietnamese long dress"],
  ["evening dress", "evening gown", "đầm dạ hội", "váy dạ hội"],
  ["wedding jacket", "áo vest cưới"], ["suit jacket", "áo vest", "áo com lê"],
  ["shirt cufflinks", "khuy măng sét", "khuy măng sét sơ mi"],
  ["silk blouse", "áo kiểu lụa"], ["blouse", "áo kiểu"],
  ["bridal fitting", "thử váy cưới", "thử đầm cưới"],
  ["trouser pleat", "ly quần", "li quần"], ["trouser crease", "đường ly quần", "đường li quần"],
  ["tuxedo", "áo tuxedo"], ["wedding gown", "áo cưới"],
  ["dress shoe", "giày tây"], ["shirt cuff", "măng sét sơ mi"],
  ["silk tie", "cà vạt lụa"], ["linen trouser", "quần vải lanh"],
  ["shirt", "sơ mi", "áo sơ mi"], ["jacket", "áo khoác"], ["dress", "đầm"],
  ["wedding dress", "váy cưới", "đầm cưới"], ["wedding suit", "vest cưới", "suit cưới"],
  ["suit fitting", "thử vest", "thử suit", "thử com lê"], ["silk shirt", "sơ mi lụa", "áo sơ mi lụa"],
  ["custom shirt", "bespoke shirt", "sơ mi may đo"], ["custom suit", "bespoke suit", "vest may đo", "suit may đo"],
  ["suit alteration", "sửa vest", "sửa suit", "sửa com lê"], ["dress alteration", "sửa đầm", "sửa váy"],
  ["trouser hem", "gấu quần", "lai quần", "lên lai quần", "lên gấu quần"], ["shirt fitting", "thử sơ mi", "thử áo sơ mi"],
  ["jacket collar", "cổ áo khoác"], ["jacket sleeve", "tay áo khoác"],
  ["shirt placket", "nẹp sơ mi", "nẹp áo sơ mi"], ["shirt front", "thân trước áo sơ mi"],
  ["jacket lining", "lót áo khoác", "vải lót áo khoác"], ["jacket vent", "đường xẻ áo khoác"],
  ["double breasted suit", "suit hai hàng khuy", "vest hai hàng nút"],
  ["three piece suit", "suit ba mảnh", "vest ba mảnh"],
  ["vietnamese silk", "lụa việt nam"], ["mulberry silk", "lụa tơ tằm"],
  ["inside pocket", "inner pocket", "túi trong"], ["jacket button", "khuy áo khoác", "nút áo khoác"],
  ["jacket lapel", "ve áo khoác"], ["side zip", "side zipper", "khóa kéo bên sườn", "dây kéo bên hông"],
  ["sleeve length", "chiều dài tay áo"], ["trouser length", "chiều dài quần"],
  ["shirt pocket", "túi áo sơ mi"], ["breast pocket", "túi ngực"], ["shirt button", "khuy sơ mi", "nút sơ mi"],
  ["shoulder seam", "đường may vai", "đường ráp vai"], ["silk lining", "lót lụa", "vải lót lụa"],
  ["jacket fitting", "thử áo khoác"], ["jacket alteration", "sửa áo khoác"],
  ["trouser alteration", "sửa quần tây", "sửa quần"], ["shirt sleeve", "tay áo sơ mi"],
  ["silk dress", "đầm lụa", "váy lụa"], ["linen shirt", "sơ mi vải lanh", "áo sơ mi vải lanh"],
  ["linen suit", "vest vải lanh", "suit vải lanh"], ["linen", "vải lanh"],
  ["trouser fitting", "thử quần tây"], ["shirt alteration", "sửa sơ mi", "sửa áo sơ mi"],
  ["skirt", "chân váy"], ["trouser", "quần tây", "quần âu"], ["fitting", "thử đồ"],
  ["alteration", "sửa đồ"], ["silk", "lụa"], ["tailor", "nhà may"],
  ["lapel", "ve áo"], ["waistcoat", "áo ghi lê", "áo gile"], ["coat", "áo choàng"],
  ["tie", "cà vạt", "caravat"], ["bow tie", "nơ cổ"], ["pocket square", "khăn túi ngực"],
  ["shirt collar", "cổ sơ mi", "cổ áo sơ mi"], ["cuff", "măng sét", "cổ tay áo"], ["lining", "vải lót"], ["pocket", "túi áo"],
  ["sleeve", "tay áo"], ["button", "khuy áo", "nút áo", "cúc áo"], ["collar", "cổ áo"],
  ["suit", "bộ vest", "com lê", "bộ com lê", "complet"], ["wedding", "đám cưới"], ["fabric", "vải"],
  ["service", "dịch vụ"], ["quality", "chất lượng"], ["price", "giá"],
  ["measurement", "số đo"], ["delivery", "giao hàng"], ["recommendation", "lời khuyên"]
].map(group => group.map(phrase => phrase.split(" ")));

// Reviews written on a keyboard without tone marks may omit every
// accent. Accept only complete phrases with one meaning in our glossary.
// For instance “dam cuoi” could mean “đám cưới” or “đầm cưới”.
const uniqueSpellings = new Map();
for (const group of reviewTranslations) {
  for (const phrase of group) {
    if (phrase.length < 2) continue;
    const spelling = phrase.map(foldReviewWord).join(" ");
    uniqueSpellings.set(spelling, uniqueSpellings.has(spelling) && uniqueSpellings.get(spelling) !== group ? null : group);
  }
}
for (const [spelling, group] of uniqueSpellings) {
  if (group && !group.some(phrase => phrase.join(" ") === spelling)) group.push(spelling.split(" "));
}

function translatedTitleTerms(words) {
  if (uniqueSpellings.get(words.join(" ")) === null) return;
  for (const group of reviewTranslations) {
    const source = group.find(phrase => words.length === phrase.length && words.every((word, i) =>
      word === phrase[i] || word === foldReviewWord(phrase[i]) || reviewSubject(word) === phrase[i]));
    if (source) return group.filter(phrase => phrase !== source);
  }
}

// Limit translations to complete, consecutive words. In particular, “shirt”
// must not be suggested for “sơ” alone, or “đậm” for “đầm”.
function translatedPositions(terms, translated) {
  for (const phrase of translated) {
    const unambiguous = phrase.length > 1 && uniqueSpellings.get(phrase.map(foldReviewWord).join(" "));
    const start = terms.exact.findIndex((_, i) => phrase.every((word, j) =>
      word === terms.exact[i + j] || word === reviewSubject(terms.exact[i + j] ?? "") ||
      // A reviewer may omit accents on just one word. Never discard
      // an explicit tone or infer the meaning of an ambiguous phrase.
      (unambiguous && foldReviewWord(word) === terms.exact[i + j])));
    if (start >= 0) return phrase.map((_, i) => start + i);
  }
  return null;
}

// Compare complete clothing terms only after checking the visitor's own
// spelling. Keep the original title and word offsets for highlighting.
function reviewSubject(word) {
  return word.replace(/^colou?rs?$/, "color")
    .replace(/^(blouse|pleat|crease|zip|zipper|length)s$/, "$1")
    .replace(/^(fabric|measurement|price|recommendation|service|wedding|alteration|blazer|button|coat|collar|cuff|square|fitting|gown|jacket|lapel|lining|placket|vent|pocket|shirt|shoe|skirt|sleeve|suit|tailor|tie|trouser|tuxedo|waistcoat)s$/, "$1")
    .replace(/^deliveries$/, "delivery")
    .replace(/^tux(es)?$/, "tuxedo")
    .replace(/^vests?$/, "waistcoat")
    .replace(/^dresses$/, "dress")
    .replace(/^pants$/, "trouser");
}

// A visitor can remember the last word first and still be typing the
// next one. Give each query word a distinct position. If a short prefix
// claimed the only match for a longer word, move it to another position.
function unorderedPositions(terms, words, fields, order, mode) {
  const owners = new Map();
  function assign(i, seen) {
    const candidates = terms[fields[i]];
    for (let j = 0; j < candidates.length; j++) {
      if (seen.has(j)) continue;
      if (mode === "subject") {
        if (reviewSubject(candidates[j]) !== reviewSubject(words[i])) continue;
      } else if (mode === "prefix" ? !candidates[j].startsWith(words[i]) : candidates[j] !== words[i]) continue;
      seen.add(j);
      if (!owners.has(j) || assign(owners.get(j), seen)) {
        owners.set(j, i);
        return true;
      }
    }
    return false;
  }
  return order.every(i => assign(i, new Set())) ? [...owners.keys()] : null;
}

// Keep provider order for ties. Show the same best match for Enter, the
// first touch result and keyboard type-ahead. A committed Vietnamese word
// with tone marks takes precedence over its unaccented spelling.
function rankReviewTitles(choices, text, allowReordering = false) {
  const words = reviewWords(text).exact;
  if (!words.length) return [];
  const fields = words.map(word => word === foldReviewWord(word) ? "folded" : "exact");
  const termOrder = allowReordering ? [...words.keys()].sort((a, b) =>
    Number(fields[b] === "exact") - Number(fields[a] === "exact")
  ) : [];
  const translated = allowReordering && translatedTitleTerms(words);
  const results = [];
  for (const link of choices) {
    const terms = reviewTerms.get(link);
    if (!terms) continue;
    // A two-word Vietnamese query can refer to a one-word English title.
    if (!translated && words.length > terms.exact.length) continue;
    const at = (index, word) => terms[fields[word]][index];
    // In the search field, prefer an exact title, then complete words,
    // then prefixes. A query such as “fit suit” should find “The fit of
    // a suit” ahead of “Fitting suits”. Preserve type-ahead behaviour.
    if (allowReordering && words.length === terms.exact.length &&
        words.every((word, i) => at(i, i) === word)) {
      results.push({ link, rank: -1, positions: [...words.keys()] });
      continue;
    }
    let match;
    // Prefer a complete phrase, then allow unfinished words. For example,
    // "fit" in "Checking the fit" should precede "Fitting a jacket".
    for (const partialFrom of [words.length, words.length - 1, 0]) {
      const start = terms.exact.findIndex((_, offset) => words.every((word, i) =>
        i >= partialFrom ? at(offset + i, i)?.startsWith(word) : at(offset + i, i) === word
      ));
      if (start < 0) continue;
      const rank = partialFrom === words.length ? 0 : partialFrom === words.length - 1 ? 4 : 6;
      match = { link, rank: rank + (start ? 1 : 0), positions: words.map((_, i) => start + i) };
      break;
    }
    if (!match) {
      // For “checking fit” in “Checking the fit”, mark the two words
      // without colouring any intervening text.
      const positions = [];
      for (let i = 0; i < terms.exact.length && positions.length < words.length; i++) {
        if (at(i, positions.length).startsWith(words[positions.length])) positions.push(i);
      }
      if (positions.length === words.length) match = { link, rank: 8, positions };
    }
    if (allowReordering && words.length > 1 && (!match || match.rank >= 2)) {
      const whole = unorderedPositions(terms, words, fields, termOrder, "whole");
      if (whole) {
        match = { link, rank: 2, positions: whole };
      } else if (!match) {
        const partial = unorderedPositions(terms, words, fields, termOrder, "prefix");
        if (partial) match = { link, rank: 9, positions: partial };
      }
    }
    // A complete clothing term such as “suits” precedes a prefix like
    // “suitcase”. Keep literal words first and type-ahead order unchanged.
    if (allowReordering && (!match || match.rank > 2)) {
      const positions = unorderedPositions(terms, words, fields, termOrder, "subject");
      if (positions) match = { link, rank: 3, positions };
    }
    if (!match && translated) {
      const positions = translatedPositions(terms, translated);
      if (positions) match = { link, rank: 10, positions };
    }
    if (match) results.push(match);
  }
  return results.sort((a, b) => a.rank - b.rank);
}

function findPhrase(choices, text) {
  return rankReviewTitles(choices, text)[0]?.link;
}

// The preview search is entirely local. Preserve punctuation, writing
// direction and combining marks. Never put provider HTML into a result.
function resultLabel(title, positions) {
  const label = document.createElement("span");
  let cursor = 0;
  let index = 0;
  for (const token of title.matchAll(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu)) {
    if (!positions.includes(index++)) continue;
    const mark = document.createElement("mark");
    mark.textContent = token[0];
    label.append(title.slice(cursor, token.index), mark);
    cursor = token.index + token[0].length;
  }
  label.append(title.slice(cursor));
  return label;
}

// The provider can disable a link or its entire row while refreshing.
// ARIA alone leaves native anchors active, including middle-clicks.
const disabledReview = link => Boolean(link.closest("[aria-disabled='true' i]"));
function preventDisabledReview(event) {
  const link = event.target.closest(".widSSPBullet a[href]");
  if (link && (disabledReview(link) || !activeReviewNode(link) ||
      link.closest("[data-review-empty], [data-review-skipped], [data-review-inactive]"))) event.preventDefault();
}
reviewSnippets.addEventListener("click", preventDisabledReview, true);
reviewSnippets.addEventListener("auxclick", preventDisabledReview, true);

function availableReviewLinks() {
  return reviewLinks.filter(link => link.isConnected && !disabledReview(link) &&
    !link.closest("[data-review-skipped], [data-review-empty]") && activeReviewNode(link) && link.getClientRects().length);
}

// From the instructions, a keyboard or touch user can return to the live
// titles without tabbing backwards through the provider's actions.
const titleQuery = widget.querySelector("#st-review-query");
const titleFeedback = widget.querySelector(".st-review-lookup [role=status]");
const titleOptions = widget.querySelector("[data-review-options]");
const resetTitle = widget.querySelector("[data-review-reset]");
const browseTitles = widget.querySelector("[data-review-browse]");
const firstMatch = widget.querySelector("[data-review-find]");
const titleTopics = widget.querySelector("#st-review-topics");
const topics = [
  ["Suit", "Bộ vest"], ["Dress", "Đầm"], ["Shirt", "Sơ mi"], ["Jacket", "Áo khoác"],
  ["Fitting", "Thử đồ"], ["Alterations", "Sửa đồ"], ["Silk", "Lụa"],
  ["Wedding", "Đám cưới"], ["Service", "Dịch vụ"], ["Quality", "Chất lượng"]
];
// Offer only words found in the current titles. A prefix such as "suit"
// in "suitcase" is useful while typing but is not a garment suggestion.
let selectedTopic = "";
function topicMatches(links, word) {
  // Keep inflections and translations. A prefix match on “suits”
  // otherwise masks the complete garment term, just like “suitcase”.
  const subject = reviewSubject(word.toLowerCase());
  return rankReviewTitles(links, word, true).filter(({ link, rank, positions }) =>
    rank === 10 || positions.some(i => reviewSubject(reviewTerms.get(link).exact[i]) === subject)
  );
}

function titleMatches(query) {
  const links = availableReviewLinks();
  return selectedTopic && selectedTopic === query
    ? topicMatches(links, query)
    : rankReviewTitles(links, query, true);
}

function updateTopics() {
  const links = availableReviewLinks();
  const available = topics.filter(([word]) => topicMatches(links, word).length).slice(0, 3);
  const key = available.map(([word]) => word).join(" ");
  if (titleTopics.dataset.topics === key) return;
  const focused = titleTopics.contains(document.activeElement) && document.activeElement.value;
  titleTopics.dataset.topics = key;
  titleTopics.replaceChildren(...available.map(([word, vi]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.value = word;
    button.textContent = word;
    button.setAttribute("aria-controls", "st-review-options");
    addVietnameseLabel(button, vi);
    button.addEventListener("click", () => {
      selectedTopic = word;
      titleQuery.value = word;
      showTitleOptions();
      (titleOptions.firstElementChild ?? titleQuery).focus();
    });
    return button;
  }));
  titleTopics.hidden = !available.length || !!titleQuery.value || browsingTitles;
  if (focused) ([...titleTopics.children].find(button => button.value === focused) ?? titleQuery).focus({ preventScroll: true });
}
let browsingTitles = false;
let previousQuery = "";
let choicesShown = [];
function noReviewMatch() {
  titleFeedback.textContent = "No matching title in this preview. Try fewer words or browse all titles.";
  addVietnameseLabel(titleFeedback, "Chưa có tiêu đề phù hợp trong phần xem trước. Hãy rút gọn từ khóa hoặc xem tất cả tiêu đề.");
}
// Keep the same action for one or several matches. The visitor can tap
// the title directly, even when a phone keyboard obscures the review list.
let lastTitleQuery = "";
let composingTitle = false;
function showTitleOptions() {
  if (composingTitle) return;
  const query = titleQuery.value.trim();
  if (query) {
    browsingTitles = false;
    previousQuery = "";
  }
  browseTitles.setAttribute("aria-expanded", String(browsingTitles));
  const action = browsingTitles
    ? previousQuery ? ["Back to search", "Trở lại tìm kiếm"] : ["Hide titles", "Ẩn danh sách"]
    : ["Browse all titles", "Xem tất cả tiêu đề"];
  if (browseTitles.firstChild.nodeValue !== action[0]) {
    browseTitles.firstChild.nodeValue = action[0];
    browseTitles.querySelector("[lang=vi]").textContent = action[1];
  }
  resetTitle.hidden = !titleQuery.value;
  titleTopics.hidden = !titleTopics.childElementCount || !!titleQuery.value || browsingTitles;
  const matches = browsingTitles
    ? availableReviewLinks().map(link => ({ link, positions: [] }))
    : query ? titleMatches(query) : [];
  // A provider refresh can remove the last result while the shortcut
  // has focus. Return to the query so the visitor can refine it.
  const showFirst = Boolean(query) && matches.length > 0;
  if (document.activeElement === (showFirst ? browseTitles : firstMatch)) titleQuery.focus({ preventScroll: true });
  browseTitles.hidden = showFirst;
  firstMatch.hidden = !showFirst;
  const choices = matches.map(match => match.link);
  if (query === lastTitleQuery && choices.length === choicesShown.length &&
      choices.every((link, i) => link === choicesShown[i] &&
        link.href === titleOptions.children[i].dataset.reviewDestination &&
        reviewTerms.get(link).title === titleOptions.children[i].textContent &&
        reviewTerms.get(link).lang === titleOptions.children[i].lang)) return;
  lastTitleQuery = query;
  // A refresh can reorder the suggestions while a visitor is reading
  // one. Match the review itself, never the old position or title alone.
  const previous = choicesShown[Array.prototype.indexOf.call(titleOptions.children, document.activeElement)];
  const priorHref = document.activeElement?.dataset?.reviewDestination;
  choicesShown = choices;
  titleOptions.replaceChildren(...matches.map(({ link, positions }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dir = "auto";
    button.dataset.reviewDestination = link.href;
    // Use precisely the visible quote used to rank the result. Provider
    // links may contain hidden fragments, line breaks or other controls.
    const { title, lang } = reviewTerms.get(link);
    if (lang) button.lang = lang;
    button.append(resultLabel(title, positions));
    button.addEventListener("click", () => {
      if (availableReviewLinks().includes(link)) focusReviewTitle(link);
      else showTitleOptions();
    });
    return button;
  }));
  titleFeedback.replaceChildren();
  if (browsingTitles) {
    titleFeedback.textContent = "Choose a title to go to its link above.";
    addVietnameseLabel(titleFeedback, "Chọn tiêu đề để đến liên kết tương ứng ở phía trên.");
  } else if (choices.length === 1) {
    titleFeedback.textContent = "Select the matching title to see it above.";
    addVietnameseLabel(titleFeedback, "Chọn tiêu đề bên dưới để xem bài tương ứng ở phía trên.");
  } else if (choices.length) {
    titleFeedback.textContent = `Choose one of the ${choices.length} matching titles below.`;
    addVietnameseLabel(titleFeedback, `Chọn một trong ${choices.length} tiêu đề phù hợp bên dưới.`);
  } else if (query) {
    noReviewMatch();
  }
  if (previous) {
    const index = choices.findIndex(link => link.href === priorHref);
    (titleOptions.children[index] ?? titleQuery).focus({ preventScroll: true });
  }
}
function focusReviewTitle(link) {
  if (!link) return;
  finishReading();
  titleQuery.closest("details").open = false;
  link.focus({ preventScroll: true });
  link.scrollIntoView({ block: "nearest" });
}
widget.querySelector("[data-review-start]").addEventListener("click", () => {
  focusReviewTitle(availableReviewLinks()[0]);
});
// Touch keyboards need an editable target. Use the same in-memory words
// and enabled links as the shortcuts, including after a provider refresh.
function jumpToTitle() {
  const query = titleQuery.value.trim();
  if (!query) return titleQuery.focus();
  const match = titleMatches(query)[0]?.link;
  if (match) return focusReviewTitle(match);
  noReviewMatch();
  titleQuery.focus();
}
firstMatch.addEventListener("click", jumpToTitle);
browseTitles.addEventListener("click", () => {
  // Visitors can look through the provider's titles for spelling clues
  // without losing an unsuccessful search or its Vietnamese accents.
  if (!browsingTitles) previousQuery = titleQuery.value.trim() ? titleQuery.value : "";
  browsingTitles = !browsingTitles;
  titleQuery.value = browsingTitles ? "" : previousQuery;
  showTitleOptions();
  if (!browsingTitles && titleQuery.value) {
    titleQuery.focus();
    titleQuery.select();
  }
});
resetTitle.addEventListener("click", () => {
  selectedTopic = "";
  browsingTitles = false;
  previousQuery = "";
  titleQuery.value = "";
  titleFeedback.replaceChildren();
  showTitleOptions();
  titleQuery.focus();
});
titleQuery.addEventListener("input", event => {
  selectedTopic = "";
  if (event.isComposing) return;
  showTitleOptions();
});
titleQuery.addEventListener("compositionstart", () => { composingTitle = true; });
titleQuery.addEventListener("compositionend", () => {
  composingTitle = false;
  showTitleOptions();
});
titleQuery.addEventListener("keydown", event => {
  if (composingTitle || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (choicesShown.length && ["ArrowDown", "ArrowUp"].includes(event.key)) {
    event.preventDefault();
    const option = event.key === "ArrowDown" ? titleOptions.firstElementChild : titleOptions.lastElementChild;
    option.focus();
    return;
  }
  if (event.key !== "Enter") return;
  event.preventDefault();
  jumpToTitle();
});
titleOptions.addEventListener("keydown", event => {
  if (composingTitle || event.isComposing || event.altKey || event.metaKey || event.shiftKey ||
      (event.ctrlKey && event.key !== "Backspace")) return;
  if (event.key === "/") {
    event.preventDefault();
    titleQuery.focus();
    titleQuery.select();
    return;
  }
  // A visitor can revise a query while moving through the matches.
  // Keep native text editing and IME composition in the search field.
  if (event.key === "Backspace" && titleQuery.value) {
    selectedTopic = "";
    event.preventDefault();
    titleQuery.focus();
    const characters = graphemes
      ? [...graphemes.segment(titleQuery.value)].map(part => part.segment)
      : [...titleQuery.value.normalize("NFC")];
    titleQuery.value = event.ctrlKey
      ? titleQuery.value.trimEnd().replace(/\S+$/u, "")
      : characters.slice(0, -1).join("");
    showTitleOptions();
    return;
  }
  if (["Home", "End", "PageUp", "PageDown"].includes(event.key)) {
    event.preventDefault();
    const first = event.key === "Home" || event.key === "PageUp";
    (first ? titleOptions.firstElementChild : titleOptions.lastElementChild)?.focus();
    return;
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  const next = event.key === "ArrowDown" ? event.target.nextElementSibling : event.target.previousElementSibling;
  (next ?? titleQuery).focus();
});

// Some Vietnamese keyboards deliver the finished syllable in a single event.
// Search only the current list, after composition ends. Never change the focus
// mid-composition or if a provider refresh has removed the original link.
reviewSnippets.addEventListener("compositionend", event => {
  if (!event.data || document.activeElement !== event.target) return;
  const links = availableReviewLinks();
  const index = links.indexOf(event.target);
  if (index < 0) return;
  // Some IMEs commit one word at a time, others commit a fragment or
  // the entire phrase. Keep a matching title selected while it is refined.
  const now = performance.now();
  const text = event.data.normalize("NFC").toLowerCase();
  const others = [...links.slice(index + 1), ...links.slice(0, index)];
  if (inPhrase(now) && typedPrefix !== text) {
    const choices = [event.target, ...others];
    for (const prefix of [typedPrefix + text, typedPrefix.trimEnd() + " " + text]) {
      const match = findPhrase(choices, prefix);
      if (!match) continue;
      typedPrefix = prefix.normalize("NFC");
      lastTypedAt = now;
      match.focus();
      return;
    }
  }
  const next = findPhrase([...others, event.target], text);
  typedPrefix = next ? text : "";
  lastTypedAt = now;
  next?.focus();
});

// Keep the normal Tab order. A guest using a keyboard can also move through
// the live titles without leaving the frame or opening a review.
reviewSnippets.addEventListener("keydown", event => {
  // Option–Backspace edits one word on a Mac or an iPad keyboard.
  const eraseWord = event.key === "Backspace" && (event.ctrlKey !== event.altKey);
  if (event.defaultPrevented || event.isComposing || ((event.altKey || event.ctrlKey) && !eraseWord) ||
      event.metaKey || (event.shiftKey && !/^\p{L}\p{M}*$/u.test(event.key))) return;
  // A refreshed list can remain on screen while the provider retires a
  // row. Do not hand focus back to a disabled or hidden review.
  const links = availableReviewLinks();
  const index = links.indexOf(event.target);
  if (index < 0) return;
  if (event.key === "/" && links.length > 1) {
    event.preventDefault();
    finishReading();
    titleQuery.closest("details").open = true;
    titleQuery.focus();
    titleQuery.select();
    return;
  }
  const next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: links.length - 1,
    PageUp: 0, PageDown: links.length - 1 }[event.key];
  let link = links[next];
  // Left and right stay in the current visual row. A long review can
  // occupy both columns, and the layout can change when fonts arrive.
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    const current = event.target.closest("li").getBoundingClientRect();
    link = links.find(other => {
      const row = other.closest("li").getBoundingClientRect();
      return row.width && Math.abs(row.top - current.top) < 1 &&
        (event.key === "ArrowLeft" ? row.right <= current.left : row.left >= current.right);
    });
  }
  // Match the word breaks in titles such as “S.T Tailor” and “fit/finish”.
  // Space normally scrolls. Only take it as a separator while a matching
  // phrase is being typed, so the same search works with a keyboard or IME.
  const now = performance.now();
  const typing = inPhrase(now);
  // Edit a multiword search without leaving the focused title. Removing
  // a complete grapheme keeps combining Vietnamese marks with their base.
  if (event.key === "Backspace" && typing) {
    if (eraseWord) {
      // Keep the separator so typing the next word still refines the title.
      typedPrefix = typedPrefix.trimEnd().replace(/\S+$/u, "");
    } else {
      const parts = graphemes ? [...graphemes.segment(typedPrefix)].map(p => p.segment) : [...typedPrefix];
      typedPrefix = parts.slice(0, -1).join("");
    }
    lastTypedAt = now;
    event.preventDefault();
    return;
  }
  if ([" ", ".", "/", ",", "-", "–", "—", "‑", "’", "'"].includes(event.key) && typing && !typedPrefix.endsWith(" ") &&
      findPhrase(links, typedPrefix)) {
    typedPrefix += " ";
    lastTypedAt = now;
    event.preventDefault();
    return;
  }
  // Prefer the beginning of a title, then a word inside it. For example,
  // “tay” can find “Đường viền tay áo”. Reuse the visible, normalized text
  // until Tripadvisor replaces it, including during a keyboard search.
  const letter = event.key.normalize("NFC").toLowerCase();
  if (/^[\p{L}\p{N}]\p{M}*$/u.test(letter)) {
    const prefix = typing && typedPrefix !== letter ? (typedPrefix + letter).normalize("NFC") : letter;
    const ordered = [...links.slice(index + 1), ...links.slice(0, index)];
    const continuing = prefix !== letter && findPhrase([event.target, ...ordered], prefix);
    // Retain the last valid phrase on a typo so Backspace can correct it.
    if (typing && !continuing && !findPhrase(ordered, letter) && findPhrase(links, typedPrefix)) {
      typedPrefix = prefix;
      lastTypedAt = now;
      event.preventDefault();
      return;
    }
    link = continuing || findPhrase(ordered, letter);
    typedPrefix = continuing ? prefix : letter;
    lastTypedAt = now;
  } else typedPrefix = "";
  if ((!link || link === event.target) && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End", "PageUp", "PageDown"].includes(event.key)) {
    // A boundary keystroke should not scroll the page behind the frame.
    event.preventDefault();
  }
  if (link && link !== event.target && link.isConnected) {
    event.preventDefault();
    link.focus();
  }
});

// The provider can rebuild its list while a visitor is reading a review
// link. Only restore focus while this document still owns the keyboard.
reviewSnippets.addEventListener("focusin", (event) => {
  const link = event.target.closest(".widSSPBullet a[href]");
  // A refresh may recycle the focused anchor for a different guest. Keep
  // its identity at focus time, before the provider rewrites the href.
  readingLink = link && {
    link,
    reviewId: link.pathname.match(/-r(\d+)\b/)?.[1],
    href: link.href,
    title: visibleReviewTitle(link.closest("li")?.querySelector(".widSSPQuote"))
  };
});
const reviewTerms = new WeakMap();
// Give keyboard users an exit even when the provider replaces or disables
// the link they were reading. Leave standalone previews and IMEs alone.
if (isEmbedded) document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || event.defaultPrevented || event.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  finishReading();
  window.parent.postMessage("st-tailor-tripadvisor-exit", location.origin);
});
function finishReading() {
  typedPrefix = "";
  readingLink = null;
}
window.addEventListener("blur", finishReading);
document.addEventListener("pointerdown", finishReading, true);

function keepReviewPosition(heading, titles) {
  // The vendor can empty the list in one frame and replace it in another.
  // Keep the identity until a replacement arrives or the visitor moves on.
  if (!readingLink || !titles.length || !document.hasFocus()) return;
  const active = document.activeElement;
  if (active !== readingLink.link && active !== document.body) {
    readingLink = null;
    return;
  }
  const { link, reviewId, href, title } = readingLink;
  const sameReview = reviewId
    ? titles.find((row) => row.link && row.reviewId === reviewId)
    : titles.find((row) => row.link === link && row.link.href === href && row.title === title);
  // Reattaching the exact same link can also reset focus to the body.
  if (sameReview?.link === link && active === link) {
    if (sameReview.title !== title) typedPrefix = "";
    readingLink.title = sameReview.title;
    return;
  }
  readingLink = null;
  // Never give a different client's review the focus of the removed link.
  if (!sameReview?.link || sameReview.title !== title) typedPrefix = "";
  (sameReview?.link ?? heading).focus({ preventScroll: true });
}

function addVietnameseLabel(element, translation) {
  if (!element || element.querySelector('[lang="vi"]')) return;
  const vietnamese = document.createElement("span");
  vietnamese.lang = "vi";
  vietnamese.textContent = translation;
  element.append(" ", vietnamese);
}

function shareReviewStatus(force = false) {
  const ready = widget.hasAttribute("data-ready");
  const unavailable = !ready && !hasReviews && providerUnavailable;
  if (!isEmbedded) {
    if (unavailable !== previousUnavailable) {
      previousUnavailable = unavailable;
      if (unavailable) previewStatus.replaceChildren(unavailableNote.content.cloneNode(true));
      else previewStatus.replaceChildren();
    }
    return;
  }
  let height = null;
  if (ready) {
    // The ready widget is intrinsically sized. Measuring it includes the
    // listing fallback and keeps the result independent of the iframe height.
    height = Math.ceil(Math.max(widget.scrollHeight, widget.getBoundingClientRect().height));
    // Newly added Vietnamese labels can start a font request during layout.
    // Keep the outer fallback visible until those labels have settled.
    if (!previousReady && document.fonts?.status === "loading") {
      if (!waitingForReviewFonts) {
        waitingForReviewFonts = true;
        document.fonts.ready.then(() => {
          waitingForReviewFonts = false;
          shareReviewStatus(true);
        });
      }
      return;
    }
  }
  const count = ready ? reviewCount : 0;
  if (!force && ready === previousReady && height === previousHeight && unavailable === previousUnavailable && count === previousCount) return;
  previousReady = ready;
  previousCount = count;
  previousHeight = height;
  previousUnavailable = unavailable;
  window.parent.postMessage({ type: "st-tailor-tripadvisor-status", ready, height, unavailable, count }, location.origin);
}

window.addEventListener("message", (event) => {
  if (event.source === window.parent && event.origin === location.origin && event.data === "st-tailor-tripadvisor-status") shareReviewStatus(true);
});

function checkListing(link) {
  const targetId = link.pathname.match(/-d(\d+)\b/)?.[1];
  const isBrand = link.closest(".widSSPBranding") && link.pathname === "/";
  const isReview = targetId === listingId && /^\/(?:Attraction_Review|ShowUserReviews)-/.test(link.pathname);
  if (link.origin !== listingOrigin || link.username || link.password || !(isBrand || isReview)) {
    link.href = listing;
  }
}

// During refresh Tripadvisor can hide a row or place a temporary title in
// just one hidden span. Inspect the vendor's own visibility hints independently
// of the preview's CSS, which hides the whole feed until a title is ready.
function isSuppressed(node) {
  return node.matches("[hidden], [aria-hidden='true' i], [inert], script, style, template, noscript") ||
    node.style.display === "none" || node.style.contentVisibility === "hidden" ||
    node.style.visibility === "hidden" || node.style.visibility === "collapse";
}

function activeReviewNode(element) {
  for (let node = element; node && node !== widget; node = node.parentElement) {
    if (isSuppressed(node)) return false;
  }
  return Boolean(element);
}

function visibleReviewTitle(quote) {
  if (!activeReviewNode(quote)) return "";
  const content = document.createTreeWalker(quote, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node.nodeType === Node.TEXT_NODE) return NodeFilter.FILTER_ACCEPT;
      if (isSuppressed(node)) return NodeFilter.FILTER_REJECT;
      return node.nodeName === "BR" ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  let title = "";
  while (content.nextNode()) {
    const node = content.currentNode;
    title += node.nodeName === "BR" ? " " : node.data;
  }
  // Use only the text a visitor can read for layout and language detection.
  // Leave the original quotation, punctuation and spelling intact in the DOM.
  return title.normalize("NFC").replace(/[\u200B\u2060\uFEFF]/gu, "").replace(/\s+/gu, " ").trim();
}

const hasReviewText = title => /[\p{L}\p{N}\p{S}]/u.test(title);

// Read each candidate only once per provider update. Keep the cache local so
// reused anchors, language changes and text replacements are seen immediately.
function currentReviewList(readTitle) {
  // The provider can leave an empty list or a complete older edition
  // alongside the next one. Prefer the list a guest is reading, and
  // replace it only after the provider removes its titles or hides it.
  const lists = [...reviewSnippets.querySelectorAll(".widSSPReviews .widSSPBullet")];
  const available = lists.filter(activeReviewNode);
  const populated = available.filter(list => [...list.querySelectorAll(":scope > li .widSSPQuote")]
    .some(quote => hasReviewText(readTitle(quote))));
  // A retired list can retain both focus and its visible text while its
  // links have been disabled. Prefer a replacement with working titles.
  // If the provider supplied plain text only, keep it readable.
  const linked = populated.filter(list => [...list.querySelectorAll(":scope > li .widSSPQuote")]
    .some(quote => {
      const link = quote.closest("a[href]") ?? quote.querySelector("a[href]");
      return link && !disabledReview(link) && activeReviewNode(link) && hasReviewText(readTitle(quote));
    }));
  const choices = linked.length ? linked : populated;
  const selected = choices.find(list => list.contains(document.activeElement)) ??
    choices.at(-1) ?? available[0];
  for (const list of lists) {
    list.toggleAttribute("data-review-inactive", list !== selected);
    if (list !== selected) {
      list.removeAttribute("aria-labelledby");
      list.removeAttribute("aria-describedby");
    }
  }
  const group = selected?.closest(".widSSPReviews");
  for (const reviews of reviewSnippets.querySelectorAll(".widSSPReviews")) {
    reviews.toggleAttribute("data-review-inactive", reviews !== group);
  }
  return selected;
}

// A CJK character occupies roughly two Latin letters. Count joined emoji
// once, and ignore combining marks so a decomposed accent never adds a row.
const graphemes = typeof Intl.Segmenter === "function"
  ? new Intl.Segmenter(undefined, { granularity: "grapheme" }) : null;
function titleMeasure(title) {
  let units = 0;
  for (const part of graphemes ? graphemes.segment(title) : title) {
    const character = part.segment ?? part;
    if (/^[\p{M}\p{Cf}]+$/u.test(character)) continue;
    units += /[\p{Script=Han}\p{Script=Hangul}\p{Script=Katakana}\p{Script=Hiragana}\p{Extended_Pictographic}]/u.test(character) ? 2 : 1;
  }
  return units;
}

// Pair only adjacent short titles. A longer title and any unpaired neighbour
// get their own row. CSS picks the layout for the current iframe width.
function pairReviewTitles(list, titles, limit, attribute, overflowAttribute) {
  list.toggleAttribute(overflowAttribute, titles.some(({ length }) => length > limit));
  for (let index = 0; index < titles.length; index++) {
    const { item, length } = titles[index];
    const next = titles[index + 1];
    const paired = length <= limit && next?.length <= limit;
    item.toggleAttribute(attribute, !paired);
    if (paired) {
      next.item.removeAttribute(attribute);
      index++;
    }
  }
}

// The vendor can populate its anchor attributes in separate asynchronous steps.
function updateWidget() {
  // Tripadvisor uses definition-list tags to lay out its two branding links.
  for (const wrapper of reviewSnippets.querySelectorAll(":is(.widSSPBranding, .widSSPSummary) dl")) {
    if (wrapper.getAttribute("role") !== "presentation") wrapper.setAttribute("role", "presentation");
  }
  const captured = new Map();
  const readTitle = quote => {
    if (!captured.has(quote)) captured.set(quote, visibleReviewTitle(quote));
    return captured.get(quote);
  };
  const reviewList = currentReviewList(readTitle);
  const reviews = reviewList?.closest(".widSSPReviews");
  // Only the active group owns the accessible heading. A provider refresh
  // may retain an inert copy of the previous group with the same ID.
  for (const label of reviewSnippets.querySelectorAll("[data-review-heading]")) {
    if (label.parentElement !== reviews) label.remove();
  }
  const reviewItems = [...(reviewList?.querySelectorAll(":scope > li") ?? [])];
  const titles = [];
  // A refresh can insert the replacement before removing a disabled
  // copy. Show the usable row even when the old link comes first.
  const seenReviewIds = new Set();
  const linkedIds = new Set();
  const candidates = reviewItems.map(item => {
    const quote = item.querySelector(".widSSPQuote");
    const title = readTitle(quote);
    const anchor = quote?.closest("a[href]") ?? quote?.querySelector("a[href]");
    const link = activeReviewNode(anchor) && !disabledReview(anchor) ? anchor : null;
    if (anchor) checkListing(anchor);
    const id = anchor?.pathname.match(/-r(\d+)\b/)?.[1];
    if (link && id && hasReviewText(title)) linkedIds.add(id);
    return { item, quote, title, anchor, link, id };
  });
  for (const { item, quote, title, anchor, link, id } of candidates) {
    // A disabled copy can survive a provider refresh without a replacement.
    // Preserve its readable title once, even if two inactive copies remain.
    const reviewId = id;
    const empty = !hasReviewText(title) || seenReviewIds.has(reviewId) || (!link && linkedIds.has(id));
    if (anchor && (!link || empty)) {
      anchor.removeAttribute("aria-keyshortcuts");
      if (!anchor.hasAttribute("data-review-skipped")) {
        anchor.dataset.reviewSkipped = anchor.getAttribute("tabindex") ?? "";
      }
      if (anchor.tabIndex !== -1) anchor.tabIndex = -1;
    } else if (link?.hasAttribute("data-review-skipped")) {
      if (link.dataset.reviewSkipped) link.setAttribute("tabindex", link.dataset.reviewSkipped);
      else link.removeAttribute("tabindex");
      link.removeAttribute("data-review-skipped");
    }
    // During refresh the same review can have a different slug or a shortened
    // title. Unlinked titles can legitimately match across different clients.
    // Ignore the vendor's temporary ellipses and invisible placeholders, but
    // keep international titles and single-symbol reviews. The provider can
    // mark the list, row, quote or a nested link as hidden during refresh.
    item.toggleAttribute("data-review-empty", empty);
    if (empty) {
      item.removeAttribute("aria-posinset");
      item.removeAttribute("aria-setsize");
    }
    item.toggleAttribute("data-review-linked", Boolean(link && !empty));
    if (!empty) {
      // Keep long titles readable in a half-page frame, including after a
      // provider refresh. Do not shorten or translate guests' own words.
      titles.push({ item, link, reviewId, title, length: titleMeasure(title) });
      if (reviewId) seenReviewIds.add(reviewId);
    }
    if (!quote) continue;
    if (quote.dir !== "auto") quote.dir = "auto";
    if (!quote.lang || quote.hasAttribute("data-guessed-vi")) {
      // A refreshed row can change language. Never override a provider label.
      const labelled = quote.querySelector("[lang]") ?? quote.parentElement.closest("[lang]");
      const vi = (!labelled || labelled === document.documentElement) &&
        /[Ạ-ỹĂăĐđƠơƯư]/u.test(title.normalize("NFC"));
      if (vi && !quote.lang) {
        quote.lang = "vi";
        quote.setAttribute("data-guessed-vi", "");
      } else if (!vi || quote.lang !== "vi") {
        if (quote.lang === "vi") quote.removeAttribute("lang");
        quote.removeAttribute("data-guessed-vi");
      }
    }
    if (link && !empty) {
      const lang = quote.lang || quote.querySelector("[lang]")?.lang || quote.closest("[lang]")?.lang || "";
      reviewTerms.set(link, { ...reviewWords(title), title, lang });
    }
  }
  const visibleReviews = titles.length;
  reviewCount = visibleReviews;
  // Give assistive technology the visible count when the provider leaves
  // unpopulated rows between live reviews or reorders the list.
  titles.forEach(({ item }, index) => {
    item.setAttribute("aria-posinset", String(index + 1));
    item.setAttribute("aria-setsize", String(visibleReviews));
  });
  reviewLinks = titles.map(({ link }) => link).filter(Boolean);
  for (const link of reviewLinks) {
    if (reviewLinks.length > 1) link.setAttribute("aria-keyshortcuts", "ArrowUp ArrowDown ArrowLeft ArrowRight Home End PageUp PageDown /");
    else link.removeAttribute("aria-keyshortcuts");
  }
  const hadReviews = hasReviews;
  hasReviews = visibleReviews > 0;
  if (hasReviews) {
    window.clearTimeout(providerDeadline);
    providerUnavailable = false;
    if (isEmbedded && !hadReviews) previewStatus.replaceChildren();
  } else if (hadReviews) {
    // The provider can replace its review list asynchronously. Give it time
    // to repopulate. About keeps the frame on screen while it owns focus,
    // so a visitor inside it needs a local announcement during this gap.
    if (isEmbedded) previewStatus.replaceChildren(updatingNote.content.cloneNode(true));
    armProviderDeadline();
  }
  // This feed contains titles. Keep the bilingual heading precise even when
  // Tripadvisor supplies its own broader "Recent Traveler Reviews" label.
  for (const providerTitle of reviews?.querySelectorAll(":scope > .widSSPH11:not([data-review-heading])") ?? []) {
    providerTitle.toggleAttribute("hidden", true);
  }
  let reviewTitle = reviews?.querySelector(":scope > [data-review-heading]");
  if (hasReviews && !reviewTitle) {
    reviewTitle = document.createElement(reviews.tagName === "DL" ? "dt" : "div");
    reviewTitle.className = "widSSPH11";
    reviewTitle.setAttribute("data-review-heading", "");
    const heading = document.createElement("h2");
    heading.className = "st-tripadvisor__review-heading";
    heading.id = "st-tripadvisor-recent-reviews";
    heading.tabIndex = -1;
    reviewTitle.append(heading);
    reviews.prepend(reviewTitle);
  }
  const heading = reviewTitle?.querySelector(".st-tripadvisor__review-heading");
  if (heading && heading.dataset.count !== String(visibleReviews)) {
    heading.dataset.count = String(visibleReviews);
    // Count the visible titles only. A standalone number can look like a rating.
    heading.textContent = visibleReviews === 1 ? "One recent review title" : `${visibleReviews} recent review titles`;
    addVietnameseLabel(heading, `${visibleReviews} tiêu đề đánh giá gần đây`);
  }
  reviewTitle?.toggleAttribute("hidden", !hasReviews);
  if (reviewList) {
    pairReviewTitles(reviewList, titles, 44, "data-single-compact", "data-wide-titles");
    pairReviewTitles(reviewList, titles, 72, "data-single-wide", "data-long-titles");
    // Safari can omit a list's role when its visual bullets are suppressed.
    reviewList.setAttribute("role", "list");
    if (hasReviews) reviewList.setAttribute("aria-labelledby", "st-tripadvisor-recent-reviews");
    else reviewList.removeAttribute("aria-labelledby");
    if (reviewLinks.length > 1) reviewList.setAttribute("aria-describedby", "st-review-search-help st-tripadvisor-boundaries");
    else reviewList.removeAttribute("aria-describedby");
  }
  widget.toggleAttribute("data-review-shortcuts", reviewLinks.length > 1);
  updateTopics();
  if (titleQuery.value || browsingTitles) showTitleOptions();
  // Keep the visible bilingual name available to speech input and screen readers.
  const listingSummary = reviewSnippets.querySelector(".widSSPSummary a[href]");
  if (listingSummary) {
    let listingTitle = listingSummary.querySelector(".widSSPH18");
    // The provider nests a definition term inside the link, outside its definition list.
    if (listingTitle?.localName === "dt") {
      const title = document.createElement("div");
      for (const attribute of listingTitle.attributes) title.setAttribute(attribute.name, attribute.value);
      title.append(...listingTitle.childNodes);
      listingTitle.replaceWith(title);
      listingTitle = title;
    }
    if (listingTitle?.textContent.trim()) addVietnameseLabel(listingTitle, "Trang nhà may");
    if (listingSummary.textContent.trim()) {
      if (listingSummary.hasAttribute("aria-label")) listingSummary.removeAttribute("aria-label");
    } else if (listingSummary.getAttribute("aria-label") !== "S.T Tailor on Tripadvisor / S.T Tailor trên Tripadvisor") {
      listingSummary.setAttribute("aria-label", "S.T Tailor on Tripadvisor / S.T Tailor trên Tripadvisor");
    }
  }
  const action = reviewSnippets.querySelector("#allreviews[href]");
  if (action) {
    if (action.href !== listing) action.href = listing;
    if (!action.querySelector('[lang="vi"]')) {
      action.textContent = "Read reviews on Tripadvisor";
      addVietnameseLabel(action, "Đọc đánh giá trên Tripadvisor");
    }
    if (action.hasAttribute("aria-label")) action.removeAttribute("aria-label");
  }
  for (const link of reviewSnippets.querySelectorAll("a")) {
    // Keep only official links and use direct navigation within the sandbox.
    if (link.hasAttribute("onclick")) link.removeAttribute("onclick");
    if (!link.hasAttribute("href")) continue;
    checkListing(link);
    if (link.target !== "_blank") link.target = "_blank";
    if (link.rel !== "nofollow noopener noreferrer") link.rel = "nofollow noopener noreferrer";
    const description = link === listingSummary || link.href === listing ? "st-tripadvisor-listing-context st-tripadvisor-new-tab"
      : link.closest(".widSSPBullet") ? "st-tripadvisor-review-context st-tripadvisor-new-tab"
      : "st-tripadvisor-new-tab";
    if (link.getAttribute("aria-describedby") !== description) {
      link.setAttribute("aria-describedby", description);
    }
    if (link.href === `${listingOrigin}/` && !link.textContent.trim() && !link.hasAttribute("aria-label")) {
      link.setAttribute("aria-label", "Tripadvisor homepage / Trang chủ Tripadvisor");
    }
  }
  const branding = reviewSnippets.querySelector(".widSSPBranding a[href]");
  const logo = branding?.querySelector("img.logo");
  if (logo && !logo.getAttribute("alt")?.trim()) logo.alt = "Tripadvisor";
  if (branding && !branding.querySelector(".st-tripadvisor__text-mark")) {
    const textMark = document.createElement("span");
    textMark.className = "st-tripadvisor__text-mark";
    const mark = document.createElement("img");
    mark.decoding = "async";
    mark.src = "/icons/tripadvisor-logomark.svg";
    mark.width = 22;
    mark.height = 14;
    mark.alt = "";
    textMark.append(mark, "Tripadvisor");
    branding.append(textMark);
  }
  // Reviews can arrive even if the provider's separate logo request is delayed or blocked.
  branding?.toggleAttribute("data-logo-ready", Boolean(logo?.complete && logo.naturalWidth));
  // Some responses include a disabled or hidden action. The standalone
  // fallback stays available until a usable official link replaces it.
  let hasProviderAction = action?.href === listing;
  for (let node = action; node && hasProviderAction && node !== widget; node = node.parentElement) {
    hasProviderAction = !isSuppressed(node) && !node.matches("[aria-disabled='true' i]");
  }
  const focused = document.activeElement;
  if ((hasReviews && hasProviderAction && focused === fallback) || (!hasReviews && reviewSnippets.contains(focused))) {
    shareReviewStatus();
    return;
  }
  // A partial provider response can contain genuine quotes without a link to the listing.
  widget.toggleAttribute("data-provider-action", hasProviderAction);
  widget.toggleAttribute("data-ready", hasReviews);
  keepReviewPosition(heading, titles);
  // The vendor's fixed wrapper can gain scroll height without changing its box size.
  shareReviewStatus();
}

function scheduleWidgetUpdate() {
  if (widgetUpdatePending) return;
  widgetUpdatePending = true;
  // The parent keeps the sandboxed frame hidden until it receives this update.
  queueMicrotask(() => {
    widgetUpdatePending = false;
    updateWidget();
  });
}

function showUnavailableNotice() {
  window.clearTimeout(providerDeadline);
  if (!hasReviews) readingLink = null;
  providerUnavailable = true;
  shareReviewStatus();
}

function armProviderDeadline() {
  window.clearTimeout(providerDeadline);
  providerDeadline = window.setTimeout(showUnavailableNotice, 8000);
}

// Recompute the list after a phone restores the page from its back cache.
// The embedded frame may have a different width or a different text size.
window.addEventListener("pageshow", event => {
  if (event.persisted) scheduleWidgetUpdate();
});
widget.addEventListener("focusout", scheduleWidgetUpdate);
reviewSnippets.addEventListener("load", scheduleWidgetUpdate, true);
reviewSnippets.addEventListener("error", scheduleWidgetUpdate, true);
// The official script can load successfully without returning any excerpts.
armProviderDeadline();
new MutationObserver(scheduleWidgetUpdate).observe(reviewSnippets, {
  childList: true,
  characterData: true,
  subtree: true,
  attributeFilter: ["href", "target", "rel", "class", "style", "src", "onclick", "aria-label", "aria-disabled", "hidden", "aria-hidden", "inert", "lang", "dir", "tabindex"],
});
// Observe the entire layout, including the fallback in a partial response.
if (typeof ResizeObserver === "function") new ResizeObserver(() => shareReviewStatus()).observe(widget);
document.fonts?.addEventListener("loadingdone", () => shareReviewStatus());
window.addEventListener("resize", () => shareReviewStatus());
updateWidget();

// Attach the failure handler before requesting the provider. Its script uses
// the iframe's load event, so start it during this deferred initialization.
const provider = document.createElement("script");
provider.async = true;
provider.src = document.querySelector("[data-review-provider]").dataset.reviewProvider;
provider.addEventListener("error", showUnavailableNotice, { once: true });
document.body.append(provider);
