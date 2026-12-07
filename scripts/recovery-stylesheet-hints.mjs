import { decemberShirtStories } from "../src/december-shirt-stories.js";
import { galleryAlbumRoute, galleryAlbums } from "../src/gallery-albums.js";

const photoLandingPages = new Set([
  ...galleryAlbums.map(({ id }) => galleryAlbumRoute(id)),
  ...decemberShirtStories.map(({ route }) => route)
]);

export function receivesRecoveryStylesheetHint(route) {
  return /^\/(?:[a-z0-9-]+\/)?$/.test(route) ||
    route.startsWith("/dich-vu/") ||
    photoLandingPages.has(route);
}
