import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { collectionFinder, indexShowcasePhotos } from "./collection-finder.mjs";
import { galleryAlbums } from "../src/gallery-albums.js";
import { showcaseEntries, showcaseHubs, showcaseItemsFor, showcaseThumbnailKey } from "../src/showcase-pages.js";

const source = readFileSync(new URL("../src/scripts/collection-finder.js", import.meta.url), "utf8");
const caption = { en: "Navy jacket at the fitting", vi: "Áo khoác xanh đậm khi thử" };
const url = "https://sttailor.com/gallery/le-phuc/#photo-123456abcdef";

test("each catalogue preserves its sections and separates matching covers across row and section boundaries", () => {
  for (const { route, sections } of showcaseHubs) {
    const items = showcaseItemsFor(route);
    const expected = showcaseEntries.filter(page => page.route.startsWith(route));
    assert.deepEqual(items.map(item => item.route).sort(), expected.map(item => item.route).sort());
    assert.deepEqual(items.map(item => item.section),
      sections.flatMap(({ id }) => expected.filter(item => item.section === id).map(() => id)));
    const lastSeen = new Map();
    for (const [index, item] of items.entries()) {
      const key = showcaseThumbnailKey(item.thumbnail ?? item.image);
      const previous = lastSeen.get(key);
      if (previous !== undefined) {
        assert.ok(index - previous > 6, `Closely repeated covers for ${items[previous].route} and ${item.route}`);
      }
      lastSeen.set(key, index);
    }
  }
});

test("the Gallery recognises tailoring terms without merging different lapel shapes", async () => {
  const captions = ["Notched lapels on a dinner jacket", "Peak lapel on a pinstriped waistcoat"];
  const tool = setup(async () => ({ ok: true, json: async () => ({
    photos: captions.map((en, i) => ({ url: url.replace(/f$/, String(i)), caption: { en, vi: "Ve áo" } }))
  }) }));
  for (const [query, index] of [["notch lapel tux", 0], ["peaked lapels", 1], ["pin stripe gilet", 1]]) {
    const { photos } = await tool.execute({ query });
    assert.equal(photos.length, 1);
    assert.equal(photos[0].url, url.replace(/f$/, String(index)));
  }
});

test("photo lookup associates an approved local original and dimensions with its caption", async () => {
  const image = "https://sttailor.com/media/2026/12/navy-sleeve.webp";
  for (const [src, width, accepted] of [[image, 1200, true], [image, -1, false],
    [image + "?bad", 1200, false], ["https://example.com/media/navy.webp", 1200, false]]) {
    const tool = setup(async () => ({ ok: true, json: async () => ({
      photos: [{ url, caption, image: src, width, height: 1500 }]
    }) }));
    const { photos: [hit] } = await tool.execute({ query: "áo khoác" });
    assert.equal(hit.url, url);
    if (accepted) assert.deepEqual({ ...hit.originalImage }, { url: image, width, height: 1500 });
    else assert.equal(hit.originalImage, undefined);
  }
});

test("photo lookups return only local fingerprinted WebP previews with validated originals", async () => {
  const image = "https://sttailor.com/media/2026/12/navy-sleeve.webp";
  const preview = "https://sttailor.com/media/_responsive/2026/12/navy-sleeve-360-deadbeefcafe.webp";
  for (const thumbnailUrl of [preview, undefined, image, preview + "?query", preview.replace("sttailor.com", "example.com")]) {
    const tool = setup(async () => ({ ok: true, json: async () => ({
      photos: [{ url, caption, image, thumbnailUrl, width: 960, height: 1500 }]
    }) }));
    const { photos: [hit] } = await tool.execute({ query: "áo khoác" });
    assert.equal(hit.thumbnailUrl, thumbnailUrl === preview ? preview : undefined);
    assert.equal(hit.originalImage.url, image);
  }
});

function setup(fetch, registerTool) {
  let tool;
  const panel = {
    dataset: { photoIndex: "/photo-index.json" }, hidden: true,
    querySelector: selector => selector === "#st-work-album"
      ? { options: galleryAlbums.map(({ route }) => ({ value: route })), addEventListener() {} }
      : { addEventListener() {} }
  };
  const document = {
    querySelector: () => panel,
    modelContext: { registerTool: registerTool ?? (value => { tool = value; }) }
  };
  runInNewContext(source, { document, URL, fetch, window: { addEventListener() {} } });
  assert.equal(panel.hidden, false);
  return tool;
}

test("photo searches share a lazy index and return stable bilingual anchors without sending keywords", async () => {
  let reads = 0;
  const tool = setup(async (path, options) => {
    reads++;
    assert.equal(path, "/photo-index.json");
    assert.equal(options.credentials, "omit");
    return { ok: true, json: async () => ({ photos: [{ url, caption }] }) };
  });
  assert.equal(tool.name, "search_st_tailor_photos");
  assert.equal(tool.annotations.readOnlyHint, true);
  for (const query of [null, {}, "    ", "---", "a".repeat(121)]) assert.ok((await tool.execute({ query })).error);
  assert.equal(reads, 0);
  const found = await Promise.all(["ÁO KHOÁC", "ao khoac", "xanh dam", "navy"].map(query => tool.execute({ query })));
  for (const result of found) {
    assert.equal(result.total, 1);
    assert.deepEqual({ ...result.photos[0] }, { ...caption, url });
  }
  assert.equal(reads, 1);
});

test("accessory names find the matching detail without conflating the shirt cuff and cufflinks", async () => {
  const captions = [
    { en: "Dotted tie with a tie bar", vi: "Cà vạt chấm bi có kẹp" },
    { en: "Boxed cufflinks", vi: "Khuy măng sét trong hộp" },
    { en: "Gold pocket square", vi: "Khăn túi ngực màu vàng" },
    { en: "Buttoned shirt cuff", vi: "Măng sét sơ mi cài khuy" }
  ];
  const tool = setup(async () => ({
    ok: true, json: async () => ({ photos: captions.map((caption, i) => ({ url: url.slice(0, -1) + i, caption })) })
  }));
  for (const [i, queries] of [
    ["tie clip", "necktie bars", "kẹp cavat", "kẹp cà vạt".normalize("NFD")],
    ["cufflink", "cuff links", "cuff-links", "boxed cuff links"],
    ["pocket handkerchiefs", "pocket squares", "khăn túi ngực"],
    ["shirt cuffs", "mangset so mi"]
  ].entries()) {
    for (const query of queries) {
      const result = await tool.execute({ query });
      assert.equal(result.total, 1, query);
      assert.equal(result.photos[0].vi, captions[i].vi);
    }
  }
});

test("watch and shirt cuff terms match accented captions without unrelated colour or buttonhole results", async () => {
  const rows = [
    { en: "Shirt cuffs and a watch", vi: "Măng sét sơ mi và đồng hồ" },
    { en: "Cufflinks and a watchful tailor", vi: "Khuy măng sét màu đồng với họa tiết" }
  ];
  const tool = setup(async () => ({
    ok: true, json: async () => ({ photos: rows.map((caption, i) => ({
      url: url.slice(0, -1) + i, caption
    })) })
  }));
  for (const query of ["wristwatch", "watches", "wrist watches", "shirt cuff", "đồng hồ", "dong ho", "dongho", "mangset dong ho", "măng sét đồng hồ đeo tay"]) {
    const result = await tool.execute({ query });
    assert.equal(result.total, 1, query);
    assert.equal(result.photos[0].vi, rows[0].vi);
  }
});

test("the optional album filter shares all fifteen paths with the Gallery and never sends the scope", async () => {
  const paths = [...collectionFinder("/gallery/").matchAll(/<option value="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(paths, galleryAlbums.map(album => album.route));
  assert.equal(new Set(paths).size, 15);
  for (const route of ["/san-pham/", "/du-an/"]) assert.doesNotMatch(collectionFinder(route), /<select/);
  let reads = 0;
  const tool = setup(async path => {
    assert.equal(path, "/photo-index.json");
    reads++;
    return { ok: true, json: async () => ({ photos: paths.map(album => ({
      url: `https://sttailor.com${album}#photo-123456abcdef`, caption
    })) }) };
  });
  assert.deepEqual([...tool.inputSchema.properties.album.enum], paths);
  for (const album of [null, "/gallery/", "../../", "https://example.org/"]) {
    assert.ok((await tool.execute({ query: "navy", album })).error);
  }
  assert.equal(reads, 0);
  for (const album of paths) {
    const result = await tool.execute({ query: "ao khoac", album });
    assert.equal(result.total, 1);
    assert.equal(new URL(result.photos[0].url).pathname, album);
  }
  assert.equal((await tool.execute({ query: "navy" })).total, 15);
  assert.equal(reads, 1);
});

test("photo search can retry an outage or a foreign index entry without accepting an external link", async () => {
  const attempts = [null, "https://example.com/gallery/#photo-123456abcdef", url];
  const tool = setup(async () => {
    const target = attempts.shift();
    return { ok: !!target, json: async () => ({ photos: [{ url: target, caption }] }) };
  });
  for (let i = 0; i < 2; i++) assert.ok((await tool.execute({ query: "navy" })).error);
  assert.equal((await tool.execute({ query: "navy" })).total, 1);
});

test("a rejected tool registration leaves the visitor's search available", () => {
  setup(() => assert.fail("No download at startup"), () => { throw new Error("Unsupported"); });
});

test("a photograph points to its focused showcase and never to a collection or unused cover", () => {
  const chosen = new Map();
  const stories = new Map([["c", "/du-an/bo-suit/"]]);
  indexShowcasePhotos(chosen, "/du-an/", ["a", "b"], "a", stories);
  indexShowcasePhotos(chosen, "/du-an/bo-suit/", ["a", "b", "c"], "a", stories);
  indexShowcasePhotos(chosen, "/san-pham/suit/", ["a", "b"], "x", stories);
  indexShowcasePhotos(chosen, "/san-pham/suit/ve-ao/", ["c"], "c", stories);
  assert.equal(chosen.get("a").url, "https://sttailor.com/du-an/bo-suit/");
  assert.equal(chosen.get("b").url, "https://sttailor.com/san-pham/suit/");
  assert.equal(chosen.get("c").url, "https://sttailor.com/du-an/bo-suit/");
  assert.equal(chosen.has("x"), false);
});

test("photo results keep the album anchor and accept only canonical showcase URLs", async () => {
  const canonical = "https://sttailor.com/du-an/thu-vien-vai/perennial/";
  for (const showcase of [canonical, "https://example.org/du-an/thu/", canonical + "?q=tie", canonical + "../", "https://sttailor.com/du-an/"]) {
    const tool = setup(async () => ({ ok: true, json: async () => ({ photos: [{ url, caption, showcase }] }) }));
    const result = await tool.execute({ query: "navy" });
    assert.equal(result.photos[0].url, url);
    assert.equal(result.photos[0].showcase, showcase === canonical ? showcase : undefined);
  }
});

test("explicit Vietnamese accents distinguish garments from colours and tailoring details", async () => {
  const photos = [
    { url, caption: { en: "Red dress", vi: "Đầm đỏ, cổ tròn, vải thêu lá." } },
    { url: url.replace("1234", "5678"), caption: { en: "A navy suit", vi: "Bộ đồ xanh đậm có đường may ở vai." } }
  ];
  const tool = setup(async () => ({ ok: true, json: async () => ({ photos }) }));
  for (const query of ["ĐẦM", "đầm đỏ".normalize("NFD"), "vải", "cổ", "đỏ", "dam đỏ"]) {
    const found = await tool.execute({ query });
    assert.equal(found.total, 1, query);
    assert.equal(found.photos[0].vi, photos[0].caption.vi, query);
  }
  for (const query of ["dam", "do", "co", "vai"]) assert.equal((await tool.execute({ query })).total, 2, query);
  assert.equal((await tool.execute({ query: "đồ đậm" })).photos[0].url, photos[1].url);
  assert.equal((await tool.execute({ query: "đầm đậm" })).total, 0);
});

test("international and Vietnamese search variants preserve the published captions", async () => {
  const caption = {
    en: "Grey suit trousers and a jacket with two buttons",
    vi: "Áo khoác xám hai khuy phối với sơ mi và cà vạt"
  };
  const tool = setup(async () => ({ ok: true, json: async () => ({ photos: [{ url, caption }] }) }));
  for (const query of ["gray suits", "grey pants", "slacks", "jackets", "áo vest xám", "ao vet nut", "somi cavat"]) {
    const found = await tool.execute({ query });
    assert.equal(found.total, 1, query);
    assert.deepEqual({ ...found.photos[0] }, { ...caption, url });
  }
  for (const query of ["grey shirts", "grayling", "pants blue", "khuy đỏ"]) {
    assert.equal((await tool.execute({ query })).total, 0, query);
  }
});

test("garment names do not match unrelated folded words or compound names", async () => {
  const caption = {
    en: "A formal jacket on a dress form, with a dress shirt and a stitched buttonhole",
    vi: "Áo dự tiệc có khuyết ve, chi tiết nút thắt ở cổ áo"
  };
  const tool = setup(async () => ({ ok: true, json: async () => ({ photos: [{ url, caption }] }) }));
  for (const query of ["ties", "necktie", "dresses", "nút", "khuy", "buttons"]) {
    assert.equal((await tool.execute({ query })).total, 0, query);
  }
  for (const query of ["dự tiệc", "chi tiet", "nút thắt", "khuyết ve", "dress form", "dress shirts", "buttonhole"]) {
    assert.equal((await tool.execute({ query })).total, 1, query);
  }
});

test("Vietnamese colour and garment phrases remain intact with or without accents", async () => {
  const photos = [
    {url, caption: {en: "Green jacket with a tie", vi: "Cà vạt trên áo khoác xanh lá đậm"}},
    {url: url.replace("1234", "5678"), caption: {en: "Blue jacket lapels", vi: "Cài khuy ở vạt áo khoác xanh lam"}}
  ];
  const tool = setup(async () => ({ ok: true, json: async () => ({ photos }) }));
  for (const query of ["áo khoác xanh lá", "xanh la ao vest", "cà vạt", "cavat"]) {
    const found = await tool.execute({ query });
    assert.equal(found.total, 1, query);
    assert.equal(found.photos[0].url, url);
  }
  assert.equal((await tool.execute({ query: "xanh" })).total, 2);
  assert.equal((await tool.execute({ query: "xanh lam" })).photos[0].url, photos[1].url);
});
