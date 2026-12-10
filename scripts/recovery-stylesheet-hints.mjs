import { decemberShirtStories } from "../src/december-shirt-stories.js";
import { decemberGarmentStories } from "../src/december-garment-studies.js";
import { galleryAlbumRoute, galleryAlbums } from "../src/gallery-albums.js";

const photoLandingPages = new Set([
  ...galleryAlbums.map(({ id }) => galleryAlbumRoute(id)),
  ...decemberShirtStories.map(({ route }) => route),
  ...decemberGarmentStories.map(({ route }) => route),
  // Entry points promoted from the public profiles and Gallery albums.
  "/san-pham/bo-suu-tap-lua-100/",
  "/san-pham/suit-do-gach-hai-manh/",
  "/san-pham/suit-do-gach-hai-manh/phoi-so-mi-va-giay/",
  "/san-pham/suit-trang-nga-quan-ong-rong/phoi-ao-va-quan-roi/",
  "/san-pham/trang-phuc-lua-satin-hoa-tiet/",
  "/san-pham/trang-phuc-lua-satin-hoa-tiet/bo-so-mi-quan-short-hoa-tim/co-mo-va-nep-than-truoc/",
  "/du-an/khach-hang-quoc-te/",
  "/du-an/khach-hang-quoc-te/chon-giay-truoc-buoi-thu/",
  "/du-an/khach-hang-quoc-te/may-ao-khoac-cho-noi-se-mac/",
  "/du-an/thu-vien-vai/vai-hoa-van-hac-va-paisley/"
]);

export function receivesRecoveryStylesheetHint(route) {
  return /^\/(?:[a-z0-9-]+\/)?$/.test(route) ||
    route.startsWith("/dich-vu/") ||
    photoLandingPages.has(route);
}
