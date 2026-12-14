import TurndownService from "turndown";

// Card grids become long runs of links after HTML conversion. Keep each
// destination with its bilingual label on its own line. Leave links in
// sentences, inline pairs, image links and existing lists alone.
export function formatDirectoryLinks(markdown) {
  return markdown.split("\n").map(line => {
    if (!line.startsWith("[") || !line.endsWith(">)")) return line;
    const items = line.split(/(?<=>\)) +(?=\[)/);
    if (items.length < 3 || !items.every(item => /^\[[^\[\]]+\]\(<https?:\/\/[^>]+>\)$/.test(item))) return line;
    return items.map(item => "- " + item).join("\n");
  }).join("\n");
}

export function pageMarkdown(main, { canonical, title, description, descriptionVi }) {
  const converter = new TurndownService({ headingStyle: "atx", bulletListMarker: "-" });
  converter.remove(["script", "style", "iframe", "source", "dialog", "template", "button"]);
  converter.addRule("singleLineHeadings", {
    filter: ["h1", "h2", "h3", "h4", "h5", "h6"],
    replacement: (content, node) => `\n\n${"#".repeat(Number(node.nodeName.slice(1)))} ${content.replace(/\s+/g, " ").trim()}\n\n`
  });
  converter.addRule("disclosureSummary", {
    filter: "summary",
    replacement: (content) => `\n\n${content.trim()}\n\n`
  });
  converter.addRule("supportingCopy", {
    filter: (node) => node.nodeName === "SMALL" && node.getAttribute("lang") !== "vi",
    replacement: (content, node) => {
      if (!node.previousSibling?.textContent.trim()) return content;
      if (["P", "FIGCAPTION"].includes(node.parentNode.nodeName) && !node.closest("a")) {
        return `\n\n${content}`;
      }
      return ` ${content}`;
    }
  });
  converter.addRule("languageBoundaries", {
    filter: (node) => ["SPAN", "SMALL", "EM", "B"].includes(node.nodeName) && node.getAttribute("lang") === "vi",
    replacement: (content, node) => {
      let preceding = node.previousSibling;
      while (preceding && !preceding.textContent?.trim()) preceding = preceding.previousSibling;
      if (!preceding || node.parentNode.getAttribute("lang") === "vi") return content;
      const hasSeparator = /[/|·–—]\s*$/.test(preceding.textContent) || /^\s*[/|·–—]/.test(content);
      if (["P", "ADDRESS", "FIGCAPTION"].includes(node.parentNode.nodeName) && !node.closest("a") && !hasSeparator) {
        return `\n\n${content}`;
      }
      const gap = /\s$/.test(node.previousSibling?.textContent ?? "") ? "" : " ";
      return `${gap}${hasSeparator ? "" : "/ "}${content}`;
    }
  });
  converter.addRule("absoluteDestinations", {
    filter: ["a", "img"],
    replacement: (content, node) => {
      const isImage = node.nodeName === "IMG";
      const target = node.getAttribute(isImage ? "src" : "href");
      const label = isImage ? converter.escape(node.getAttribute("alt") ?? "") : content.replace(/\s*\n\s*/g, " ").trim();
      if (!target || !label || node.getAttribute("aria-hidden") === "true") return label;
      const url = URL.parse(target, canonical);
      if (!url || !["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) return label;
      const destination = url.href.replaceAll("<", "%3C").replaceAll(">", "%3E");
      const link = `[${label}](<${destination}>)`;
      if (!isImage) return node.previousSibling?.nodeName === "A" ? ` ${link}` : link;

      const media = node.parentNode.nodeName === "PICTURE" ? node.parentNode : node;
      const image = `!${link}`;
      if (!media.nextSibling?.textContent.trim()) return image;
      // HTML can position a caption after a bare image without any whitespace.
      return `${image}${node.closest("a, p, figcaption, li") ? " " : "\n\n"}`;
    }
  });
  converter.addRule("nonContent", {
    filter: (node) => node.hasAttribute("hidden") || node.getAttribute("aria-hidden") === "true" ||
      node.classList.contains("st-contact-map__skip") || node.classList.contains("st-tripadvisor__skip") ||
      node.classList.contains("st-client-care__topics"),
    replacement: () => ""
  });
  const body = converter.turndown(main)
    .replaceAll(/ +\n/g, "\n")
    .replaceAll(/\n{3,}/g, "\n\n");
  const frontMatter = { title, description, canonical, languages: ["en", "vi"], description_vi: descriptionVi };
  return `---\n${Object.entries(frontMatter).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join("\n")}\n---\n\n${body}\n`.normalize("NFC");
}
