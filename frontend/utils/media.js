// Media in one shape: { url, alt, width, height, mime } (spec: content-data-layer). Local data and CMS media pass through here.

// Accepts a bare path or a { url, alt?, width?, height?, mime? } object.
export function toMedia(input, fallbackAlt = '') {
  if (!input) return null;
  if (typeof input === 'string') return { url: input, alt: fallbackAlt, width: null, height: null, mime: null };
  const raw = input;
  if (!raw?.url) return null;
  return {
    url: raw.url,
    alt: raw.alt ?? fallbackAlt,
    width: raw.width ?? null,
    height: raw.height ?? null,
    mime: raw.mime ?? null,
  };
}

// Public URL for a media object or path. Local media is served from /public; absolute URLs (a CMS or
// CDN) are left alone. Legacy pages used relative paths ("images/x.jpg"), so a leading slash is added.
export function mediaUrl(media) {
  const url = typeof media === 'string' ? media : media?.url;
  if (!url) return '';
  if (/^(https?:)?\/\//.test(url) || url.startsWith('/') || url.startsWith('data:')) return url;
  return `/${url}`;
}
