import { showroomCoordinates, showroomDirectionsUrl, showroomDrivingUrl, showroomMapEmbed, showroomMapTitle, showroomMotorbikeUrl, showroomPlaceUrl, showroomTransitUrl, showroomWalkingUrl } from "../src/showroom-map.js";

const englishAddress = "1st Floor, 258 Le Thanh Ton, Tan Dinh Ward";
const vietnameseAddress = "Lầu 1, 258 Lê Thánh Tôn, Phường Tân Định, Thành phố Hồ Chí Minh, Việt Nam";
const showroomPlaceHref = showroomPlaceUrl.replaceAll("&", "&amp;");
const showroomDirectionsHref = showroomDirectionsUrl.replaceAll("&", "&amp;");
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const followHosts = ["www.facebook.com", "www.instagram.com", "wa.me", "zalo.me", "www.linkedin.com", "www.youtube.com", "www.tiktok.com", "www.pinterest.com", "www.threads.com", "www.tripadvisor.com"];

export function hasContactIntroduction(html) {
  const introduction = /<header class="st-contact-details-heading">(.*?)<\/header>\s*<dl class="st-contact-info">/s.exec(html)?.[1] ?? "";
  const hasBilingualSubtitle = /<span class="st-contact-details-kicker">[^<]+\s+<span lang="vi">[^<]+<\/span><\/span>\s*<h1\b/.test(introduction);
  const details = /<\/h1>\s*<nav class="st-contact-map__actions st-contact-details-actions"[^>]*>(.*?)<\/nav>\s*<p class="st-contact-summary st-prose-pair">(.*?)<\/p>/s.exec(introduction);
  return hasBilingualSubtitle && Boolean(details) &&
    ['#st-showroom-map', '#st-contact-channel-title'].every(fragment => details[1].includes(`href="${fragment}"`)) &&
    /^<span lang="en">.+?<\/span>\s+<span lang="vi">.+?<\/span>$/s.test(details[2]);
}

export function hasOfficialDiscoveryProfiles(llmsText, homeHtml) {
  const schemaText = homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  const business = schemaText && JSON.parse(schemaText)["@graph"].find((entity) => [entity["@type"]].flat().includes("LocalBusiness"));
  const section = llmsText.split(/^## /m)
    .find((entry) => entry.split(/\r?\n/, 1)[0] === "Official profiles / Kênh chính thức") ?? "";
  const profiles = [...section.matchAll(/^- \[[^\]\n]+\]\((https:\/\/[^\s)]+)\)$/gm)].map(([, url]) => url);
  return business?.sameAs?.length === followHosts.length && sameEntries(profiles, business.sameAs);
}

export function businessProfileFailures(footer, schemaGraph) {
  const business = schemaGraph.find((entity) => [entity["@type"]].flat().includes("LocalBusiness"));
  if (!business) return ["LocalBusiness structured data is missing"];

  const failures = [];
  const address = business.address;
  const visit = footer.match(/<section class="st-footer-v7__visit"[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";
  const addressHtml = visit.match(/<address\b[^>]*>([\s\S]*?)<\/address>/)?.[1] ?? "";
  const visibleAddress = addressHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (business.name !== "S.T Tailor" || business.url !== "https://sttailor.com/" ||
      address?.streetAddress !== englishAddress || address?.addressLocality !== "Ho Chi Minh City" || address?.addressCountry !== "VN" ||
      !visibleAddress.includes(`${englishAddress}, Ho Chi Minh City, Vietnam`) || !visibleAddress.includes(vietnameseAddress)) {
    failures.push("LocalBusiness identity and the footer must use the approved bilingual showroom address");
  }

  const hours = business.openingHoursSpecification;
  if (hours?.length !== 1 || hours[0]?.opens !== "09:00" || hours[0]?.closes !== "20:00" ||
      !sameEntries(hours[0]?.dayOfWeek, days) || !visit.includes("Monday–Sunday · 09:00–20:00") || !visit.includes("Thứ Hai–Chủ nhật · 09:00–20:00")) {
    failures.push("LocalBusiness and the footer must give daily 09:00–20:00 opening hours in both languages");
  }

  const telephone = business.telephone?.replace(/\s+/g, "");
  if (!/^\+84\d{9}$/.test(telephone) || !visit.includes(`href="tel:${telephone}"`) ||
      business.contactPoint?.telephone?.replace(/\s+/g, "") !== telephone ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(business.email) || !visit.includes(`href="mailto:${business.email}"`) || business.contactPoint?.email !== business.email) {
    failures.push("LocalBusiness, ContactPoint and the footer must agree on the showroom phone and email");
  }

  if (business.geo?.latitude !== showroomCoordinates.latitude || business.geo?.longitude !== showroomCoordinates.longitude ||
      business.hasMap !== showroomPlaceUrl ||
      !visit.includes(`class="st-footer-v7__address-link" href="${showroomPlaceHref}"`) ||
      !visit.match(/<a\b[^>]*\bclass="st-footer-v7__map"[^>]*>/)?.[0].includes(` href="${showroomDirectionsHref}"`)) {
    failures.push("LocalBusiness and the footer place and directions links must identify the same showroom");
  }

  const follow = footer.match(/<nav class="st-footer-v7__social"[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? "";
  const followLinks = [...follow.matchAll(/\bhref="([^"]+)"/g)].map(([, href]) => href);
  const hosts = followLinks.map((href) => /^https:\/\/([^/]+)\/.+/.exec(href)?.[1]);
  if (!sameEntries(hosts, followHosts) || !sameEntries(business.sameAs, followLinks)) {
    failures.push("FOLLOW and LocalBusiness.sameAs must contain the same ten official social profiles");
  }

  return failures;
}

export function showroomMapFailures(html, footer, route) {
  const contact = route === "/lien-he/";
  const frames = [...html.replace(/<template\b[\s\S]*?<\/template>/gi, "").matchAll(/<iframe\b[^>]*src="https:\/\/www\.google\.com\/maps\/embed\?[^>]*><\/iframe>/g)];
  const [frame] = frames[0] ?? [""];
  const failures = [];
  if (frames.length !== 1 || footer.includes(frame) === contact || /data-map-(?:load|template|panel)/.test(html)) {
    failures.push("Render one direct Google map in Contact or the shared footer");
  }
  const width = Number(frame.match(/\bwidth="(\d+)"/)?.[1]);
  const height = Number(frame.match(/\bheight="(\d+)"/)?.[1]);
  if (!(width >= 200 && height >= 200) || !frame.includes('loading="lazy"') ||
      !frame.includes('referrerpolicy="strict-origin-when-cross-origin"') || !frame.includes(" allowfullscreen") ||
      !frame.includes(`src="${showroomMapEmbed}"`) || !frame.includes(`title="${showroomMapTitle}"`)) {
    failures.push("Google Maps must use the approved pin, descriptive title, supported dimensions, lazy loading and fullscreen");
  }
  if (contact) {
    const info = html.indexOf('<dl class="st-contact-info"');
    const heading = html.indexOf('id="st-contact-channel-title"');
    const map = html.indexOf('id="st-showroom-map"');
    const directions = html.indexOf('id="st-showroom-map-directions"');
    const arrival = html.indexOf('id="st-showroom-arrival"');
    const channels = html.slice(heading, map);
    if (!(info >= 0 && info < heading && heading < map && map < html.indexOf(frame) &&
          html.indexOf(frame) < directions && directions < arrival) ||
        !["tel:", "mailto:", "https://m.me/", "https://zalo.me/", "https://www.instagram.com/", "https://wa.me/"]
          .every(prefix => channels.includes('href="' + prefix))) {
      failures.push("Place all six communication links between the contact details and the map, before directions");
    }
    const anchors = [...html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)];
    for (const [url, en, vi] of [
      [showroomWalkingUrl, "Walking directions", "Chỉ đường đi bộ"],
      [showroomTransitUrl, "Public transport", "Đi bằng phương tiện công cộng"],
      [showroomMotorbikeUrl, "Motorbike directions", "Đường đi bằng xe máy"],
      [showroomDrivingUrl, "Driving directions", "Đường đi bằng ô tô"]
    ]) {
      const links = anchors.filter(([link]) => link.includes(`href="${url.replaceAll("&", "&amp;")}"`));
      if (links.length !== 1 || !links[0][1].includes(en) || !links[0][1].includes(`lang="vi">${vi}`)) {
        failures.push(`Use one bilingual link to the showroom for ${en}`);
      }
    }
  }
  if (contact && (!/<section\b[^>]*id="st-showroom-map"[^>]*aria-label="[^"]+"/.test(html) ||
      !frame.includes('aria-describedby="st-showroom-map-note st-showroom-stairs"') ||
      !["st-showroom-map-note", "st-showroom-stairs"].every(id => {
        const note = html.split(`id="${id}"`)[1]?.split("</p>")[0];
        return note?.includes('lang="en"') && note.includes('lang="vi"');
      }) ||
      !html.includes(`id="st-showroom-pin" href="${showroomPlaceHref}"`) || !html.includes(`href="${showroomDirectionsHref}"`))) {
    failures.push("Contact must provide a named map region, a map description and a direct Google Maps directions link");
  }
  if (route === "/gioi-thieu/") {
    const facts = html.match(/<section\b[^>]*id="st-business-information"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
    if (!facts.includes(`href="${showroomPlaceHref}"`) || !facts.includes(englishAddress) || !facts.includes(vietnameseAddress)) {
      failures.push("About must link the official bilingual address to the same showroom pin as the footer and LocalBusiness");
    }
  }
  if (!contact && (!frame.includes('aria-describedby="st-footer-showroom-address"') || !footer.includes('id="st-footer-showroom-address"'))) {
    failures.push("The footer map must reference the bilingual showroom address");
  }
  const footerFragments = [...footer.matchAll(/<a\b[^>]*\bhref="([^"]*#[^"]*)"[^>]*>/g)];
  const entrance = "/lien-he/#st-showroom-arrival";
  const expected = contact ? [entrance] : ["#st-footer-showroom-map-link", entrance];
  if (!sameEntries(footerFragments.map(([, href]) => href), expected) ||
      (contact && !html.includes('id="st-showroom-arrival"'))) {
    failures.push("Only the map shortcut and the first-floor entrance may use footer fragments. Both must lead to an existing target");
  }
  const figure = footer.match(/<figure class="st-footer-v7__map-preview">[\s\S]*?<\/figure>/)?.[0] ?? "";
  const shortcut = figure.match(/<a\b(?=[^>]*\bclass="st-skip-link")(?=[^>]*\bhref="#st-footer-showroom-map-link")[^>]*>\s*<span lang="en">[^<]+<\/span>\s*<br>\s*<span lang="vi">[^<]+<\/span>\s*<\/a>/);
  const mapLink = figure.match(/<a\b(?=[^>]*\bclass="st-footer-v7__map")(?=[^>]*\bid="st-footer-showroom-map-link")[^>]*>/);
  const framePosition = figure.indexOf(frame);
  if (!figure.includes(`class="st-footer-v7__map st-footer-entrance" href="${entrance}"`)) {
    failures.push("Put the first-floor entrance link alongside the directions in every footer");
  }
  if (!mapLink || (contact ? Boolean(shortcut) : !(shortcut && shortcut.index < framePosition && framePosition < mapLink.index))) {
    failures.push("The footer must offer its map link on every page and a bilingual skip link wherever it embeds the map");
  }
  return failures;
}

function sameEntries(actual, expected) {
  return Array.isArray(actual) && actual.length === expected.length && new Set(actual).size === expected.length && expected.every((entry) => actual.includes(entry));
}
