import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { indexShowcasePhotos } from "./collection-finder.mjs";

const source = readFileSync(new URL("../src/scripts/collection-finder.js", import.meta.url), "utf8");
const caption = { en: "Navy jacket at the fitting", vi: "Áo khoác xanh đậm khi thử" };
const url = "https://sttailor.com/gallery/le-phuc/#photo-123456abcdef";

function setup(fetch, registerTool) {
  let tool;
  const panel = {
    dataset: { photoIndex: "/photo-index.json" }, hidden: true,
    querySelector: () => ({ addEventListener() {} })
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
