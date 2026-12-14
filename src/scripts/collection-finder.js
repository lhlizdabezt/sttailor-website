// Only the three collection indexes load this module. Search terms stay here.
const panel = document.querySelector(".st-work-search");
const field = panel.querySelector("input");
const album = panel.querySelector("#st-work-album");
const albumPaths = Array.from(album?.options ?? [], option => option.value).filter(Boolean);
const reset = panel.querySelector("[data-clear]");
const more = panel.querySelector("[data-more]");
const status = panel.querySelector("[role=status]");
const list = panel.querySelector("ul");
const batch = 6;
// Keep original captions for display. Fold common garment names and regional
// spellings on both sides of a search, including the read-only browser tool.
const fold = value => value.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "")
  .replaceAll("đ", "d").replace(/[^\p{L}\p{N}]+/gu, " ").trim()
  .replace(/\bgray\b/g, "grey").replace(/\bcolor/g, "colour").replace(/\bcenter\b/g, "centre")
  .replace(/\bdress forms?\b/g, "mannequin").replace(/\bdress shirts?\b/g, "formal shirt")
  .replace(/\b(?:pants|slacks)\b/g, "trouser").replace(/\bdresses\b/g, "dress")
  .replace(/\b(?:neckties?|ties)\b/g, "tie")
  .replace(/\btie (?:clips?|bars?)\b/g, "tie bar")
  .replace(/\bcuff ?links?\b/g, "cufflink")
  .replace(/\bpocket handkerchiefs?\b/g, "pocket square")
  .replace(/\b(?:wrist ?watch(?:es)?|watches)\b/g, "watch")
  .replace(/\bpocket squares\b/g, "pocket square").replace(/\bbuttonholes\b/g, "buttonhole")
  .replace(/\b(?:mangset|manchette|mang sec|mang set)\b/g, "mang set")
  .replace(/\b(?:dongho|dong ho deo tay)\b/g, "dong ho")
  .replace(/\b(blazer|button|collar|cuff|jacket|lapel|pocket|shirt|sleeve|suit|trouser|tuxedo|waistcoat)s\b/g, "$1")
  .replace(/\bao (?:vet|vest|veston)\b/g, "ao khoac").replace(/\bbo (?:vet|vest|veston)\b/g, "suit")
  .replace(/\bsomi\b/g, "so mi").replace(/\bcavat\b/g, "ca vat")
  .replace(/\b(?:gi le|gile)\b/g, "ghi le").replace(/\bnut\b(?! that\b)/g, "khuy");
const bilingual = (en, vi) => {
  const translation = document.createElement("span");
  translation.lang = "vi";
  translation.textContent = vi;
  return [en, " ", translation];
};

// Keep the original spelling for words whose accents change the subject.
// Plain keyboard input and the synonym rules above still use the folded text.
const distinctWords = new Set("đầm đậm đỏ đồ đo độ vải cổ có cỡ cờ lá là lụa lót vạt nơ túi".split(" "));
const spelling = value => value.normalize("NFC").toLowerCase().split(/[^\p{L}]+/u);

function record(href, en, vi, details = "") {
  const titles = [fold(en), fold(vi)];
  const original = new Set(spelling(vi + " " + details).filter(word => distinctWords.has(word)));
  return { href, en, vi, titles, original, text: ` ${titles.join(" ")} ${fold(details)} ` };
}

async function loadCollection() {
  const index = panel.dataset.photoIndex;
  if (!index) {
    return [...document.querySelectorAll(".st-showcase-card")].map(card => {
      const heading = card.querySelector("h3");
      const link = card.querySelector("a");
      const text = card.querySelector("p");
      return record(link.pathname, heading.firstChild.textContent, heading.querySelector("[lang=vi]").textContent,
        [text.firstChild.textContent, text.querySelector("[lang=vi]").textContent, link.pathname].join(" "));
    });
  }
  // One small text download on demand, never another copy of the images.
  const response = await fetch(index, { credentials: "omit" });
  if (!response.ok) throw new Error("Photo directory unavailable");
  const { photos } = await response.json();
  return photos.map(({ url, caption, showcase }) => {
    const { origin, pathname, hash } = new URL(url);
    if (origin !== "https://sttailor.com" || !/^\/gallery\/(?:[a-z0-9-]+\/)?$/.test(pathname) || !/^#photo-[a-f0-9]{12}$/.test(hash)) {
      throw new Error("Unknown Gallery destination");
    }
    const result = record(pathname + hash, caption.en, caption.vi);
    if (typeof showcase === "string" && /^https:\/\/sttailor\.com\/(?:san-pham|du-an)\/(?:[a-z0-9-]+\/)+$/.test(showcase)) {
      result.showcase = showcase;
    }
    return result;
  });
}

let collection;
let matches;
let request = 0;

// One shared on-demand download. A failed request can be retried by either
// the visible search field or the browser tool without reloading the page.
async function findMatches(value, scope = "") {
  const query = fold(value);
  const exact = spelling(value).filter(word => distinctWords.has(word));
  const items = await (collection ??= loadCollection().catch(error => {
    collection = undefined;
    throw error;
  }));
  // Match common Vietnamese phrases as units. “Xanh lá” must not find
  // “xanh lam”, and an English tie must not match “tiệc” or “tiết”.
  const terms = query.match(/\b(?:xanh la|ca vat|so mi|ghi le|ao khoac|nut that|dong ho|mang set|tui trong|pocket square|inside pocket)\b|\S+/g);
  const words = [...new Set(terms)].map(word =>
    word.includes(" ") || /^(tie|button|khuy|suit|watch|cuff)$/.test(word) ? ` ${word} ` : ` ${word}`);
  const rank = ({ titles }) => titles.some(title => title.startsWith(query)) ? 0
    : titles.some(title => title.includes(query)) ? 1 : 2;
  const results = items.filter(item => (!scope || item.href.startsWith(scope + "#")) &&
    exact.every(word => item.original.has(word)) &&
    words.every(word => item.text.includes(word)));
  return results.sort((a, b) => rank(a) - rank(b));
}

if (panel.dataset.photoIndex && typeof document.modelContext?.registerTool === "function") {
  try {
    document.modelContext.registerTool({
      name: "search_st_tailor_photos",
      description: "Find S.T Tailor photographs by colour, garment or detail in English or Vietnamese. Accents are optional. Returns up to eight bilingual captions, Gallery links and available garment or project pages.",
      inputSchema: {
        type: "object", required: ["query"], additionalProperties: false,
        properties: {
          query: { type: "string", minLength: 1, maxLength: 120 },
          album: { type: "string", enum: albumPaths, description: "Optional Gallery album path." }
        }
      },
      annotations: { readOnlyHint: true },
      async execute(input) {
        const text = input?.query;
        const query = typeof text === "string" && text.length <= 120 && fold(text);
        if (!query) return { error: "Enter photo keywords of up to 120 characters." };
        if (input.album !== undefined && !albumPaths.includes(input.album)) {
          return { error: "Choose a listed Gallery album path." };
        }
        try {
          const found = await findMatches(text, input.album);
          return {
            total: found.length,
            photos: found.slice(0, 8).map(({ en, vi, href, showcase }) => ({
              en, vi, url: "https://sttailor.com" + href, ...(showcase && { showcase })
            }))
          };
        } catch {
          return { error: "Photo search unavailable.", gallery: "https://sttailor.com/gallery/" };
        }
      }
    });
  } catch {
    // Experimental browser support must never interrupt the visible finder.
  }
}

function display(focus = false) {
  const start = list.childElementCount;
  const nodes = matches.slice(start, start + batch).map(({ href, en, vi, showcase }) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = href;
    link.append(...bilingual(en, vi));
    item.append(link);
    if (panel.dataset.photoIndex) {
      link.id = "result-" + href.split("#")[1];
      const story = document.createElement("a");
      story.href = showcase ? new URL(showcase).pathname : href.split("#")[0];
      story.setAttribute("aria-describedby", link.id);
      const action = !showcase ? bilingual("Browse album", "Xem bộ ảnh")
        : showcase.includes("/san-pham/") ? bilingual("View garment", "Xem trang phục") : bilingual("View project", "Xem dự án");
      story.append(...action);
      item.append(story);
    }
    return item;
  });
  list.append(...nodes);
  list.hidden = !matches.length;
  more.hidden = list.childElementCount >= matches.length;
  const count = matches.length;
  const shown = list.childElementCount;
  const message = !count
    ? ["No matches. Try a colour, fabric or garment.", "Không tìm thấy kết quả. Hãy thử tìm theo màu sắc, chất liệu hoặc trang phục."]
    : [`Showing ${shown} of ${count} ${count === 1 ? "result" : "results"}.`, `Hiển thị ${shown} trong số ${count} kết quả.`];
  status.replaceChildren(...bilingual(...message));
  if (focus) nodes[0]?.firstChild.focus();
}

async function update() {
  const current = ++request;
  const query = fold(field.value);
  const scope = album?.value ?? "";
  reset.disabled = !field.value && !scope;
  list.replaceChildren();
  list.hidden = more.hidden = true;
  status.replaceChildren();
  if (!query && !scope) return;
  if (!collection && panel.dataset.photoIndex) {
    status.append(...bilingual("Searching the albums…", "Đang tìm trong các album…"));
  }
  try {
    const found = await findMatches(field.value, scope);
    if (current !== request) return;
    matches = found;
    display();
  } catch {
    if (current === request) {
      status.replaceChildren(...bilingual("Search is unavailable. Browse the collections below.",
        "Chưa thể tìm kiếm. Bạn có thể xem từng bộ ảnh bên dưới."));
    }
  }
}

field.addEventListener("input", update);
album?.addEventListener("change", update);
reset.addEventListener("click", () => {
  field.value = "";
  if (album) album.value = "";
  field.focus();
  update();
});
more.addEventListener("click", () => display(true));
window.addEventListener("pageshow", event => {
  if (!event.persisted && (field.value || album?.value)) update();
});
panel.hidden = false;
