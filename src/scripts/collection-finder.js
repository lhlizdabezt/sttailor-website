// Only the three collection indexes load this module. Search terms stay here.
const panel = document.querySelector(".st-work-search");
const field = panel.querySelector("input");
const reset = panel.querySelector("[data-clear]");
const more = panel.querySelector("[data-more]");
const status = panel.querySelector("[role=status]");
const list = panel.querySelector("ul");
const batch = 6;
const fold = value => value.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "")
  .replaceAll("đ", "d").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const bilingual = (en, vi) => {
  const translation = document.createElement("span");
  translation.lang = "vi";
  translation.textContent = vi;
  return [en, " ", translation];
};

function record(href, en, vi, details = "") {
  const titles = [fold(en), fold(vi)];
  return { href, en, vi, titles, text: ` ${titles.join(" ")} ${fold(details)}` };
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
  return photos.map(({ url, caption }) => {
    const { pathname, hash } = new URL(url);
    if (!/^\/gallery\/(?:[a-z0-9-]+\/)?$/.test(pathname) || !/^#photo-[a-f0-9]{12}$/.test(hash)) {
      throw new Error("Unknown Gallery destination");
    }
    return record(pathname + hash, caption.en, caption.vi);
  });
}

let collection;
let matches;
let request = 0;

function display(focus = false) {
  const start = list.childElementCount;
  const nodes = matches.slice(start, start + batch).map(({ href, en, vi }) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = href;
    link.append(...bilingual(en, vi));
    item.append(link);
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
  reset.disabled = !field.value;
  list.replaceChildren();
  list.hidden = more.hidden = true;
  status.replaceChildren();
  if (!query) return;
  if (!collection && panel.dataset.photoIndex) {
    status.append(...bilingual("Searching the albums…", "Đang tìm trong các album…"));
  }
  try {
    const items = await (collection ??= loadCollection());
    if (current !== request) return;
    const words = [...new Set(query.split(" "))];
    const rank = ({ titles }) => titles.some(title => title.startsWith(query)) ? 0
      : titles.some(title => title.includes(query)) ? 1 : 2;
    matches = items.filter(item => words.every(word => item.text.includes(" " + word)));
    matches.sort((a, b) => rank(a) - rank(b));
    display();
  } catch {
    collection = undefined;
    if (current === request) {
      status.replaceChildren(...bilingual("Search is unavailable. Browse the collections below.",
        "Chưa thể tìm kiếm. Bạn có thể xem từng bộ ảnh bên dưới."));
    }
  }
}

field.addEventListener("input", update);
reset.addEventListener("click", () => {
  field.value = "";
  field.focus();
  update();
});
more.addEventListener("click", () => display(true));
window.addEventListener("pageshow", event => {
  if (!event.persisted && field.value) update();
});
panel.hidden = false;
