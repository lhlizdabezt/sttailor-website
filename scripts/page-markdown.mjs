import TurndownService from "turndown";

export function pageMarkdown(main, { canonical, title, description }) {
  const converter = new TurndownService({ headingStyle: "atx", bulletListMarker: "-" });
  converter.remove(["script", "style", "iframe", "source"]);
  converter.addRule("singleLineHeadings", {
    filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
    replacement: (content, node) => `\n\n${"#".repeat(Number(node.nodeName.slice(1)))} ${content.replace(/\s+/g, " ").trim()}\n\n`
  });
  converter.addRule("languageBoundaries", {
    filter: (node) => node.nodeName === "SPAN" && node.getAttribute("lang") === "vi",
    replacement: (content, node) => {
      if (node.parentNode.nodeName === "P") return `\n\n${content.replace(/^\s*\/\s*/, "")}`;
      return `${/\s$/.test(node.previousSibling?.textContent ?? "") ? "" : " "}${content}`;
    }
  });
  converter.addRule("absoluteDestinations", {
    filter: ["a", "img"],
    replacement: (content, node) => {
      const isImage = node.nodeName === "IMG";
      const target = node.getAttribute(isImage ? "src" : "href");
      const label = isImage ? converter.escape(node.getAttribute("alt") ?? "") : content.trim();
      if (!target || !label || node.getAttribute("aria-hidden") === "true") return label;
      const url = URL.parse(target, canonical);
      if (!url || !["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) return label;
      const destination = url.href.replaceAll("<", "%3C").replaceAll(">", "%3E");
      return `${isImage ? "!" : ""}[${label}](<${destination}>)`;
    }
  });
  const body = converter.turndown(main)
    .replaceAll(/ +\n/g, "\n")
    .replaceAll(/\n{3,}/g, "\n\n");
  const frontMatter = { title, description, canonical, languages: ["en", "vi"] };
  return `---\n${Object.entries(frontMatter).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join("\n")}\n---\n\n${body}\n`.normalize("NFC");
}
