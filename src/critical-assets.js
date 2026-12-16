// Match the browser's anonymous font request, including when Early Hints
// reach a phone before the first bytes of the page or the Google tag.
export const vietnameseFont = "noto-sans-vi-8b0a1d0-e12f32fc44c4.woff2";

export function pagePreloads(stylesheet) {
  return `<${stylesheet}>; rel=preload; as=style, </fonts/${vietnameseFont}>; rel=preload; as=font; type="font/woff2"; crossorigin`;
}
