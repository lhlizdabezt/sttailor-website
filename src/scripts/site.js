const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-site-nav]");
// Keep the native map available without scripts. When a phone loses service
// en route, retain the address and directions. Retry a failed navigation
// when service returns. Native lazy loading still applies offscreen.
const showroomMap = document.querySelector(".st-contact-map > iframe, .st-footer-v7__map-preview > iframe");
if (showroomMap) {
  let notice;
  let interrupted = false;
  let reconnect;
  // A direct link to the pin signals intent. Promote the existing embed
  // without replacing it or losing a zoom level chosen by the visitor.
  function loadPin() {
    if (showroomMap.loading === "eager") return;
    showroomMap.fetchPriority = "auto";
    showroomMap.loading = "eager";
  }
  // Keep the same pin, zoom and pan when enlarging the map. The contact
  // page and the directions links remain independent of fullscreen support.
  const mapPanel = showroomMap.closest("#st-showroom-map");
  if (mapPanel) {
    // Have the street sign ready as visitors read the map. Leave later
    // frames lazy, and keep the native fallback for pages without JS.
    const sign = document.querySelector(".st-showcase--visit img");
    if (sign && "IntersectionObserver" in window && !navigator.connection?.saveData) {
      const nearDirections = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        nearDirections.disconnect();
        sign.fetchPriority = "auto";
        sign.loading = "eager";
      }, { rootMargin: "0px 0px 240px" });
      nearDirections.observe(mapPanel);
    }
    const revealPin = () => {
      // During the first parse Edge may not have resolved :target yet.
      if (location.hash && mapPanel.contains(document.getElementById(location.hash.slice(1)))) loadPin();
    };
    // Start loading on activation, before a long scroll reaches the map.
    // Keep native navigation and the original iframe with scripts disabled.
    for (const jump of document.querySelectorAll('a[href^="#st-showroom-"]')) {
      if (!mapPanel.contains(document.getElementById(jump.hash.slice(1)))) continue;
      // Give the existing map a head start when a visitor chooses the
      // address by touch or keyboard. A passive press never traps scrolling.
      jump.addEventListener("pointerdown", loadPin, { once: true, passive: true });
      jump.addEventListener("focus", loadPin, { once: true });
      jump.addEventListener("click", loadPin, { once: true });
    }
    // Keyboard traversal and restored history entries can arrive at the
    // pin without a click or a change to the fragment.
    mapPanel.addEventListener("focusin", loadPin, { once: true });
    window.addEventListener("pageshow", revealPin);
    window.addEventListener("hashchange", revealPin);
    revealPin();
    const button = document.createElement("button");
    button.type = "button";
    button.className = "st-map-size";
    button.setAttribute("aria-controls", mapPanel.id);
    const vi = document.createElement("span");
    vi.lang = "vi";
    let expanded = false;
    function syncMapSize() {
      const active = document.fullscreenElement === mapPanel || mapPanel.hasAttribute("data-enlarged");
      button.setAttribute("aria-expanded", String(active));
      button.title = active ? "Return to directions · Thu nhỏ bản đồ" : "Enlarge map · Phóng to bản đồ";
      vi.textContent = active ? "Thu nhỏ bản đồ" : "Phóng to bản đồ";
      button.replaceChildren(active ? "Return to directions" : "Enlarge map", vi);
      if (expanded !== active) button.focus({ preventScroll: true });
      expanded = active;
    }
    function resizeInPlace(large) {
      mapPanel.toggleAttribute("data-enlarged", large);
      syncMapSize();
      // The iframe keeps its pan and zoom. Keep the return button visible.
      button.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
    // Leave the frame and its zoom intact. The destination, rather than
    // the resize button, should retain focus when leaving directions.
    function collapseMap() {
      if (!mapPanel.hasAttribute("data-enlarged")) return;
      mapPanel.removeAttribute("data-enlarged");
      expanded = false;
      syncMapSize();
    }
    mapPanel.querySelector(".st-contact-map__skip")?.addEventListener("click", collapseMap);
    let resizing = false;
    button.addEventListener("click", async () => {
      // A second tap while the native fullscreen prompt settles must
      // never enlarge the panel again in the fallback layout.
      if (resizing) return;
      loadPin();
      if (mapPanel.hasAttribute("data-enlarged")) return resizeInPlace(false);
      const closing = document.fullscreenElement === mapPanel;
      if (!closing && (!document.fullscreenEnabled || !mapPanel.requestFullscreen)) return resizeInPlace(true);
      resizing = true;
      try {
        if (closing) await document.exitFullscreen();
        else await mapPanel.requestFullscreen();
      } catch {
        if (!closing && !document.fullscreenElement) resizeInPlace(true);
        else syncMapSize();
      } finally {
        resizing = false;
      }
    });
    // A visitor may use Back or follow an anchor while the in-page
    // map is enlarged. Preserve the selected zoom and let the destination
    // receive focus and scroll into view without the panel covering it.
    window.addEventListener("hashchange", () => {
      if (!mapPanel.hasAttribute("data-enlarged")) return;
      const target = document.getElementById(location.hash.slice(1));
      if (target && mapPanel.contains(target)) return;
      collapseMap();
      target?.scrollIntoView({ block: "start" });
    });
    mapPanel.addEventListener("keydown", event => {
      if (event.key !== "Escape" || event.isComposing || !mapPanel.hasAttribute("data-enlarged")) return;
      event.preventDefault();
      resizeInPlace(false);
    });
    syncMapSize();
    showroomMap.after(button);
    document.addEventListener("fullscreenchange", syncMapSize);
    // Focus leaving a cross-origin frame can have no relatedTarget.
    // Observe its destination so the map stays open while exploring it.
    document.addEventListener("focusin", event => {
      if (expanded && !mapPanel.contains(event.target)) collapseMap();
    });
    window.addEventListener("pagehide", collapseMap);
  }
  function mapConnection() {
    clearTimeout(reconnect);
    if (!navigator.onLine) {
      interrupted = true;
      if (!notice) {
        notice = document.createElement("div");
        notice.className = "st-map-connection";
        notice.setAttribute("role", "status");
        const vi = document.createElement("span");
        vi.lang = "vi";
        vi.textContent = "Bạn đang ngoại tuyến. Nhà may ở lầu 1, số 258 Lê Thánh Tôn, phường Tân Định, TP. Hồ Chí Minh. Tìm biển hiệu hình áo ghi lê rồi đi theo cầu thang gỗ phía trong.";
        notice.append("Offline. Find us on the 1st Floor, 258 Le Thanh Ton, Tan Dinh Ward, Ho Chi Minh City. Look for the waistcoat sign and take the wooden stairs inside.", vi);
        showroomMap.after(notice);
      }
      return;
    }
    notice?.remove();
    notice = null;
    if (!interrupted || document.hidden) return;
    // Keep an existing map in place while a phone is in the background.
    // Reconnect once when the visitor returns, even after several changes.
    // A phone may switch between Wi-Fi and mobile data more than once
    // before a connection settles. Avoid reloading the same map on each event.
    reconnect = setTimeout(() => {
      if (document.hidden || !navigator.onLine) return;
      interrupted = false;
      showroomMap.src = showroomMap.src;
    }, 280);
  }
  window.addEventListener("offline", mapConnection);
  window.addEventListener("online", mapConnection);
  window.addEventListener("pageshow", mapConnection);
  document.addEventListener("visibilitychange", mapConnection);
  mapConnection();
}
const showroomClock = document.querySelector("[data-showroom-clock]");
if (showroomClock) {
  // A visitor planning a call from abroad needs the time at the pin.
  // Keep opening hours static, including when the device is offline.
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh", hourCycle: "h23", hour: "2-digit", minute: "2-digit"
  });
  const [open, close] = Array.from(showroomClock.previousElementSibling.querySelectorAll("time"), time => time.dateTime);
  let tick;
  const refreshTime = () => {
    clearTimeout(tick);
    if (document.hidden) return;
    const now = Date.now();
    const local = clock.format(now);
    for (const label of showroomClock.querySelectorAll("[data-local-time]")) label.textContent = local;
    const [en, vi] = local < open ? [`Opens at ${open} today`, `Hôm nay mở cửa lúc ${open}`]
      : local < close ? [`Open until ${close}`, `Mở cửa đến ${close}`]
      : [`Opens tomorrow at ${open}`, `Ngày mai mở cửa lúc ${open}`];
    showroomClock.querySelector("[data-hours-en]").textContent = " · " + en;
    showroomClock.querySelector("[data-hours-vi]").textContent = " · " + vi;
    tick = setTimeout(refreshTime, 60000 - now % 60000);
  };
  document.addEventListener("visibilitychange", refreshTime);
  window.addEventListener("pageshow", refreshTime);
  refreshTime();
}
const copyAddress = document.querySelector(".st-address-copy");
if (copyAddress) {
  const address = document.querySelector("#st-visit-address");
  const pin = document.querySelector("#st-showroom-pin");
  const notice = document.querySelector(".st-address-status");
  const shareAddress = document.querySelector(".st-address-share");
  // The map pin identifies the building. Include the street landmark so a
  // driver can recognise it even if their map uses a different ward name.
  const text = [
    "S.T Tailor",
    ...[...address.querySelectorAll("[lang]")].map(line => line.textContent.trim()),
    "Look for the waistcoat sign at No. 258.",
    "Xin dừng ở số 258, trước biển hiệu hình áo ghi lê.",
    "Inside, take the wooden stairs up one floor to the glass door.",
    "Vào trong, theo cầu thang gỗ lên lầu 1 đến cửa kính.",
    "Entrance photos / Ảnh lối vào · https://sttailor.com/lien-he/loi-vao-nha-may/"
  ].join("\n");
  const place = { title: "S.T Tailor", text, url: pin.href };
  const directions = text + "\n" + pin.href;
  let manualCopy, addressAction = 0;
  copyAddress.hidden = false;
  // Some embedded browsers expose Web Share but reject capability checks.
  // Keep independent actions and the rest of the page working in that case.
  let canSharePin = typeof navigator.share === "function";
  if (canSharePin && typeof navigator.canShare === "function") {
    try {
      canSharePin = navigator.canShare(place);
    } catch {
      canSharePin = false;
    }
  }
  if (canSharePin) {
    shareAddress.hidden = false;
    shareAddress.addEventListener("click", async () => {
      const action = ++addressAction;
      manualCopy?.remove();
      notice.replaceChildren();
      try {
        await navigator.share(place);
      } catch (error) {
        if (action !== addressAction || error.name === "AbortError") return;
        const vi = document.createElement("span");
        vi.lang = "vi";
        vi.textContent = "Bạn có thể sao chép địa chỉ hoặc mở ghim trong Google Maps.";
        notice.replaceChildren("Copy the address or open the pin in Google Maps. ", vi);
      }
    });
  }
  copyAddress.addEventListener("click", async () => {
    const action = ++addressAction;
    const vi = document.createElement("span");
    vi.lang = "vi";
    try {
      await navigator.clipboard.writeText(directions);
      if (action !== addressAction) return;
      manualCopy?.remove();
      vi.textContent = "Đã sao chép địa chỉ và ghim bản đồ.";
      notice.replaceChildren("Address and map pin copied. ", vi);
    } catch {
      // Keep the pin with both addresses when automatic copying is unavailable.
      // A native read-only field also supports the phone's selection menu.
      if (action !== addressAction) return;
      vi.textContent = "Bạn có thể sao chép địa chỉ và liên kết bản đồ trong ô bên dưới.";
      notice.replaceChildren("Copy the address and map link from the field below. ", vi);
      if (!manualCopy) {
        manualCopy = document.createElement("textarea");
        manualCopy.readOnly = true;
        manualCopy.rows = directions.split("\n").length;
        manualCopy.setAttribute("aria-label", "Address and map link / Địa chỉ và liên kết bản đồ");
        manualCopy.value = directions;
      }
      notice.after(manualCopy);
      if (document.activeElement === copyAddress) {
        manualCopy.focus();
        manualCopy.select();
        manualCopy.scrollTop = 0;
      }
    }
  });
}
const directoryFinder = document.querySelector("[data-directory-finder]");
if (directoryFinder) {
  const directory = directoryFinder.closest(".st-footer-directory");
  const groups = directory.querySelector("nav.st-footer-directory__groups");
  const input = directoryFinder.querySelector("input");
  const clear = directoryFinder.querySelector("[data-directory-clear]");
  const status = directoryFinder.querySelector("[role='status']");
  const results = directory.querySelector("[data-directory-results]");
  const links = results.querySelector(".st-paths");
  const more = results.querySelector("[data-directory-more]");
  const batchSize = 12;
  const searchable = (text) => text.normalize("NFD").toLowerCase().replace(/\p{M}/gu, "")
    .replaceAll("đ", "d").replace(/[^\p{L}\p{N}]+/gu, " ").trim()
    .replace(/\bgray\b/g, "grey").replace(/\bcolor(s?)\b/g, "colour$1")
    .replace(/\bcuff ?links?\b/g, "cufflink").replace(/\bcavat\b/g, "ca vat")
    .replace(/\b(?:mangset|manchette|mang sec)\b/g, "mang set")
    .replace(/\b(?:pants|slacks)\b/g, "trouser").replace(/\bdresses\b/g, "dress")
    .replace(/\b(suit|jacket|blazer|trouser|shirt|button|lapel|collar|cuff|pocket|sleeve|waistcoat)s\b/g, "$1");
  // A keyboard without tone marks can find both “đầm” and “đậm”. Keep
  // the exact meaning when the visitor has supplied the distinguishing marks.
  const distinctWords = new Set("đầm đậm đỏ đồ đo độ vải cổ có cỡ cờ lá là lụa lót vạt nơ túi".split(" "));
  const spellings = text => text.normalize("NFC").toLowerCase().split(/[^\p{L}]+/u)
    .filter(word => distinctWords.has(word));
  // People often search for a task, not the heading printed on a page.
  // Keep common visit and order questions in the same offline index as paths.
  const directoryHints = {
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/tui-va-duong-xe-con-khau-luoc/": "pockets stitched closed tacking basting thread remove blazer vents mở túi tháo chỉ lược xẻ tà áo vest",
    "/cham-soc-khach-hang/sap-xep-giao-trang-phuc/lo-lan-giao-hang/": "missed delivery redelivery courier hotel checkout parcel collection pickup giao lại lỡ hẹn phát hàng nhận bưu kiện trả phòng khách sạn",
    "/cham-soc-khach-hang/hen-thu-do-qua-tin-nhan/hen-thu-do-khac-mui-gio/": "flight arrival appointment opening hours timezone giờ Việt Nam giờ mở cửa lịch bay",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/chinh-sua-o-noi-ban-song/": "alterations overseas local tailor abroad sửa đồ ở nước ngoài thợ may gần nhà",
    "/cam-nang-may-do/phu-kien-cho-suit/": "suit accessories cufflinks tie clip bar pocket square kẹp cà vạt khăn túi ngực khuy măng sét",
    "/cham-soc-khach-hang/bao-van-de-khi-nhan-do/bao-da-giao-nhung-chua-nhan/": "parcel marked delivered missing tracking reception courier lost package vận đơn thất lạc lễ tân nhận hộ",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/vet-bong-sau-khi-ui/": "shiny suit pressing iron lapel trousers vết bóng bàn là ủi quần tây ve áo",
    "/du-an/mat-tien-nha-may-le-thanh-ton/tu-loi-di-den-cua-phong-thu/": "showroom entrance stairs glass door first floor wooden staircase 258 cầu thang gỗ cửa kính lối lên lầu 1",
    "/du-an/thu-vien-vai/so-mau-lanh-va-am-tren-cuon/": "warm cool colours swatches fabric rolls tông nóng lạnh sổ mẫu cuộn vải",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/lua-bi-rut-soi/": "silk snag pulled thread silk satin loop repair móc sợi xước vải lụa satin bị rút sợi",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/xa-lai-quan-tay/": "lengthen suit pants let down trouser hems turn-ups fold kéo dài xả gấu quần tây lai lật chừa vải",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/len-lai-dam-theu/": "shorten formal dress embroidered hem alteration lên lai váy dạ hội sửa đầm thêu gấu váy",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/sua-khuyet-ao-khoac/": "repair loose buttonhole frayed button thread khuyết nút áo khoác bị rộng bung chỉ tuột khuy",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/nap-tui-ao-bi-venh/": "pocket flap lifts up corner curling suit jacket nắp túi vest bị cong vênh mép",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/mang-set-so-mi-bi-son/": "repair worn shirt cuffs replacement folded edge buttonhole thay sửa cổ tay áo sơ mi bị sờn mép khuyết nút",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/quan-tay-bi-mon-mat-trong-dui/": "repair trouser rubbing thinning cloth reinforcement patch hole vá quần rách vải mỏng cọ xát gia cố đùi trong",
    "/cham-soc-khach-hang/thu-do-khi-ngoi/thu-ao-voi-the-hoi-nghi/": "badge holder clip lanyard delegation day deo the cai dai bieu",
    "/cham-soc-khach-hang/thay-doi-chi-tiet-don-may/doi-lop-lot-va-tui-trong/": "change jacket lining piping pocket depth đổi vải lót đổi màu viền độ sâu bao túi",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/sua-tui-quan-tay/": "hole in pocket trouser repair pocket lining seam keys fix sửa túi rách thủng lót túi quần tây",
    "/cham-soc-khach-hang/thay-doi-chi-tiet-don-may/kiem-tra-chu-theu/": "monogram initials embroidery spelling shirt cuff dấu tiếng Việt thêu tên lên cổ tay áo sơ mi",
    "/cham-soc-khach-hang/bao-van-de-khi-nhan-do/doi-chieu-mau-vai/": "fabric colour mismatch swatch wrong shade nhận đồ sai màu vải khác mẫu",
    "/cham-soc-khach-hang/dat-may-theo-nhom/phan-biet-trang-phuc-khi-ban-giao/": "conference group collection suit bags labels delegates handover nhan doan dai bieu hoi nghi giao nham tui",
    "/cham-soc-khach-hang/dat-may-lam-qua/nguoi-nhan-ve-viet-nam/": "gift short trip family home visit overseas viet kieu qua tang nguoi than ve nuoc tham nha",
    "/dich-vu/trang-phuc-nam/": "menswear men mens suits mens tailoring đồ nam vest nam may đo nam quần áo nam",
    "/dich-vu/trang-phuc-nu/": "womenswear women womens suits ladies tailoring đồ nữ vest nữ may đo nữ quần áo nữ",
    "/du-an/trang-phuc-hoi-nghi/": "asean conference government national meetings hoi nghi dong phuc dai bieu",
    "/du-an/trang-phuc-hoi-nghi/thu-ao-cho-phien-dich-vien-ngon-ngu-ky-hieu/": "sign language interpreter jacket sleeve movement áo phiên dịch viên ngôn ngữ ký hiệu cử động tay",
    "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/chon-vai-suit-di-phong-van/": "job interview suit cloth first job wool vải len mặc đi phỏng vấn xin việc",
    "/san-pham/dam-mau-dao-theu-la/tui-an-trong-duong-suon/": "side seam pocket dress hidden pockets túi sườn đầm túi giấu trong váy",
    "/san-pham/suit-ba-manh-xam-bac/mac-lai-suit-cuoi-khi-di-lam/": "wedding suit office work mặc lại vest cưới đi làm",
    "/du-an/thu-vien-vai/vitale-barberis-canonico-perennial/": "vbc perennial italian suiting wool len Ý vải Ý",
    "/lien-he/": "opening hours open today showroom address phone walking directions bus transit public transport map appointment whatsapp zalo email giờ mở cửa địa chỉ số điện thoại đặt lịch bản đồ xe buýt 258 Lê Thánh Tôn Tân Định",
    "/lien-he/loi-vao-nha-may/": "entrance street front door stairs loi vao cau thang",
    "/trang-phuc/": "wardrobe office shirts work suits cong so so mi dam du tiec dresses skirts áo dài tuxedo gown evening ceremony wedding price quote how much bao nhieu gia may báo giá trang phục",
    "/phuong-thuc-thanh-toan/": "cash vnd credit card debit cards prepaid charge cards visa electron mastercard maestro american express amex jcb unionpay napas discover diners club international rupay qr tien mat the tin dung ghi no tra truoc chuyen khoan",
    "/chinh-sua-trang-phuc/": "tailor repairs resize shorten sleeves sửa đồ sửa quần áo lên lai cắt ngắn tay áo",
    "/cham-soc-khach-hang/doi-chieu-thanh-toan/hoan-tien-mot-phan-don-may/": "partial refund balance credit hoàn tiền một phần số dư",
    "/cham-soc-khach-hang/mang-suit-khi-di-xa/gap-so-mi-le-phuc/": "tuxedo shirt luggage suitcase mang áo sơ mi đi xa",
    "/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/chon-moc-treo-ao-khoac/": "suit hanger jacket storage móc treo vest bảo quản áo khoác",
    "/cham-soc-khach-hang/doi-lich-thu-do/": "reschedule appointment doi lich hen",
    "/quy-trinh-thu-do/": "fittings how long timeline thời gian may thử đồ",
    "/doi-tra-hoan-tien/": "deposit cancellation refund missing item huy don tien coc thieu hang",
    "/chon-vai-may-do/": "fabric selection swatches european wool vitale barberis canonico vbc vải châu Âu may đo",
    "/san-pham/bo-suu-tap-lua-100/": "vietnamese mulberry silk lụa tơ tằm Việt Nam"
  };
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
    if (focusFirst) batch[0]?.focus();

    const shown = links.childElementCount;
    const count = matches.length;
    more.hidden = shown >= count;
    results.hidden = count === 0;

    const translatedStatus = document.createElement("span");
    translatedStatus.lang = "vi";
    if (!count) {
      translatedStatus.textContent = "Bạn thử tìm bằng ít từ hơn hoặc xóa từ khóa để xem tất cả các mục.";
      status.replaceChildren("No pages found. Try fewer words or clear the search to browse all sections. ", translatedStatus);
      return;
    }
    const message = shown < count ? `Showing ${shown} of ${count} pages.` : `${count} ${count === 1 ? "page found" : "pages found"}.`;
    translatedStatus.textContent = shown < count ? `Hiển thị ${shown} trong ${count} trang.` : `Tìm thấy ${count} trang.`;
    status.replaceChildren(message, " ", translatedStatus);
  };

  const readEntry = (item) => ({
    item, path: item.pathname, en: item.firstChild.textContent.trim(),
    vi: item.querySelector("[lang='vi']").textContent.trim()
  });

  // Both the visible finder and browser assistants use the links in this
  // document. Queries never leave the browser or depend on a remote index.
  const findPages = (value) => {
    const path = directoryPath(value);
    // A pasted canonical link (including index.md) needs only one title.
    // Only site slugs are safe to interpolate in the attribute selector.
    if (path) {
      if (!/^\/(?:[a-z0-9-]+\/)*$/.test(path)) return [];
      const target = groups.querySelector(`.st-paths > a[href="${path}"]`);
      return target ? [readEntry(target)] : [];
    }
    const query = searchable(value);
    if (!query) return [];

    pages ??= [...groups.querySelectorAll(".st-paths > a")].map((link) => {
      const entry = readEntry(link);
      const fields = [entry.en, entry.vi, entry.path].map(searchable);
      const hint = directoryHints[entry.path] ?? "";
      if (hint) fields.push(searchable(hint));
      const original = new Set(spellings(entry.vi + " " + hint));
      return { ...entry, fields, original, words: fields.join(" ").split(" ") };
    });
    const matchRank = ({ fields }) => {
      if (fields.includes(query)) return 0;
      if (fields.some((field) => field.startsWith(`${query} `))) return 1;
      if (fields.some((field) => ` ${field} `.includes(` ${query} `))) return 2;
      return 3;
    };
    const terms = [...new Set(query.split(" "))];
    const exactWords = spellings(value);
    // Each hit is ranked once. Within each rank keep the directory order.
    const ranks = [[], [], [], []];
    for (const page of pages) {
      if (!exactWords.every(word => page.original.has(word))) continue;
      if (!terms.every(term => page.words.some(word => word.startsWith(term)))) continue;
      ranks[matchRank(page)].push(page);
    }
    return ranks.flat();
  };

  const updateDirectory = () => {
    const value = input.value.trim();
    const hasQuery = Boolean(directoryPath(value) || searchable(value));
    clear.disabled = input.value.length === 0;
    groups.hidden = hasQuery;
    results.hidden = true;
    links.replaceChildren();
    status.replaceChildren();
    if (!hasQuery) return;
    matches = findPages(value);
    appendDirectoryResults();
  };

  // Do not announce a different result set for every unfinished IME syllable.
  input.addEventListener("input", event => {
    if (!event.isComposing) updateDirectory();
  });
  input.addEventListener("compositionend", updateDirectory);
  // Jump to a result without opening it. Keep IME composition and the
  // browser's native search-field shortcuts available for editing the query.
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.isComposing || event.repeat || event.altKey ||
      event.ctrlKey || event.metaKey || event.shiftKey || results.hidden) return;
    const first = links.querySelector("a");
    if (!first) return;
    event.preventDefault();
    first.focus();
  });
  results.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.isComposing || event.repeat) return;
    event.preventDefault();
    input.focus();
  });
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

  if (typeof document.modelContext?.registerTool === "function") {
    try {
      document.modelContext.registerTool({
        name: "search_st_tailor",
        description: "Find S.T Tailor pages by English or Vietnamese title, visit or payment keywords, URL or path. Vietnamese accents are optional. Returns up to eight bilingual titles and links to HTML and Markdown.",
        inputSchema: {
          type: "object", required: ["query"], additionalProperties: false,
          properties: { query: { type: "string", minLength: 1, maxLength: 300 } }
        },
        execute(input) {
          const value = input?.query;
          if (typeof value !== "string" || !value.trim() || value.length > 300) {
            return { error: "Enter a page title, keywords or a path of up to 300 characters." };
          }
          const found = findPages(value.trim());
          return {
            total: found.length,
            pages: found.slice(0, 8).map(({ en, vi, path }) => ({
              en, vi, url: "https://sttailor.com" + path, markdown: "https://sttailor.com" + path + "index.md"
            })),
            index: "https://sttailor.com/search-index.json"
          };
        },
        annotations: { readOnlyHint: true }
      });
    } catch {
      // An unavailable experimental interface must not interrupt navigation.
    }
  }
}

// Match the native fragment target even after Back and Forward. Leave
// the menu unselected when a visitor arrives without a section link.
const paymentTopics = document.querySelector(".st-payment-topics");
if (paymentTopics) {
  const jumps = paymentTopics.querySelectorAll('a[href^="#"]');
  function syncPaymentTopic() {
    for (const jump of jumps) {
      if (jump.hash === location.hash) jump.setAttribute("aria-current", "location");
      else jump.removeAttribute("aria-current");
    }
  }
  syncPaymentTopic();
  window.addEventListener("hashchange", syncPaymentTopic);
  window.addEventListener("pageshow", syncPaymentTopic);
}

if (toggle && nav) {
  const header = toggle.closest(".st-site-header");
  const links = [...nav.querySelectorAll("a")];
  const mobile = window.matchMedia("(max-width: 980px)");
  const editable = (target) => target instanceof Element && Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
  const isOpen = () => nav.classList.contains("is-open");
  const needsTabGuard = !("inert" in nav);
  let lastLayout;

  const setOpen = (open, returnFocus = false) => {
    // The first switch from desktop to phone must hide the links immediately.
    // Enable the fade only after an actual open in this phone layout.
    if (open || !mobile.matches) nav.classList.toggle("has-opened", open && mobile.matches);
    lastLayout = mobile.matches;
    nav.classList.toggle("is-phone", mobile.matches);
    nav.classList.toggle("is-open", open);
    // Keep the CSS state on older WebKit even when HTMLElement.inert
    // isn't implemented. Never revert to desktop labels during fade-out.
    nav.toggleAttribute("inert", mobile.matches && !open);
    // Older WebKit can still tab into links while visibility fades out.
    // Restore tab order before moving focus on open or resize.
    if (needsTabGuard) {
      for (const link of links) link.tabIndex = mobile.matches && !open ? -1 : 0;
    }
    // A short landscape panel may have been scrolled to its last link.
    // Reset only on entry, keeping the outgoing frame still on close.
    if (open && mobile.matches) nav.scrollTop = 0;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("nav-is-open", open);
    if (returnFocus) toggle.focus({ preventScroll: true });
  };

  // Pressing the X expresses a close action. If a focus or viewport
  // change dismisses the panel before pointerup, don't reopen it on click.
  let closingPointer;
  let directPress = false;
  let dismissedByContact = false;
  // Space activates a native button on release. If Escape dismissed
  // the X while Space was held, its trailing click must not reopen it.
  let closingSpace = false;
  toggle.addEventListener("keydown", event => {
    if (event.key === " " && !event.repeat) closingSpace = isOpen();
  });
  toggle.addEventListener("keyup", event => {
    if (event.key !== " ") return;
    if (closingSpace && !isOpen()) event.preventDefault();
    closingSpace = false;
  });
  const fadingOut = () => mobile.matches && !isOpen() && (
    nav.getAnimations?.().some(animation => animation.transitionProperty === "opacity" &&
      (animation.pending || animation.playState === "running")) ||
    Number(window.getComputedStyle?.(nav).opacity) > 0
  );
  toggle.addEventListener("pointerdown", event => {
    if (!event.isPrimary || (event.button != null && event.button !== 0)) return;
    dismissedByContact = false;
    directPress = event.pointerType === "touch" || event.pointerType === "pen";
    closingPointer = isOpen() || fadingOut() ? event.pointerId : undefined;
  });
  // Cancelling a second touch must not change the first finger's intent.
  toggle.addEventListener("pointercancel", event => {
    if (event.pointerId === closingPointer) {
      // Focus may move before or after a system gesture cancels the X.
      // Ignore a trailing click if the panel has since closed. A new
      // pointerdown or keyboard activation still works immediately.
      if (directPress) dismissedByContact = true;
      closingPointer = undefined;
      directPress = false;
    }
  });
  toggle.addEventListener("click", event => {
    // A compatibility click may omit the original touch ID. Some
    // devices also report zero clicks, but supply the matching touch.
    // A browser may deliver a compatibility mouse click after touch
    // with a new pointer ID. A keyboard activation remains independent.
    const pointer = event?.detail > 0 || Boolean(event?.pointerType) || event?.sourceCapabilities?.firesTouchEvents;
    // A tap can finish after rotation, before the media query callback.
    // Do not apply phone state to the desktop bar.
    if (!mobile.matches) {
      closingPointer = undefined;
      directPress = false;
      return;
    }
    const close = closingPointer !== undefined && (event?.pointerId === closingPointer || pointer);
    closingPointer = undefined;
    // Legacy compatibility MouseEvents can carry only a click count.
    // A new pointerdown resets the guard. Keyboard activation has no count.
    if (dismissedByContact && !isOpen() && pointer) return;
    // Older touch devices can report the first click as a plain MouseEvent.
    // Remember the press that actually closed the panel in that case.
    dismissedByContact = (isOpen() || close) && ((close && directPress) || event?.pointerType === "touch" || event?.pointerType === "pen" || Boolean(event?.sourceCapabilities?.firesTouchEvents));
    const directActivation = directPress || event?.sourceCapabilities?.firesTouchEvents;
    directPress = false;
    // Some mobile browsers send an extra compatibility click with no
    // second pointerdown. Guard only the visible exit, with no timeout
    // on a fresh activation or an assistive keyboard click.
    // With reduced motion there is no fade to absorb the second half of
    // a mouse double-click on X. Keep a completed dismissal closed.
    // Edge counts quick taps as a double-click even with a fresh touch ID.
    // Legacy MouseEvents can omit pointerType. A fresh contact still
    // identifies a deliberate tap when its click count exceeds one.
    const mouseDoubleClick = !directActivation && event?.detail > 1 &&
      (!event.pointerType || event.pointerType === "mouse");
    if (!isOpen() && (close || mouseDoubleClick || (pointer && fadingOut()))) return;
    setOpen(!isOpen(), nav.contains(document.activeElement));
  });
  // Collapse before the browser freezes a history entry. A pageshow-only
  // reset lets the old expanded panel paint briefly on a swipe back.
  window.addEventListener("pagehide", () => {
    // Cancel a fade already running on a closed panel, too. Its last
    // visible frame must not survive a swipe back from the next page.
    closingPointer = undefined;
    dismissedByContact = false;
    directPress = false;
    if (mobile.matches) header.setAttribute("data-restoring", "");
    if (isOpen()) setOpen(false, nav.contains(document.activeElement));
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted && isOpen()) setOpen(false, nav.contains(document.activeElement));
    if (event.persisted) header.removeAttribute("data-restoring");
  });
  // A link can open in a background tab. Keep this page's focus out
  // of the now-inert panel, without disturbing a new focus destination.
  const dismissMenu = () => setOpen(false, mobile.matches && nav.contains(document.activeElement));
  links.forEach(link => link.addEventListener("click", dismissMenu));
  document.addEventListener("click", (event) => {
    if (isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) dismissMenu();
  });

  document.addEventListener("focusin", (event) => {
    if (mobile.matches && isOpen() && !nav.contains(event.target) && !toggle.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    // Holding Enter on the close button can fire another native click.
    // Suppress only auto-repeat, never the next intentional activation.
    if (event.repeat && mobile.matches && event.target === toggle && event.key === "Enter") {
      event.preventDefault();
      return;
    }
    if (event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
        event.key.toLowerCase() === "m" && mobile.matches && !editable(event.target)) {
      event.preventDefault();
      if (event.repeat) return;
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
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
    if (mobile.matches && document.activeElement === toggle && ["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      setOpen(true);
      links.at(event.key === "ArrowDown" ? 0 : -1)?.focus();
      return;
    }
    if (!links.includes(document.activeElement) || (mobile.matches && !isOpen())) return;
    const current = links.indexOf(document.activeElement);
    let next = current;
    if (event.key === "ArrowRight" || (mobile.matches && event.key === "ArrowDown")) next = (current + 1) % links.length;
    else if (event.key === "ArrowLeft" || (mobile.matches && event.key === "ArrowUp")) next = (current - 1 + links.length) % links.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = links.length - 1;
    else return;
    event.preventDefault();
    links[next]?.focus();
  });

  // A tap after a resize can precede delivery of the media query event.
  // Keep a menu that was already opened in the new layout.
  mobile.addEventListener("change", () => {
    if (lastLayout === mobile.matches) return;
    const focused = document.activeElement;
    setOpen(false, mobile.matches && links.includes(focused));
    if (!mobile.matches && focused === toggle) links[0]?.focus();
  });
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
  "/dich-vu/trang-phuc-nam/": "service_menswear",
  "/dich-vu/so-mi-may-do/": "service_shirts",
  "/dich-vu/quan-tay-may-do/": "service_trousers",
  "/dich-vu/ao-khoac-may-do/": "service_jackets",
  "/gallery/": "gallery",
  "/phim-thu-do/": "fitting_film",
  "/trang-phuc/": "wardrobe",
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
const responsivePhoto = 'img[src^="/media/"][srcset]';
const recoverPhoto = (image) => {
  if (!(image instanceof HTMLImageElement) || !image.matches(responsivePhoto)) return;
  const failed = image.currentSrc;
  if (!failed || failed === image.src) return;
  const failedPath = new URL(failed).pathname;
  const alternatives = image.closest("picture")?.querySelectorAll("source[srcset]") ?? [];
  for (const source of alternatives) {
    // Generated candidates have root-relative URLs and a width descriptor.
    if (source.srcset.split(",").some(candidate => candidate.trim().split(/\s+/, 1)[0] === failedPath)) {
      // Preserve art direction when the next source uses the same crop.
      source.remove();
      return;
    }
  }
  image.removeAttribute("srcset");
  image.removeAttribute("sizes");
};
document.addEventListener("error", (event) => recoverPhoto(event.target), { capture: true });
// A failed lead preload can precede execution of this deferred script.
for (const image of document.querySelectorAll(responsivePhoto)) {
  if (image.complete && !image.naturalWidth) recoverPhoto(image);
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
    const closeUps = [...document.querySelectorAll("[data-gallery-close-up]")];
    const steps = preview.querySelector(".st-gallery-steps");
    let position = 0;
    const showDetail = (index) => {
      position = (index + closeUps.length) % closeUps.length;
      const link = closeUps[position];
      steps.querySelector("output").value = `${position + 1} / ${closeUps.length}`;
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
      if (!preview.open) preview.showModal();
      preview.scrollTop = 0;
    };
    closeUps.forEach((link, index) => {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        showDetail(index);
      });
    });
    if (closeUps.length > 1) {
      steps.hidden = false;
      steps.firstElementChild.addEventListener("click", () => showDetail(position - 1));
      steps.lastElementChild.addEventListener("click", () => showDetail(position + 1));
      preview.addEventListener("keydown", (event) => {
        if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        showDetail(position + (event.key === "ArrowLeft" ? -1 : 1));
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
