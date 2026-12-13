const origin = "https://sttailor.com";
const escapeXml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const vietnam = { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Ho_Chi_Minh" };
const english = new Intl.DateTimeFormat("en-GB", vietnam);
const vietnamese = new Intl.DateTimeFormat("vi-VN", { ...vietnam, month: "numeric" });

// A value known only to the day retains day precision in the public HTML.
export function visiblePageDate(modified) {
  const instant = new Date(modified);
  const parts = Object.fromEntries(vietnamese.formatToParts(instant).map(({ type, value }) => [type, value]));
  return `<span><time datetime="${modified}">Updated ${english.format(instant)} <span lang="vi">Cập nhật ngày ${parts.day} tháng ${parts.month} năm ${parts.year}</span></time></span>`;
}

function feedInstant(modified) {
  return modified.length === 10 ? modified + "T00:00:00+07:00" : modified;
}

export function updatesFeed(pages) {
  // Use the stable canonical URL as the Atom ID when a story is revised.
  const latest = pages.slice().sort((a, b) => Date.parse(feedInstant(b.modified)) - Date.parse(feedInstant(a.modified))
    || (a.url < b.url ? -1 : a.url > b.url ? 1 : 0)).slice(0, 30);
  if (!latest.length) throw new Error("The fitting journal has no published articles.");
  const entries = latest.map(({ url, modified, title, description, markdown }) => {
    const summary = `<p lang="en">${escapeXml(description.en)}</p><p lang="vi">${escapeXml(description.vi)}</p>`;
    return `  <entry>
    <id>${escapeXml(url)}</id>
    <title>${escapeXml(title.en)} · ${escapeXml(title.vi)}</title>
    <updated>${feedInstant(modified)}</updated>
    <link rel="alternate" type="text/html" href="${escapeXml(url)}"/>
    <link rel="alternate" type="text/markdown" href="${escapeXml(markdown)}"/>
    <summary type="html">${escapeXml(summary)}</summary>
  </entry>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <id>${origin}/updates.xml</id>
  <title>S.T Tailor · Fitting journal / Nhật ký nhà may</title>
  <subtitle>Recent garments, fittings and client guides · Trang phục, buổi thử đồ và hướng dẫn mới cập nhật</subtitle>
  <author><name>S.T Tailor</name><uri>${origin}/</uri></author>
  <link rel="self" type="application/atom+xml" href="${origin}/updates.xml"/>
  <link rel="alternate" type="text/html" href="${origin}/"/>
  <updated>${feedInstant(latest[0].modified)}</updated>
${entries.join("\n")}
</feed>
`.normalize("NFC");
}
