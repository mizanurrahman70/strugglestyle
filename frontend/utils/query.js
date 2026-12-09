// Query strings for the hand-offs between pages (builders and lookbook -> /quote; spec: site-routing).

// Build "/path?a=1&b=2" from an object, skipping empty values (null, undefined, '').
// Keys keep insertion order, like the legacy URLSearchParams calls.
export function withQuery(path, params = {}) {
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined || value === '') continue;
    qs.append(key, String(value));
  }
  const s = qs.toString();
  return s ? `${path}?${s}` : path;
}

// Read a value from Next.js `searchParams` (string or string[]) or URLSearchParams; first value wins.
export function readParam(params, key) {
  if (!params) return '';
  const v = typeof params.get === 'function' ? params.get(key) : params[key];
  if (Array.isArray(v)) return v[0] ?? '';
  return v ?? '';
}
