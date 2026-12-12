import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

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
