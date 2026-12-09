// Media in Strapi's normalized shape: { url, alt, width, height, mime } (spec: content-data-layer).
// Local data and, later, Strapi responses both pass through here, so components see one shape.

// Strapi serves uploads as relative `/uploads/...` paths; make them absolute against STRAPI_URL.
const resolveUpload = (url) => {
  const base = (process.env.STRAPI_URL || '').replace(/\/+$/, '');
  return base && typeof url === 'string' && url.startsWith('/uploads/') ? `${base}${url}` : url;
};

// Accepts a bare path, a { url } object or a Strapi v4/v5 media field
// ({ data: { attributes: {...} } } or { url, alternativeText, ... }).
export function toMedia(input, fallbackAlt = '') {
  if (!input) return null;
  if (typeof input === 'string') return { url: resolveUpload(input), alt: fallbackAlt, width: null, height: null, mime: null };
  const raw = input.data?.attributes ?? input.data ?? input.attributes ?? input;
  if (!raw?.url) return null;
  return {
    url: resolveUpload(raw.url),
    alt: raw.alt ?? raw.alternativeText ?? fallbackAlt,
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
