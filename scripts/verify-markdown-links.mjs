import assert from "node:assert/strict";
import { fetchWithRetry } from "./fetch-with-retry.mjs";
import { agentApiCatalogPath, agentPageDirectoryPath, agentPageIndexPath, agentPhotoIndexPath, markdownPublicPath } from "../src/agent-discovery.js";

// Check the public zone, including transforms that don't run on a local preview.
export async function verifyMarkdownLinks(origin, route = "/lien-he/") {
  const targets = [route, agentPageDirectoryPath, agentApiCatalogPath, agentPageIndexPath, agentPhotoIndexPath, "/updates.xml"];
  for (const [path, accept] of [[route, "text/markdown"], [markdownPublicPath(route), "text/html"]]) {
    const read = async (method, etag) => {
      const headers = { Accept: accept, ...(etag && { "If-None-Match": etag }) };
      const response = await fetchWithRetry(new URL(path, origin), { method, headers, redirect: "manual" });
      await response.body?.cancel();
      const label = `${method} ${path} (${response.status})`;
      // A cache can legitimately return the entire representation on revalidation.
      assert.ok(response.status === 200 || (etag && response.status === 304), label);
      if (response.status === 200) assert.match(response.headers.get("content-type") ?? "", /^text\/markdown\b/i, label);
      const links = [...(response.headers.get("link") ?? "").matchAll(/<([^>]+)>/g)]
        .map(([, href]) => new URL(href, response.url).href);
      for (const target of targets) {
        assert.equal(links.filter(link => link === new URL(target, origin).href).length, 1, `${label} expected one link to ${target}`);
      }
      return response.headers.get("etag");
    };
    const etag = await read("GET");
    await read("HEAD");
    if (etag) await read("GET", etag);
  }
}
