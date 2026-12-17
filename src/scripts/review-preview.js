const tripadvisorEmbed = document.querySelector(".st-tripadvisor__embed");
let reviewFrame = tripadvisorEmbed?.querySelector("iframe");

if (reviewFrame) {
  const fallback = tripadvisorEmbed.querySelector(".st-tripadvisor__embed-link");
  const skipReview = tripadvisorEmbed.querySelector(".st-tripadvisor__skip");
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
  let retryOnReturn = false;
  let pointerOverFallback = false;
  const pressedPointers = new Set();
  let pendingTap;
  let pendingStatus;
  let currentReviewNote;
  let announcedCount;
  const showReviewNote = (note, count = 0) => {
    // Frame resize and load events can report the same status more than once.
    if (note === currentReviewNote && count === announcedCount) return;
    currentReviewNote = note;
    announcedCount = count;
    if (note === loadedNote && count) {
      const vi = document.createElement("span");
      vi.lang = "vi";
      vi.textContent = `Có ${count} tiêu đề đánh giá trong phần xem trước. Nhấn Esc để đến liên kết đọc toàn bộ đánh giá.`;
      const titles = count === 1 ? "review title" : "review titles";
      reviewStatus.replaceChildren(`${count} ${titles} in this preview. Press Escape to reach the full reviews link. `, vi);
    } else if (note) reviewStatus.replaceChildren(note.content.cloneNode(true));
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
    updateReviewVisibility();
  };
  const armReviewDeadline = () => {
    window.clearTimeout(reviewDeadline);
    reviewDeadline = window.setTimeout(showReviewUnavailable, 10000);
  };
  const loadReviewPreview = () => {
    retryOnReturn = false;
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
    const focusFallback = focusOutgoing && !reviewsReady && reviewUnavailable;
    // Preserve focus during passive updates. After a keyboard retry, the
    // skip link lets the visitor enter the preview with Tab or bypass it.
    if (focusOutgoing && !focusPreview && !focusFallback) return;
    // Loading the preview must not swap out a listing link under the pointer.
    if (reviewsReady && (pointerOverFallback || pressedPointers.size || pendingTap) && !focusPreview) return;
    if (focusPreview || focusFallback) tripadvisorEmbed.focus({ preventScroll: true });
    reviewFrame.style.minHeight = reviewsReady ? `${reviewHeight}px` : "";
    tripadvisorEmbed.toggleAttribute("data-reviews-ready", reviewsReady);
    if (focusPreview) skipReview.focus({ preventScroll: true });
    if (focusFallback) fallback.focus({ preventScroll: true });
  };
  fallback.addEventListener("blur", () => { restoreReviewFocus = false; });
  const refreshReviewVisibility = () => requestAnimationFrame(() => {
    if (!pressedPointers.size && !pendingTap && pendingStatus) {
      const { frame, status } = pendingStatus;
      pendingStatus = undefined;
      if (frame === reviewFrame) return applyReviewStatus(status);
    }
    updateReviewVisibility();
  });
  fallback.addEventListener("blur", refreshReviewVisibility);
  fallback.addEventListener("pointerenter", ({ pointerType }) => {
    pointerOverFallback = pointerType === "mouse" || pointerType === "pen";
  });
  // The first finger can land on the direct link while the provider is
  // finishing. Keep that link under the finger until the tap is complete,
  // including on devices that never send hover events.
  fallback.addEventListener("pointerdown", event => pressedPointers.add(event.pointerId));
  const finishTap = () => {
    window.clearTimeout(pendingTap);
    pendingTap = undefined;
    refreshReviewVisibility();
  };
  const releasePress = event => {
    if (!pressedPointers.delete(event.pointerId)) return;
    // Edge can synthesize the activation after the next animation frame.
    // Wait for the click. A long press may end without one.
    if (event.type === "pointerup" && event.pointerType === "touch") {
      window.clearTimeout(pendingTap);
      pendingTap = window.setTimeout(finishTap, 650);
    } else refreshReviewVisibility();
  };
  fallback.addEventListener("click", finishTap);
  window.addEventListener("pointerup", releasePress, true);
  window.addEventListener("pointercancel", releasePress, true);
  window.addEventListener("pagehide", () => {
    pressedPointers.clear();
    window.clearTimeout(pendingTap);
    pendingTap = undefined;
    pointerOverFallback = false;
    pendingStatus = undefined;
  });
  const releasePointer = () => {
    if (!pointerOverFallback) return;
    pointerOverFallback = false;
    refreshReviewVisibility();
  };
  fallback.addEventListener("pointerleave", releasePointer);
  fallback.addEventListener("pointercancel", releasePointer);
  window.addEventListener("message", (event) => {
    if (event.source !== reviewFrame.contentWindow || event.origin !== "null") return;
    const status = event.data;
    if (status === "st-tailor-tripadvisor-exit") {
      // Focus only. Never let an idle frame redirect the visitor or open a tab.
      if (document.activeElement === reviewFrame && document.hasFocus()) {
        document.getElementById("st-tripadvisor-full-reviews")?.focus();
      }
      return;
    }
    if (status?.type !== "st-tailor-tripadvisor-status" || typeof status.ready !== "boolean") return;
    if (status.ready && (!Number.isSafeInteger(status.height) || status.height < 1)) return;
    // Even the status text above the link can move it before touch activation.
    // Keep only the most recent validated response from the current frame.
    if (pressedPointers.size || pendingTap) {
      pendingStatus = { frame: reviewFrame, status };
      if (status.ready || status.unavailable === true) window.clearTimeout(reviewDeadline);
      return;
    }
    pendingStatus = undefined;
    applyReviewStatus(status);
  });
  function applyReviewStatus(status) {
    const wasReady = reviewsReady;
    reviewsReady = status.ready;
    // Allow longer excerpts and enlarged text to reflow without a nested scroll area.
    reviewHeight = reviewsReady ? Math.min(status.height, 3200) : 0;
    if (reviewsReady || status.unavailable === true) {
      if (reviewsReady) retryOnReturn = false;
      window.clearTimeout(reviewDeadline);
      setReviewUnavailable(!reviewsReady);
      if (reviewsReady && reachedReviewPreview) {
        // Count only titles in the current preview, never infer a total rating.
        const count = Number.isSafeInteger(status.count) && status.count > 0 && status.count <= 100 ? status.count : 0;
        showReviewNote(loadedNote, count);
      }
    } else if (wasReady && reachedReviewPreview) {
      showReviewNote(loadingNote);
      armReviewDeadline();
    }
    updateReviewVisibility();
  }
  // The query carries no data and targets the frame's opaque sandbox origin.
  const requestReviewStatus = () => {
    if (reachedReviewPreview) reviewFrame.contentWindow?.postMessage("st-tailor-tripadvisor-status", "*");
  };
  const bindReviewFrame = () => {
    reviewFrame.addEventListener("load", requestReviewStatus);
    // If the embedded document itself fails, keep the permanent listing
    // usable immediately. A superseded frame must never clear a later retry.
    reviewFrame.addEventListener("error", event => {
      if (event.currentTarget === reviewFrame && !reviewsReady && reachedReviewPreview) showReviewUnavailable();
    });
    reviewFrame.addEventListener("blur", refreshReviewVisibility);
  };
  bindReviewFrame();
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) requestReviewStatus();
  });
  const retryReviewPreview = () => {
    if (!reachedReviewPreview || !reviewUnavailable || reviewsReady || navigator.onLine === false) return;
    // A keyboard user may have reached Reload during a connection loss.
    // When connectivity returns, offer the same skip link as a manual retry.
    // Leave focus elsewhere untouched, including on the direct listing.
    restoreReviewFocus = document.activeElement === retryButton;
    setReviewUnavailable(false);
    loadReviewPreview();
  };
  retryButton.addEventListener("click", retryReviewPreview);
  window.addEventListener("offline", () => {
    if (reachedReviewPreview && !reviewsReady) showReviewUnavailable();
  });
  // On mobile the connection may recover while the visitor is in Maps.
  // Defer that one automatic retry until the page is visible again. Page
  // switches alone must never restart a failed third-party request.
  const resumeReviewPreview = () => {
    if (retryOnReturn && !document.hidden) retryReviewPreview();
  };
  window.addEventListener("online", () => {
    retryOnReturn = reachedReviewPreview && reviewUnavailable && !reviewsReady;
    resumeReviewPreview();
  });
  document.addEventListener("visibilitychange", resumeReviewPreview);
  window.addEventListener("pageshow", resumeReviewPreview);
  const watchReviewPreview = () => {
    if (reachedReviewPreview) return;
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
    // Zoom or keyboard navigation can bring focus to the fallback before
    // the observer delivers its first entry.
    fallback.addEventListener("focus", watchReviewPreview, { once: true });
  } else {
    watchReviewPreview();
  }
}
