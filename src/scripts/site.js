const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-site-nav]");
const breadcrumbTrail = document.querySelector(".st-breadcrumb__trail--deep");
breadcrumbTrail?.addEventListener("focusin", ({ target }) => {
  if (target.matches("a:focus-visible") && window.matchMedia("(max-width: 600px)").matches) {
    // A partially visible link can receive focus without Edge scrolling the strip.
    target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  }
});
const tripadvisorEmbed = document.querySelector(".st-tripadvisor__embed");
let reviewFrame = tripadvisorEmbed?.querySelector("iframe");

if (reviewFrame) {
  const fallback = tripadvisorEmbed.querySelector(".st-tripadvisor__embed-link");
  const unavailableNote = tripadvisorEmbed.querySelector("[data-review-unavailable]");
  const offlineNote = tripadvisorEmbed.querySelector("[data-review-offline]");
  const loadingNote = tripadvisorEmbed.querySelector("[data-review-loading]");
  const loadedNote = tripadvisorEmbed.querySelector("[data-review-loaded]");
  const reviewStatus = tripadvisorEmbed.querySelector("[role='status']");
  const retryButton = tripadvisorEmbed.querySelector(".st-tripadvisor__retry");
  let reviewsReady = false;
  let reviewHeight = 0;
  let reviewDeadline;
  let reachedReviewPreview = false;
  let reviewUnavailable = false;
  let restoreReviewFocus = false;
  let currentReviewNote;
  const showReviewNote = (note) => {
    // Frame resize and load events can report the same status more than once.
    if (note === currentReviewNote) return;
    currentReviewNote = note;
    if (note) reviewStatus.replaceChildren(note.content.cloneNode(true));
    else reviewStatus.replaceChildren();
  };
  const announceReviewUnavailable = () => {
    const offline = navigator.onLine === false;
    retryButton.hidden = false;
    if (offline) retryButton.setAttribute("aria-disabled", "true");
    else retryButton.removeAttribute("aria-disabled");
    showReviewNote(offline ? offlineNote : unavailableNote);
  };
  const setReviewUnavailable = (unavailable) => {
    if (reviewUnavailable === unavailable) {
      if (unavailable && reachedReviewPreview) announceReviewUnavailable();
      return;
    }
    reviewUnavailable = unavailable;
    tripadvisorEmbed.toggleAttribute("data-reviews-unavailable", unavailable);
    if (unavailable) {
      restoreReviewFocus = false;
      if (reachedReviewPreview) announceReviewUnavailable();
      return;
    }
    if (document.activeElement === retryButton) fallback.focus({ preventScroll: true });
    retryButton.hidden = true;
    showReviewNote();
  };
  const showReviewUnavailable = () => {
    window.clearTimeout(reviewDeadline);
    setReviewUnavailable(true);
  };
  const armReviewDeadline = () => {
    window.clearTimeout(reviewDeadline);
    reviewDeadline = window.setTimeout(showReviewUnavailable, 10000);
  };
  const loadReviewPreview = () => {
    if (navigator.onLine === false) {
      showReviewUnavailable();
      return;
    }
    showReviewNote(loadingNote);
    armReviewDeadline();
    if (reviewFrame.hasAttribute("src")) {
      // A new browsing context prevents a delayed provider response from
      // finishing a later retry or clearing its deadline.
      const nextFrame = reviewFrame.cloneNode(false);
      nextFrame.removeAttribute("src");
      reviewFrame.replaceWith(nextFrame);
      reviewFrame = nextFrame;
      bindReviewFrame();
    }
    // The viewport observer already defers initiation. Let the frame start as
    // soon as that observer fires so browser lazy loading cannot race the timer.
    reviewFrame.loading = "eager";
    reviewFrame.src = reviewFrame.dataset.src;
  };
  const updateReviewVisibility = () => {
    const outgoing = reviewsReady ? fallback : reviewFrame;
    const focusOutgoing = document.activeElement === outgoing;
    const focusPreview = focusOutgoing && reviewsReady && restoreReviewFocus;
    // Preserve a visitor's focus during passive updates. An explicit retry can
    // transfer focus into the title preview that replaces the fallback.
    if (focusOutgoing && !focusPreview) return;
    if (focusPreview) tripadvisorEmbed.focus({ preventScroll: true });
    reviewFrame.style.minHeight = reviewsReady ? `${reviewHeight}px` : "";
    tripadvisorEmbed.toggleAttribute("data-reviews-ready", reviewsReady);
  };
  fallback.addEventListener("blur", () => { restoreReviewFocus = false; });
  const refreshReviewVisibility = () => requestAnimationFrame(updateReviewVisibility);
  fallback.addEventListener("blur", refreshReviewVisibility);
  window.addEventListener("message", (event) => {
    if (event.source !== reviewFrame.contentWindow || event.origin !== "null") return;
    const status = event.data;
    if (status?.type !== "st-tailor-tripadvisor-status" || typeof status.ready !== "boolean") return;
    if (status.ready && (!Number.isSafeInteger(status.height) || status.height < 1)) return;
    const wasReady = reviewsReady;
    reviewsReady = status.ready;
    // Allow longer excerpts and enlarged text to reflow without a nested scroll area.
    reviewHeight = reviewsReady ? Math.min(status.height, 3200) : 0;
    if (reviewsReady || status.unavailable === true) {
      window.clearTimeout(reviewDeadline);
      setReviewUnavailable(!reviewsReady);
      if (reviewsReady && !wasReady && reachedReviewPreview) {
        showReviewNote(loadedNote);
      }
    } else if (wasReady && reachedReviewPreview) {
      showReviewNote(loadingNote);
      armReviewDeadline();
    }
    updateReviewVisibility();
  });
  // The query carries no data and targets the frame's opaque sandbox origin.
  const requestReviewStatus = () => {
    if (reachedReviewPreview) reviewFrame.contentWindow?.postMessage("st-tailor-tripadvisor-status", "*");
  };
  const bindReviewFrame = () => {
    reviewFrame.addEventListener("load", requestReviewStatus);
    reviewFrame.addEventListener("blur", refreshReviewVisibility);
  };
  bindReviewFrame();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) requestReviewStatus();
  });
  const retryReviewPreview = (event) => {
    if (!reachedReviewPreview || !reviewUnavailable || reviewsReady || navigator.onLine === false) return;
    restoreReviewFocus = event.type === "click" && document.activeElement === retryButton;
    setReviewUnavailable(false);
    loadReviewPreview();
  };
  retryButton.addEventListener("click", retryReviewPreview);
  window.addEventListener("offline", () => {
    if (reachedReviewPreview && !reviewsReady) showReviewUnavailable();
  });
  window.addEventListener("online", retryReviewPreview);
  const watchReviewPreview = () => {
    reachedReviewPreview = true;
    loadReviewPreview();
  };
  // Start the review provider shortly before its panel enters view. The direct listing
  // and review links work immediately, including when JavaScript is disabled.
  if (typeof IntersectionObserver === "function") {
    const reviewVisibility = new IntersectionObserver(([entry], observer) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      watchReviewPreview();
    }, { rootMargin: "160px 0px" });
    reviewVisibility.observe(tripadvisorEmbed);
  } else {
    watchReviewPreview();
  }
}

const directoryFinder = document.querySelector("[data-directory-finder]");
if (directoryFinder) {
  const directory = directoryFinder.closest(".st-footer-directory");
  const groups = directory.querySelector("nav.st-footer-directory__groups");
  const input = directoryFinder.querySelector("input");
  const clear = directoryFinder.querySelector("[data-directory-clear]");
  const status = directoryFinder.querySelector("[role='status']");
  const results = directory.querySelector("[data-directory-results]");
  const links = results.querySelector("ul");
  const more = results.querySelector("[data-directory-more]");
  const batchSize = 12;
  const searchable = (text) => text.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "")
    .replaceAll("đ", "d").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  let pages;
  let matches = [];

  const directoryPath = (value) => {
    const site = value.match(/^(?:https?:\/\/)?(?:www\.)?sttailor\.com(?=[/?#]|$)/i);
    if (!site && (!value.startsWith("/") || value.startsWith("//"))) return null;
    const path = value.slice(site?.[0].length ?? 0).split(/[?#]/, 1)[0] || "/";
    try {
      return decodeURIComponent(path).toLowerCase().replace(/\/index\.(?:html?|md)$/i, "/").replace(/\/?$/, "/");
    } catch {
      return null;
    }
  };

  const appendDirectoryResults = (focusFirst = false) => {
    const first = links.childElementCount;
    const batch = matches.slice(first, first + batchSize).map(({ item }) => item.cloneNode(true));
    links.append(...batch);
    if (focusFirst) batch[0]?.querySelector("a").focus();

    const shown = links.childElementCount;
    const count = matches.length;
    more.hidden = shown >= count;
    results.hidden = count === 0;

    const translatedStatus = document.createElement("span");
    translatedStatus.lang = "vi";
    const message = shown < count ? `Showing ${shown} of ${count} pages.` : `${count} ${count === 1 ? "page found" : "pages found"}.`;
    translatedStatus.textContent = shown < count ? `Hiển thị ${shown} trong ${count} trang.` : `Tìm thấy ${count} trang.`;
    status.replaceChildren(message, " ", translatedStatus);
  };

  const updateDirectory = () => {
    const value = input.value.trim();
    const path = directoryPath(value);
    const query = searchable(path ?? value);
    const hasQuery = Boolean(path || query);
    clear.disabled = input.value.length === 0;
    groups.hidden = hasQuery;
    results.hidden = true;
    links.replaceChildren();
    status.replaceChildren();
    if (!hasQuery) return;

    pages ??= [...groups.querySelectorAll("li > a")].map((link) => {
      const fields = [link.firstChild.textContent, link.querySelector("[lang='vi']").textContent, link.pathname].map(searchable);
      return { item: link.parentElement, path: link.pathname, fields, words: fields.join(" ").split(" ") };
    });
    const exactPage = pages.find((page) => page.path === path);
    const matchRank = ({ fields }) => {
      if (fields.includes(query)) return 0;
      if (fields.some((field) => field.startsWith(`${query} `))) return 1;
      if (fields.some((field) => ` ${field} `.includes(` ${query} `))) return 2;
      return 3;
    };
    const terms = query.split(" ");
    matches = exactPage ? [exactPage] : pages.filter(({ words }) =>
      query && terms.every((term) => words.some((word) => word.startsWith(term))));
    matches.sort((left, right) => matchRank(left) - matchRank(right));
    appendDirectoryResults();
  };

  input.addEventListener("input", updateDirectory);
  more.addEventListener("click", () => appendDirectoryResults(true));
  clear.addEventListener("click", () => {
    input.value = "";
    input.focus();
    updateDirectory();
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted && input.value) updateDirectory();
  });
  updateDirectory();
  directoryFinder.hidden = false;
}

if (toggle && nav) {
  const links = [...nav.querySelectorAll("a")];
  const mobile = window.matchMedia("(max-width: 980px)");
  const editable = (target) => target instanceof Element && Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
  const isOpen = () => nav.classList.contains("is-open");

  const setOpen = (open, returnFocus = false) => {
    nav.classList.toggle("is-open", open);
    nav.inert = mobile.matches && !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("nav-is-open", open);
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => setOpen(!isOpen()));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  document.addEventListener("click", (event) => {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });

  document.addEventListener("focusin", (event) => {
    if (mobile.matches && isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey && event.key.toLowerCase() === "m" && mobile.matches && !editable(event.target)) {
      event.preventDefault();
      const opening = !isOpen();
      setOpen(opening, !opening);
      if (opening) links[0]?.focus();
      return;
    }
    if (event.key === "Escape" && isOpen()) {
      event.preventDefault();
      setOpen(false, true);
      return;
    }
    if (!isOpen() || !links.includes(document.activeElement)) return;
    const current = links.indexOf(document.activeElement);
    let next = current;
    if (event.key === "ArrowDown") next = (current + 1) % links.length;
    else if (event.key === "ArrowUp") next = (current - 1 + links.length) % links.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = links.length - 1;
    else return;
    event.preventDefault();
    links[next]?.focus();
  });

  mobile.addEventListener("change", () => setOpen(false));
  setOpen(false);
}

// Measurement is deliberately limited to public interaction context. Never send
// visitor-entered content, email addresses, telephone numbers, or form fields.
const pageTypes = {
  "/": "home",
  "/gioi-thieu/": "about",
  "/dich-vu/": "services",
  "/dich-vu/suit-may-do/": "service_suits",
  "/dich-vu/le-phuc-cuoi/": "service_wedding",
  "/dich-vu/trang-phuc-nu/": "service_womenswear",
  "/dich-vu/so-mi-may-do/": "service_shirts",
  "/dich-vu/quan-tay-may-do/": "service_trousers",
  "/dich-vu/ao-khoac-may-do/": "service_jackets",
  "/gallery/": "gallery",
  "/phim-thu-do/": "fitting_film",
  "/bang-gia/": "pricing",
  "/phuong-thuc-thanh-toan/": "payment",
  "/lien-he/": "contact",
  "/cam-nang-may-do/": "guide_hub",
  "/cam-nang-may-do/buoi-tu-van-dau-tien/": "guide_first_consultation",
  "/cam-nang-may-do/nhan-trang-phuc-may-do/": "guide_garment_collection",
  "/cam-nang-may-do/thu-do-khi-du-lich/": "guide_travel_fittings",
  "/cam-nang-may-do/kiem-tra-phom-suit/": "guide_suit_fit",
  "/cam-nang-may-do/chon-lot-ao-khoac/": "guide_jacket_lining",
  "/cam-nang-may-do/chon-suit-hai-manh-ba-manh/": "guide_suit_pieces",
  "/cam-nang-may-do/chuan-bi-trang-phuc-cuoi/": "guide_wedding_planning",
  "/chon-vai-may-do/": "guide_cloth",
  "/chon-vai-may-do/vai-len-y/": "guide_italian_wool",
  "/chon-vai-may-do/lua-viet-nam/": "guide_vietnamese_silk",
  "/quy-trinh-thu-do/": "guide_fitting",
  "/chinh-sua-trang-phuc/": "guide_alterations",
  "/bao-quan-giat-la/": "guide_care",
  "/cham-soc-khach-hang/": "client_care",
  "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/": "client_aftercare",
  "/cham-soc-khach-hang/doi-lich-thu-do/": "client_reschedule_fitting",
  "/cham-soc-khach-hang/phieu-thu-va-hoa-don/": "client_order_invoice",
  "/cham-soc-khach-hang/tu-van-may-do-tu-xa/": "client_remote_consultation",
  "/cham-soc-khach-hang/thanh-toan-tu-nuoc-ngoai/": "client_international_payment",
  "/san-pham/": "showcase_garments",
  "/du-an/": "showcase_projects",
  "/doi-tra-hoan-tien/": "returns",
  "/chinh-sach-van-chuyen/": "shipping",
  "/dieu-khoan-dieu-kien/": "terms",
  "/chinh-sach-bao-mat/": "privacy"
};
const sectionPageTypes = {
  gallery: "gallery_album",
  "cam-nang-may-do": "guide_article",
  "chon-vai-may-do": "guide_article",
  "cham-soc-khach-hang": "client_care_guide",
  "phuong-thuc-thanh-toan": "payment_guide",
  "dich-vu": "service",
  "san-pham": "showcase_garment",
  "du-an": "showcase_project"
};
// The shared error page has no canonical link. Its URL can still resemble a
// guide or showcase path, so use the published document's canonical path.
const canonicalUrl = document.querySelector('link[rel="canonical"]')?.href;
const canonicalPath = canonicalUrl ? new URL(canonicalUrl).pathname : null;
if (/^\/(?:gallery|san-pham|du-an)\//.test(canonicalPath ?? "")) {
  const archive = document.querySelector(".st-gallery-page, .st-showcase");
  const responsivePhoto = 'img[src^="/media/"][srcset]';
  const recoverPhoto = (image) => {
    if (!(image instanceof HTMLImageElement) || !image.matches(responsivePhoto) || image.currentSrc === image.src) return;
    const failedAvif = image.currentSrc.endsWith(".avif");
    const avifSource = image.closest("picture")?.querySelector('source[type="image/avif"]');
    avifSource?.remove();
    // Step down to responsive WebP first, then let the existing src serve the original.
    if (avifSource && failedAvif) return;
    image.removeAttribute("srcset");
    image.removeAttribute("sizes");
  };
  archive?.addEventListener("error", (event) => recoverPhoto(event.target), { capture: true });
  // A failed lead preload can precede execution of this deferred script.
  for (const image of archive?.querySelectorAll(responsivePhoto) ?? []) {
    if (image.complete && !image.naturalWidth) recoverPhoto(image);
  }
}

if (canonicalPath?.startsWith("/gallery/")) {
  // The hub and previous album can both receive older series links.
  // The matching link also works directly when JavaScript is unavailable.
  const followOldGalleryLink = () => {
    const link = document.getElementById(window.location.hash.slice(1))?.closest("a[data-gallery-legacy]");
    if (!link) return;
    const destination = new URL(link.href);
    destination.search = window.location.search;
    window.location.replace(destination.href);
  };
  followOldGalleryLink();
  window.addEventListener("hashchange", followOldGalleryLink);

  const preview = document.querySelector(".st-gallery-preview");
  if (typeof preview?.showModal === "function") {
    const figure = preview.querySelector("figure");
    const caption = figure.querySelector("figcaption");
    const captionEn = caption.querySelector('[lang="en"]');
    const captionVi = caption.querySelector('[lang="vi"]');
    const original = preview.querySelector("[data-gallery-original]");
    const status = preview.querySelector(".st-gallery-preview__status");
    const errorMessage = preview.querySelector("[data-gallery-preview-error]").content;
    for (const link of document.querySelectorAll("[data-gallery-close-up]")) {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        const { previewAlt, previewWidth, previewHeight, previewSizes, previewSrcset } = link.dataset;
        const image = new Image(Number(previewWidth), Number(previewHeight));
        image.alt = previewAlt;
        image.decoding = "async";
        image.sizes = previewSizes;
        image.addEventListener("error", () => {
          if (!preview.open || !image.isConnected) return;
          if (image.hasAttribute("srcset") && image.currentSrc !== image.src) {
            image.removeAttribute("srcset");
            return;
          }
          image.remove();
          caption.removeAttribute("aria-hidden");
          status.replaceChildren(errorMessage.cloneNode(true));
        });
        image.srcset = previewSrcset;
        image.src = link.href;
        status.replaceChildren();
        caption.setAttribute("aria-hidden", "true");
        [captionEn.textContent, captionVi.textContent] = previewAlt.split(" | ");
        original.href = link.href;
        figure.querySelector("img")?.remove();
        figure.prepend(image);
        preview.showModal();
      });
    }
    preview.addEventListener("close", () => {
      if (!preview.open) figure.querySelector("img")?.remove();
    });
  }
}
const fittingFilmFallback = document.querySelector("video > source[data-film-fallback]");
if (fittingFilmFallback) {
  const film = fittingFilmFallback.parentElement;
  let playbackRequested = false;
  film.addEventListener("play", () => { playbackRequested = true; });
  film.addEventListener("pause", () => {
    if (!film.error) playbackRequested = false;
  });
  // A failure after playback starts needs an explicit switch to the static source.
  film.addEventListener("error", async () => {
    if (film.currentSrc === fittingFilmFallback.src) return;
    const position = film.currentTime;
    const resume = playbackRequested;
    let source = fittingFilmFallback.src;
    if (position > 0) {
      // Static recovery can return the whole film without HTTP range support.
      // A local copy lets the player seek back to the interrupted frame.
      try {
        const response = await fetch(source);
        if (response.ok) source = URL.createObjectURL(await response.blob());
      } catch {
        // The native player can retry the original URL on a transient failure.
      }
    }
    film.preload = "metadata";
    film.src = source;
    film.addEventListener("loadedmetadata", () => {
      if (position > 0 && Number.isFinite(film.duration)) {
        film.currentTime = Math.min(position, film.duration);
      }
    }, { once: true });
    film.load();
    if (resume) film.play().catch(() => {});
  }, { once: true });
}

const canonicalSection = canonicalPath?.split("/", 2)[1];
const pageType = canonicalPath
  ? pageTypes[canonicalPath] ?? sectionPageTypes[canonicalSection] ?? "other"
  : "not_found";

const claritySet = (key, value) => {
  if (typeof window.clarity === "function") window.clarity("set", key, value);
};
const sendEvent = (name, parameters) => {
  if (typeof window.gtag === "function") window.gtag("event", name, parameters);
  if (typeof window.clarity === "function") window.clarity("event", name);
};
const linkPlacement = (link) => {
  if (link.closest("main")) return "main";
  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";
  return "other";
};
const directContactMethod = ({ protocol, hostname, pathname }) => {
  if (protocol === "tel:") return "telephone";
  if (protocol === "mailto:") return "email";
  if (protocol !== "https:") return null;
  if (hostname === "wa.me") return "whatsapp";
  if (hostname === "zalo.me") return "zalo";
  if (hostname === "m.me") return "messenger";
  if (hostname === "www.instagram.com" || hostname === "instagram.com") return "instagram";
  if (hostname === "maps.app.goo.gl" || (hostname === "www.google.com" && pathname.startsWith("/maps/"))) return "maps";
  return null;
};

claritySet("page_type", pageType);
claritySet("site_locale", "vi_en");

document.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  // The footer's FOLLOW links are profile visits; the appointment links are contact intent.
  if (!link || link.closest(".st-footer-v7__social")) return;

  const destination = new URL(link.href);
  const placement = linkPlacement(link);
  const contactMethod = directContactMethod(destination);
  if (contactMethod) {
    sendEvent("contact_click", { contact_method: contactMethod, link_placement: placement, page_type: pageType });
    return;
  }

  const opensConsultation = !destination.hash || destination.hash === "#st-contact-channel-title";
  if (destination.origin === window.location.origin && destination.pathname === "/lien-he/" && opensConsultation) {
    sendEvent("consultation_intent", { link_placement: placement, page_type: pageType });
  }
});
