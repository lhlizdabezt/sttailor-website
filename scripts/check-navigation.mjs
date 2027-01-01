import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../src/scripts/site.js", import.meta.url), "utf8");

test("Tripadvisor searches full tailoring phrases in either language and highlights only the matching words", () => {
  const script = readFileSync(new URL("../src/scripts/tripadvisor.js", import.meta.url), "utf8");
  const ranking = script.slice(script.indexOf("function foldReviewWord"), script.indexOf("function resultLabel"));
  const search = runInNewContext(`(query, choices) => {
    ${ranking}
    const reviewTerms = new Map(choices.map(title => [title, reviewWords(title)]));
    return rankReviewTitles(choices, query, true);
  }`);
  assert.deepEqual([...search("duong rap vai", ["A shoulder seam"])[0].positions], [1, 2]);
  assert.deepEqual([...search("shirt pockets", ["Túi áo sơ mi"])[0].positions], [0, 1, 2, 3]);
  assert.equal(search("vải lót lụa".normalize("NFD"), ["Silk lining"]).length, 1);
  assert.equal(search("jacket collars", ["Cổ áo khoác"]).length, 1);
  assert.equal(search("dress shoes", ["Giày tây"]).length, 1);
  assert.equal(search("shirt cuffs", ["Măng sét sơ mi"]).length, 1);
  assert.deepEqual([...search("silk blouses", ["May áo kiểu lụa"])[0].positions], [1, 2, 3]);
  assert.equal(search("thu dam cuoi", ["A bridal fitting"]).length, 1);
  assert.equal(search("thử đậm cưới", ["A bridal fitting"]).length, 0);
  assert.equal(search("trouser pleats", ["Ly quần"]).length, 1);
  assert.equal(search("duong li quan", ["Trouser creases"]).length, 1);
  assert.equal(search("khuy măng sét", ["Shirt cufflinks"]).length, 1);
  assert.equal(search("thu com le", ["Suit fitting"]).length, 1);
  assert.deepEqual([...search("inside pockets", ["Hai túi trong"])[0].positions], [1, 2]);
  assert.equal(search("khoa keo ben suon", ["Side zippers"]).length, 1);
  assert.equal(search("chiều dài tay áo".normalize("NFD"), ["Sleeve length"]).length, 1);
  assert.equal(search("túi trống", ["Inside pocket"]).length, 0);
  const cases = ["Suitcase advice", "Two suits", "Our suit", "Suit"];
  assert.deepEqual(Array.from(search("suit", cases), item => item.link), [cases[3], cases[2], cases[1], cases[0]]);
  assert.deepEqual([...search("dress", ["Dressmakers", "Two dresses"])[0].positions], [1]);
  assert.equal(search("silk shirts", ["Silk shirtsleeves", "Silk shirt"])[0].link, "Silk shirt");
  assert.equal(search("sui", ["Suitcase advice", "A suit"])[0].link, "Suitcase advice");
  const dresses = ["Our wedding dresses", "May đầm cưới", "Váy cưới", "Đầm màu đậm", "Wedding guest dress"];
  assert.deepEqual(Array.from(search("vay cuoi", dresses), item => item.link), [dresses[2], dresses[0], dresses[1]]);
  assert.deepEqual([...search("đầm cưới".normalize("NFD"), dresses)[1].positions], [1, 2]);
  assert.deepEqual([...search("wedding dress", ["May váy cưới đẹp"])[0].positions], [1, 2]);
  assert.equal(search("đậm cưới", dresses).length, 0);
  assert.equal(search("sơ", ["Our silk shirts"]).length, 0);
  assert.equal(search("ao so mi lua", ["Our silk shirts"]).length, 1);
  assert.equal(search("suit fittings", ["Thử vest"]).length, 1);
  assert.equal(search("khan tui nguc", ["A silk pocket square"]).length, 1);
  assert.equal(search("shirt collars", ["Cổ áo sơ mi"]).length, 1);
  assert.equal(search("cuffs", ["Măng sét"]).length, 1);
  assert.equal(search("bow tie", ["Nơ cổ"]).length, 1);
  assert.equal(search("thử đồ", ["Fittings"]).length, 1);
  assert.deepEqual([...search("bespoke suits", ["Bo vest may do"])[0].positions], [1, 2, 3]);
  assert.equal(search("wedding dress", ["Dam cuoi dep"]).length, 0);
  assert.equal(search("dam cuoi", ["Wedding dress", "Wedding"]).length, 0);
  assert.equal(search("đầm cưới", ["Wedding dress", "Wedding"]).length, 1);
  assert.equal(search("shirt fitting", ["Thu ao so mi"]).length, 1);
  assert.equal(search("shirt fitting", ["Thư áo sơ mi"]).length, 0);
  assert.equal(search("thu quan tay", ["Trouser fittings"]).length, 1);
  assert.equal(search("sua ao so mi", ["Shirt alterations"]).length, 1);
  assert.deepEqual([...search("shirt fittings", ["Buổi thử ao sơ mi"])[0].positions], [1, 2, 3, 4]);
  assert.equal(search("shirt fitting", ["Thư ao sơ mi"]).length, 0);
  assert.equal(search("dam cuoi", ["Wedding dress"]).length, 0);
  assert.equal(search("tuxedos", ["May áo tuxedo"]).length, 1);
  assert.equal(search("ao dai", ["Traditional Vietnamese long dress"]).length, 1);
  assert.equal(search("đầm dạ hội", ["Evening dresses"]).length, 1);
  assert.deepEqual([...search("nep ao so mi", ["Two shirt plackets"])[0].positions], [1, 2]);
  assert.equal(search("vietnamese silk", ["Lụa Việt Nam".normalize("NFD")]).length, 1);
  assert.equal(search("vest ba manh", ["A three-piece suit"]).length, 1);
  assert.equal(search("three-piece suit", ["Suit ba mảnh"]).length, 1);
  assert.equal(search("lụa tơ tằm", ["A mulberry silk dress"]).length, 1);
  assert.equal(search("lụa tơ tắm", ["A mulberry silk dress"]).length, 0);
});

test("a double-click on the phone close button stays closed without an opacity transition", () => {
  const menu = navigation(true);
  menu.open();
  for (const detail of [1, 2]) {
    menu.press(0, "mouse");
    menu.open({ detail, pointerType: "mouse", pointerId: 4 });
    assert.equal(menu.classes.has("is-open"), false);
  }
  menu.press(0, "mouse");
  menu.open({ detail: 1, pointerType: "mouse", pointerId: 4 });
  assert.equal(menu.classes.has("is-open"), true);
});

test("a new touch after the close animation can reopen a scrolled landscape menu", () => {
  const menu = navigation(true);
  menu.open();
  menu.nav.scrollTop = 5;
  for (const detail of [1, 2]) {
    menu.press(0, "touch");
    menu.open({ detail, pointerType: "touch", pointerId: 4 });
    assert.equal(menu.classes.has("is-open"), detail === 2);
  }
  assert.equal(menu.nav.scrollTop, 0);
});

test("without native inert, closing removes phone links from the tab order until reopening or resizing", () => {
  const menu = navigation(true);
  const order = () => [menu.link.tabIndex, menu.other.tabIndex];
  assert.deepEqual(order(), [-1, -1]);
  menu.open();
  assert.deepEqual(order(), [0, 0]);
  menu.press();
  menu.open({ detail: 1 });
  assert.deepEqual(order(), [-1, -1]);
  menu.resize(false);
  assert.deepEqual(order(), [0, 0]);
});

test("a delayed keyboard click after rotation leaves the desktop navigation visible", () => {
  const menu = navigation(true);
  menu.open();
  menu.resize(false);
  menu.open({ detail: 0, pointerType: "" });
  assert.equal(menu.classes.has("is-open"), false);
  assert.equal(menu.nav.inert, false);
  menu.resize(true);
  menu.open();
  assert.equal(menu.nav.inert, false);
});

function navigation(mobile, opacity = "0") {
  const listeners = {};
  const classes = new Set();
  const header = new Map();
  const toggle = {
    closest: () => ({
      setAttribute: (name, value) => header.set(name, value),
      removeAttribute: name => header.delete(name)
    }),
    addEventListener: (type, handler) => { listeners[`toggle:${type}`] = handler; },
    setAttribute() {},
    contains: (target) => target === toggle,
    focus() { document.activeElement = toggle; }
  };
  const link = { addEventListener() {}, focus() { document.activeElement = link; } };
  const other = { ...link, focus() { document.activeElement = other; } };
  const nav = {
    toggleAttribute(name, enabled) {
      assert.equal(name, "inert");
      this.inert = enabled;
    },
    querySelectorAll: () => [link, other], contains: (target) => target === link || target === other,
    classList: { contains: (name) => classes.has(name), toggle: (name, on) => on ? classes.add(name) : classes.delete(name) }
  };
  const document = {
    querySelector: (selector) => selector === "[data-nav-toggle]" ? toggle : selector === "[data-site-nav]" ? nav : null,
    querySelectorAll: () => [],
    addEventListener: (type, handler) => { (listeners[type] ??= []).push(handler); },
    body: { classList: { toggle() {} } }
  };
  const viewport = {
    matches: mobile,
    addEventListener(type, handler) { listeners[`viewport:${type}`] = handler; }
  };
  runInNewContext(source, {
    document,
    window: {
      matchMedia: () => viewport, location: { pathname: "/" },
      getComputedStyle: () => ({ opacity }),
      addEventListener(type, handler) { listeners[`window:${type}`] = handler; }
    },
    Element: class Element {}
  });
  return {
    toggle, link, other, classes, nav, header,
    get activeElement() { return document.activeElement; },
    focus: (target) => listeners.focusin.forEach((handler) => handler({ target })),
    open: event => listeners["toggle:click"](event),
    press: (button = 0, pointerType) => listeners["toggle:pointerdown"]({ isPrimary: true, pointerId: 4, button, pointerType }),
    cancel: (pointerId = 4) => listeners["toggle:pointercancel"]({ pointerId }),
    space(type, repeat = false) {
      let prevented = false;
      listeners[`toggle:${type}`]?.({ key: " ", repeat, preventDefault() { prevented = true; } });
      return prevented;
    },
    leave: () => listeners["window:pagehide"](),
    restore: (persisted) => listeners["window:pageshow"]({ persisted }),
    arrow: (key) => listeners.keydown.forEach((handler) => handler({ key, preventDefault() {} })),
    shortcut: (repeat = false) => listeners.keydown.forEach((handler) => handler({ altKey: true, key: "m", repeat, preventDefault() {} })),
    holdEnter() {
      let prevented = false;
      listeners.keydown.forEach(handler => handler({ key: "Enter", target: toggle, repeat: true, preventDefault() { prevented = true; } }));
      return prevented;
    },
    resize(matches, beforeChange) {
      viewport.matches = matches;
      beforeChange?.();
      listeners["viewport:change"]();
    }
  };
}

test("a close tap finishing after focus leaves the menu cannot reopen it", () => {
  const menu = navigation(true);
  menu.open();
  menu.press();
  menu.focus({});
  assert.equal(menu.nav.inert, true);
  menu.open({ detail: 1, pointerId: 4 });
  assert.equal(menu.nav.inert, true);
  assert.equal(menu.classes.has("is-phone"), true);
  menu.open();
  menu.press();
  menu.cancel();
  menu.focus({});
  menu.open({ detail: 1, pointerId: 4 });
  assert.equal(menu.nav.inert, false);
  menu.resize(false);
  assert.equal(menu.classes.has("is-phone"), false);
});

test("touch dismissal survives a compatibility click without a usable pointer ID or count", () => {
  for (const click of [{ detail: 1, pointerId: -1 }, { detail: 1, pointerId: 0 }, { detail: 0, pointerId: 4 }]) {
    const menu = navigation(true);
    menu.open();
    menu.press();
    menu.focus({});
    menu.open(click);
    assert.equal(menu.nav.inert, true);
    menu.open({ detail: 0, pointerId: -1 });
    assert.equal(menu.nav.inert, false);
  }
});

test("a touch on a fading X remains a dismissal without animation or pointer IDs", () => {
  const tap = { detail: 0, pointerId: -1, pointerType: "touch" };
  for (const opacity of ["0.4", "0"]) {
    const menu = navigation(true, opacity);
    menu.press();
    menu.open(tap);
    assert.equal(menu.nav.inert, opacity === "0.4");
    menu.open({ detail: 0, pointerId: -1, pointerType: "" });
    assert.equal(menu.nav.inert, opacity === "0");
  }
});

test("a remapped touch click on the fading close icon cannot open a second panel", () => {
  for (const click of [
    { pointerType: "touch", pointerId: 21, detail: 0 },
    { pointerType: "mouse", pointerId: 1, detail: 1, sourceCapabilities: { firesTouchEvents: true } }
  ]) {
    const menu = navigation(true, "0.35");
    menu.press();
    menu.open(click);
    assert.equal(menu.nav.inert, true);
    menu.open({ detail: 0, pointerId: -1 });
    assert.equal(menu.nav.inert, false);
  }
});

test("a remapped pointer with zero click count retains the close intent after focus leaves", () => {
  const menu = navigation(true);
  menu.open();
  menu.press();
  menu.focus({});
  menu.open({ detail: 0, pointerType: "mouse", pointerId: 52 });
  assert.equal(menu.nav.inert, true);
  menu.open({ detail: 0 });
  assert.equal(menu.nav.inert, false);
});

test("a second compatibility click during dismissal cannot reopen the menu", () => {
  const menu = navigation(true);
  menu.open();
  menu.press();
  menu.open({ pointerType: "touch", pointerId: 4 });
  menu.nav.getAnimations = () => [{ transitionProperty: "opacity", playState: "running" }];
  menu.open({ detail: 1, sourceCapabilities: { firesTouchEvents: true } });
  menu.open({ detail: 0, pointerType: "touch" });
  assert.equal(menu.nav.inert, true);
  menu.open({ detail: 0 });
  assert.equal(menu.nav.inert, false);
  menu.open();
  menu.nav.getAnimations = () => [];
  menu.open({ detail: 1, pointerType: "touch" });
  assert.equal(menu.nav.inert, false);
});

test("a legacy mouse double click stays closed but a new touch can reopen the menu", () => {
  const menu = navigation(true);
  menu.open();
  menu.press(0, "mouse");
  menu.open({ detail: 1 });
  menu.press(0, "mouse");
  menu.open({ detail: 2 });
  assert.equal(menu.nav.inert, true);
  menu.press(0, "touch");
  menu.open({ detail: 2 });
  assert.equal(menu.nav.inert, false);
});

test("a touch press followed by two legacy mouse clicks closes only once", () => {
  const menu = navigation(true);
  menu.open();
  menu.press(0, "touch");
  menu.open({ detail: 1 });
  menu.open({ detail: 1 });
  assert.equal(menu.nav.inert, true);
  menu.press(0, "mouse");
  menu.open({ detail: 1 });
  assert.equal(menu.nav.inert, false);
});

test("a delayed touch-generated mouse click after an instant close requires a new press", () => {
  const menu = navigation(true);
  const touch = { detail: 1, pointerType: "touch", pointerId: 4 };
  const mouse = { detail: 1, pointerType: "mouse", sourceCapabilities: { firesTouchEvents: true } };
  menu.open();
  menu.press();
  menu.open(touch);
  // An instant dismissal can receive another touch click without a press.
  menu.open(touch);
  assert.equal(menu.nav.inert, true);
  menu.open(mouse);
  assert.equal(menu.nav.inert, true);
  menu.open({ detail: 1, pointerType: "mouse" });
  assert.equal(menu.nav.inert, true);
  // A compatibility MouseEvent may have only a click count.
  menu.open({ detail: 1 });
  assert.equal(menu.nav.inert, true);
  menu.press();
  menu.open({ detail: 1, pointerType: "mouse" });
  assert.equal(menu.nav.inert, false);
  menu.press();
  menu.open(touch);
  menu.open({ detail: 0 });
  assert.equal(menu.nav.inert, false);
});

test("a compatibility mouse click with no second pointerdown cannot reverse a visible dismissal", () => {
  const menu = navigation(true);
  const click = { detail: 1, pointerType: "mouse" };
  menu.open();
  menu.press();
  menu.open(click);
  menu.nav.getAnimations = () => [{ transitionProperty: "opacity", playState: "running" }];
  menu.open(click);
  assert.equal(menu.nav.inert, true);
  menu.open({ detail: 0 });
  assert.equal(menu.nav.inert, false);
});

test("a zero-count pen or mouse click during the exit cannot reopen the phone menu", () => {
  for (const pointerType of ["mouse", "pen"]) {
    const menu = navigation(true);
    menu.open();
    menu.press();
    menu.open({ pointerType, detail: 1 });
    menu.nav.getAnimations = () => [{ transitionProperty: "opacity", pending: true }];
    menu.open({ pointerType, detail: 0 });
    assert.equal(menu.nav.inert, true);
    menu.open({ pointerType: "", detail: 0 });
    assert.equal(menu.nav.inert, false);
  }
});

test("a remapped mouse click without device capabilities still closes once", () => {
  const menu = navigation(true);
  menu.open();
  menu.press();
  menu.focus({});
  menu.open({ pointerType: "mouse", pointerId: 1, detail: 1 });
  assert.equal(menu.nav.inert, true);
  menu.press();
  menu.open({ pointerType: "mouse", pointerId: 1, detail: 1 });
  assert.equal(menu.nav.inert, false);
});

test("a compatibility click cannot reopen a menu dismissed by touch or stylus", () => {
  for (const pointerType of ["touch", "pen"]) {
    for (const cancelled of ["before", "after", false]) {
      const menu = navigation(true);
      menu.open();
      menu.press(0, pointerType);
      if (cancelled === "before") {
        menu.cancel();
        menu.focus({});
      } else if (cancelled) {
        menu.focus({});
        menu.cancel();
      } else {
        menu.open({ pointerType, detail: 1 });
      }
      menu.open({ detail: 1 });
      assert.equal(menu.nav.inert, true);
      menu.press(0, pointerType);
      menu.open({ detail: 1 });
      assert.equal(menu.nav.inert, false);
    }
  }
});

test("an interrupted second touch cannot reverse the primary close tap", () => {
  const menu = navigation(true);
  menu.open();
  menu.press();
  menu.cancel(5);
  menu.focus({});
  menu.open({ detail: 1, pointerId: 4 });
  assert.equal(menu.nav.inert, true);
  menu.press();
  menu.open({ detail: 1, pointerId: 4 });
  assert.equal(menu.nav.inert, false);
});

test("a pending close frame guards only the primary activation, never a context click", () => {
  const menu = navigation(true);
  const tap = { detail: 1, pointerId: 4 };
  menu.nav.getAnimations = () => [{ transitionProperty: "opacity", pending: true }];
  menu.press();
  menu.open(tap);
  assert.equal(menu.nav.inert, true);
  menu.press(2);
  menu.nav.getAnimations = () => [];
  menu.open({ detail: 1 });
  assert.equal(menu.nav.inert, false);
});

test("a second tap on the departing X cannot reopen the panel, even when it finishes after the fade", () => {
  const menu = navigation(true);
  const tap = { detail: 1, pointerId: 4 };
  menu.open();
  menu.press();
  menu.open(tap);
  const transition = { transitionProperty: "opacity", playState: "running" };
  menu.nav.getAnimations = () => [transition];
  menu.press();
  transition.playState = "finished";
  menu.open(tap);
  assert.equal(menu.nav.inert, true);
  menu.press();
  menu.open(tap);
  assert.equal(menu.nav.inert, false);
});

test("holding a navigation key cannot reverse a phone menu dismissal", () => {
  const menu = navigation(true);
  menu.shortcut();
  menu.shortcut(true);
  assert.equal(menu.nav.inert, false);
  menu.shortcut();
  menu.shortcut(true);
  assert.equal(menu.nav.inert, true);
  assert.equal(menu.holdEnter(), true);
  assert.equal(navigation(false).holdEnter(), false);
});

test("releasing Space on the phone X after Escape does not reopen the panel", () => {
  const menu = navigation(true);
  menu.toggle.focus();
  menu.open();
  menu.space("keydown");
  menu.arrow("Escape");
  menu.space("keydown", true);
  assert.equal(menu.space("keyup"), true);
  assert.equal(menu.nav.inert, true);
  // Both a fresh press to open and an uninterrupted press to close stay native.
  menu.space("keydown");
  assert.equal(menu.space("keyup"), false);
  menu.open();
  menu.space("keydown");
  assert.equal(menu.space("keyup"), false);
});

test("leaving the enlarged map by keyboard returns to directions without moving focus", () => {
  const listeners = {};
  const children = new Set();
  let large = false;
  let focusCalls = 0;
  const panel = {
    hasAttribute: () => large,
    toggleAttribute: (_, value) => { large = value; },
    removeAttribute: () => { large = false; },
    contains: node => children.has(node),
    addEventListener() {}, querySelector: () => null
  };
  const frame = { closest: () => panel, after() {}, loading: "lazy" };
  children.add(frame);
  const document = {
    querySelector: selector => selector.startsWith(".st-contact-map > iframe") ? frame : null,
    querySelectorAll: () => [],
    createElement() {
      const element = {
        setAttribute() {}, replaceChildren() {}, scrollIntoView() {},
        focus() { focusCalls++; },
        addEventListener(type, handler) { listeners[type] = handler; }
      };
      children.add(element);
      return element;
    },
    addEventListener(type, handler) { if (type === "focusin") listeners[type] = handler; }
  };
  runInNewContext(source, {
    document, navigator: { onLine: true }, location: { hash: "" }, clearTimeout,
    window: { addEventListener() {} }
  });
  listeners.click();
  assert.ok(large);
  listeners.focusin?.({ target: frame, relatedTarget: null });
  assert.ok(large);
  listeners.focusin?.({ target: {}, relatedTarget: null });
  assert.equal(large, false);
  assert.equal(focusCalls, 1);
});

test("leaving during a phone menu fade suppresses transitions until restoration", () => {
  const menu = navigation(true);
  menu.open();
  menu.open();
  menu.leave();
  assert.ok(menu.header.has("data-restoring"));
  menu.restore(true);
  assert.equal(menu.header.has("data-restoring"), false);
  assert.equal(menu.nav.inert, true);
  const desktop = navigation(false);
  desktop.leave();
  assert.equal(desktop.header.has("data-restoring"), false);
});

test("a history entry never freezes the expanded phone menu", () => {
  const menu = navigation(true);
  menu.shortcut();
  assert.equal(menu.activeElement, menu.link);
  menu.leave();
  assert.equal(menu.activeElement, menu.toggle);
  assert.equal(menu.nav.inert, true);
  menu.restore(true);
  assert.equal(menu.classes.has("is-open"), false);
  menu.open();
  assert.equal(menu.nav.inert, false);
});

test("closing from the toggle returns keyboard focus even when a tap did not focus the button", () => {
  const menu = navigation(true);
  menu.open();
  menu.link.focus();
  menu.open();
  assert.equal(menu.activeElement, menu.toggle);
  assert.equal(menu.nav.inert, true);
});

test("closing a scrolled phone menu holds the last frame and reopens at the first link", () => {
  const menu = navigation(true);
  menu.open();
  menu.nav.scrollTop = 124;
  menu.open(); // toggle closed
  assert.equal(menu.nav.inert, true);
  assert.equal(menu.nav.scrollTop, 124);
  menu.open();
  assert.equal(menu.nav.inert, false);
  assert.equal(menu.nav.scrollTop, 0);
});

test("a restored phone menu closes and returns focus only from its links", () => {
  const menu = navigation(true);
  menu.open();
  menu.other.focus();
  menu.restore(false);
  assert.equal(menu.nav.inert, false);
  menu.restore(true);
  assert.equal(menu.nav.inert, true);
  assert.equal(menu.activeElement, menu.toggle);
  const desktop = navigation(false);
  desktop.link.focus();
  desktop.restore(true);
  assert.equal(desktop.activeElement, desktop.link);
});

test("arrow navigation and resizing keep focus on a visible control", () => {
  for (const key of ["ArrowUp", "ArrowDown"]) {
    const menu = navigation(true);
    menu.toggle.focus();
    menu.arrow(key);
    assert.equal(menu.activeElement, key === "ArrowUp" ? menu.other : menu.link);
    assert.equal(menu.nav.inert, false);
    menu.resize(false);
    menu.resize(true);
    assert.equal(menu.activeElement, menu.toggle);
    assert.equal(menu.nav.inert, true);
    menu.resize(false);
    assert.equal(menu.activeElement, menu.link);
  }
});

test("mobile navigation closes only when keyboard focus leaves its controls", () => {
  const menu = navigation(true);
  assert.equal(menu.nav.inert, true);
  menu.open();
  assert.equal(menu.nav.inert, false);
  menu.focus(menu.link);
  assert.equal(menu.classes.has("is-open"), true);
  menu.focus(menu.toggle);
  assert.equal(menu.classes.has("is-open"), true);
  menu.focus({});
  assert.equal(menu.classes.has("is-open"), false);
  assert.equal(menu.nav.inert, true);
});

test("Alt+M focuses the first mobile link and returns focus to the toggle when closing", () => {
  const menu = navigation(true);
  menu.shortcut();
  assert.equal(menu.activeElement, menu.link);
  assert.equal(menu.nav.inert, false);
  menu.shortcut();
  assert.equal(menu.activeElement, menu.toggle);
  assert.equal(menu.nav.inert, true);
});

test("focus movement does not close desktop navigation", () => {
  const menu = navigation(false);
  menu.focus(menu.link);
  menu.focus({});
  assert.equal(menu.nav.inert, false);
  assert.equal(menu.classes.has("is-phone"), false);
  assert.equal(menu.classes.has("is-open"), false);
});

test("a delayed breakpoint event preserves a menu opened at the new width", () => {
  const menu = navigation(false);
  menu.resize(true, menu.open);
  assert.equal(menu.classes.has("is-open"), true);
  assert.equal(menu.nav.inert, false);
});

test("crossing the layout breakpoint resets the menu and keeps desktop links available", () => {
  const menu = navigation(true);
  menu.open();
  menu.resize(false);
  assert.equal(menu.classes.has("is-open"), false);
  assert.equal(menu.nav.inert, false);
  menu.resize(true);
  assert.equal(menu.nav.inert, true);
});

function pageSearch(onIndex = () => {}) {
  let tool;
  const element = { addEventListener() {}, replaceChildren() {}, value: "" };
  const records = [
    ["/dam/", "Red dress", "Đầm đỏ"],
    ["/cham-soc-khach-hang/mang-suit-khi-di-xa/gap-so-mi-le-phuc/", "Packing a pleated dress shirt", "Xếp sơ mi lễ phục có ly vào vali"],
    ["/cham-soc-khach-hang/doi-chieu-thanh-toan/hoan-tien-mot-phan-don-may/", "Checking a partial refund", "Đối chiếu khoản hoàn tiền một phần đơn may"],
    ["/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/chon-moc-treo-ao-khoac/", "Choosing a jacket hanger", "Chọn móc treo áo khoác"],
    ["/dam-navy/", "Dark navy jacket", "Áo khoác xanh đậm"],
    ["/vai/", "Grey cloth", "Vải xám"],
    ["/vai-ao/", "Shirt shoulders", "Vai áo sơ mi"],
    ["/lien-he/", "Contact", "Liên hệ"],
    ["/cam-nang-may-do/phu-kien-cho-suit/", "Accessories for a suit", "Phụ kiện cho suit"],
    ["/cham-soc-khach-hang/bao-van-de-khi-nhan-do/bao-da-giao-nhung-chua-nhan/", "Marked delivered but missing", "Báo đã giao nhưng chưa nhận được hàng"],
    ["/cham-soc-khach-hang/sua-chua-sau-khi-nhan-do/vet-bong-sau-khi-ui/", "Shine after pressing", "Vết bóng sau khi ủi"],
    ["/cham-soc-khach-hang/bao-van-de-khi-nhan-do/doi-chieu-mau-vai/", "Checking colour", "Đối chiếu màu vải"]
  ];
  const anchors = records.map(([pathname, en, vi]) => ({
    pathname, firstChild: { textContent: en }, querySelector: () => ({ textContent: vi })
  }));
  const directory = {
    ...element, closest() { return directory; },
    querySelector(selector) {
      if (!selector.startsWith(".st-paths > a[")) return directory;
      return anchors.find(link => selector === `.st-paths > a[href="${link.pathname}"]`) ?? null;
    },
    querySelectorAll(selector) {
      assert.equal(selector, ".st-paths > a");
      onIndex();
      return anchors;
    }
  };
  const document = {
    querySelector: selector => selector === "[data-directory-finder]" ? directory : null,
    querySelectorAll: () => [], addEventListener() {},
    modelContext: { registerTool(value) { tool = value; } }
  };
  runInNewContext(source, { document, window: { addEventListener() {} } });
  return query => tool.execute({ query });
}

test("pasted links resolve before keyword indexing and repeated searches reuse the index", () => {
  let scans = 0;
  const find = pageSearch(() => scans++);
  for (const value of ["/dam", "/dam/index.html", "https://sttailor.com/dam/index.md?ref=visit#dress"]) {
    assert.equal(find(value).pages[0].vi, "Đầm đỏ");
  }
  assert.equal(scans, 0);
  assert.equal(find("/missing/").total, 0);
  assert.equal(find('/missing"]app/').total, 0);
  assert.equal(find("https://sttailor.com/pressing/index.md").total, 0);
  assert.equal(scans, 0);
  assert.equal(find("missing").total, 1);
  assert.deepEqual(Array.from(find("dress").pages, page => page.en), ["Red dress", "Packing a pleated dress shirt"]);
  assert.equal(scans, 1);
});

test("directory and assistant retain Vietnamese meaning with optional tone marks", () => {
  const find = pageSearch();
  for (const query of ["đầm", "ĐẦM ĐỎ", "đầm đỏ".normalize("NFD"), "red dresses"]) {
    assert.equal(find(query).total, 1);
    assert.equal(find(query).pages[0].vi, "Đầm đỏ");
  }
  assert.equal(find("đậm").pages[0].en, "Dark navy jacket");
  assert.equal(find("đầm đậm").total, 0);
  assert.equal(find("dam").total, 2);
  assert.equal(find("vai").total, 3);
  assert.equal(find("vải").total, 2);
  assert.equal(find("gray").pages[0].vi, "Vải xám");
});

test("directory respects exact paths and bilingual directions and order questions", () => {
  const find = pageSearch();
  for (const query of ["xe buýt", "bản đồ", "public transport", "gio mo cua"]) {
    assert.equal(find(query).pages[0].url, "https://sttailor.com/lien-he/");
  }
  for (const query of ["sai màu vải", "fabric color mismatch", "nhận đồ sai màu"]) {
    assert.equal(find(query).pages[0].vi, "Đối chiếu màu vải");
  }
  assert.equal(find("https://sttailor.com/dam-navy/index.md#detail").total, 1);
  assert.equal(find("/dam/").total, 1);
  assert.ok(find(" ").error);
});

test("the public directory finds accessories, parcel help and pressing advice in either language", () => {
  const find = pageSearch();
  for (const [title, ...queries] of [
    ["Accessories for a suit", "tie bar", "khăn túi ngực", "khuy mang set"],
    ["Marked delivered but missing", "missing parcel", "vận đơn thất lạc", "da giao chua nhan"],
    ["Shine after pressing", "shiny trousers", "bàn là", "vết bóng".normalize("NFD")]
  ]) {
    for (const query of queries) assert.equal(find(query).pages[0]?.en, title, query);
  }
});

test("the directory finds packing, storage and refund guidance by need", () => {
  const find = pageSearch();
  for (const [title, ...queries] of [
    ["Packing a pleated dress shirt", "tuxedo luggage", "mang áo sơ mi đi xa"],
    ["Choosing a jacket hanger", "suit storage", "móc treo vest".normalize("NFD")],
    ["Checking a partial refund", "refund balance", "hoàn tiền một phần", "hoan tien mot phan"]
  ]) {
    for (const query of queries) assert.equal(find(query).pages[0]?.en, title, query);
  }
});

test("a delayed tap on the X after rotation leaves the desktop bar closed and usable", () => {
  const menu = navigation(true);
  menu.open();
  menu.press();
  menu.resize(false);
  menu.open({ detail: 1, pointerType: "touch", pointerId: 4 });
  assert.equal(menu.classes.has("is-open"), false);
  assert.equal(menu.nav.inert, false);
  menu.resize(true);
  assert.equal(menu.nav.inert, true);
  menu.open();
  assert.equal(menu.classes.has("is-open"), true);
});

test("horizontal navigation follows the five-link bar without intercepting vertical scrolling", () => {
  for (const mobile of [false, true]) {
    const menu = navigation(mobile);
    if (mobile) menu.open();
    menu.link.focus();
    menu.arrow("ArrowRight");
    assert.equal(menu.activeElement, menu.other);
    if (!mobile) {
      menu.arrow("ArrowDown");
      assert.equal(menu.activeElement, menu.other);
    }
    menu.arrow("ArrowLeft");
    assert.equal(menu.activeElement, menu.link);
    menu.arrow("End");
    assert.equal(menu.activeElement, menu.other);
    menu.arrow("Home");
    assert.equal(menu.activeElement, menu.link);
  }
});

test("phone menu fades only after opening in the current narrow layout", () => {
  const menu = navigation(false);
  menu.resize(true);
  assert.equal(menu.classes.has("has-opened"), false);
  menu.open();
  menu.open();
  assert.equal(menu.nav.inert, true);
  assert.equal(menu.classes.has("has-opened"), true);
  menu.resize(false);
  menu.resize(true);
  assert.equal(menu.classes.has("has-opened"), false);
});
