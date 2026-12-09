// Images in frontend/data/*.js are paths inside frontend/public without a leading slash ("images/heros/a.webp").
// Content stores root-relative URLs, so the seed adds the slash (and later swaps in an uploaded media URL).

/** @param {{ url: string, alt?: string } | null | undefined} image */
export function image(image) {
  if (!image?.url) return null;
  const url = /^(https?:)?\//.test(image.url) ? image.url : `/${image.url}`;
  return { url, alt: image.alt ?? '' };
}
