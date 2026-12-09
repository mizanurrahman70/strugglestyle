// URL checks for link and image fields. Anything that could run script (javascript:, data:) is refused.

const NO_SPACE = /^\S+$/;

function isHttpUrl(value) {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

/** A root-relative path (`/about`, not `//host`) or an http(s) URL. Used for images. */
export function isSafeUrl(value) {
  if (typeof value !== 'string' || !NO_SPACE.test(value)) return false;
  if (value.startsWith('/')) return !value.startsWith('//');
  return isHttpUrl(value);
}

/** Everything isSafeUrl accepts, plus `#anchor`, `mailto:` and `tel:`. Used for links. */
export function isSafeHref(value) {
  if (typeof value !== 'string' || !NO_SPACE.test(value)) return false;
  if (value.startsWith('#')) return value.length > 1;
  if (/^(mailto|tel):./i.test(value)) return true;
  return isSafeUrl(value);
}
