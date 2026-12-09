export const legacyUploadsPrefix = "/wp-content/uploads/";
const datedImagePath = /^\d{4}\/(?:0[1-9]|1[0-2])\/[a-z0-9][a-z0-9._-]*\.(?:jpe?g|png|webp)$/i;

export function legacyUploadTarget(pathname) {
  if (!pathname.toLowerCase().startsWith(legacyUploadsPrefix)) return;
  const relativePath = pathname.slice(legacyUploadsPrefix.length);
  if (datedImagePath.test(relativePath)) return `/media/${relativePath}`;
}

export const renamedMedia = new Map();
renamedMedia.set(
  "/media/_responsive/2026/09/st-tailor-magenta-floral-wrap-dress-detail-480-01cfcab42502.avif",
  "/media/_responsive/2026/09/st-tailor-magenta-floral-wrap-dress-detail-480.avif"
);

function addOriginalRedirects(from, to) {
  renamedMedia.set(`/media/${from}`, `/media/${to}`);
  renamedMedia.set(`${legacyUploadsPrefix}${from}`, `/media/${to}`);
}

const archivePhotos = [
  ["one", "navy-coastal-suit", [360, 480, 672, 768]],
  ["two", "grey-double-breasted-suit", [360, 480]],
  ["three", "grey-patterned-jacket", [360, 480, 672]],
  ["four", "red-patterned-lining", [360, 480, 672, 768]]
];

for (const [label, name, widths] of archivePhotos) {
  const from = `2026/09/st-tailor-archive-atelier-${label}`;
  const to = `2026/09/st-tailor-archive-${name}`;
  addOriginalRedirects(`${from}.jpg`, `${to}.jpg`);
  for (const width of widths) {
    renamedMedia.set(`/media/_responsive/${from}-${width}.webp`, `/media/_responsive/${to}-${width}.webp`);
  }
}

const sandJacket = "2026/11/st-tailor-sand-patch-pocket-jacket";
for (const [from, to] of [["02", "01"], ["06", "05"]]) {
  addOriginalRedirects(`${sandJacket}-${from}.webp`, `${sandJacket}-${to}.webp`);
}
