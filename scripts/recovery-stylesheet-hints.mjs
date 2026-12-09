import { decemberShirtStories } from "../src/december-shirt-stories.js";
import { galleryAlbumRoute, galleryAlbums } from "../src/gallery-albums.js";

const photoLandingPages = new Set([
  ...galleryAlbums.map(({ id }) => galleryAlbumRoute(id)),
  ...decemberShirtStories.map(({ route }) => route),
  // Entry points promoted from the public profiles and Gallery albums.
  "/san-pham/bo-suu-tap-lua-100/",
  "/san-pham/trang-phuc-lua-satin-hoa-tiet/",
  "/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tim/co-mo-va-nep-than-truoc/",
  "/du-an/khach-hang-quoc-te/",
  "/du-an/khach-hang-quoc-te/chon-giay-truoc-buoi-thu/"
]);

export function receivesRecoveryStylesheetHint(route) {
  return /^\/(?:[a-z0-9-]+\/)?$/.test(route) ||
    route.startsWith("/dich-vu/") ||
    photoLandingPages.has(route);
}
