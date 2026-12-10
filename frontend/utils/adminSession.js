// Small pure helpers for the admin session (spec: admin-auth, inline-page-editor). Used by proxy.js, the login page and tests.

export const ACCESS_COOKIE = 'ss_at';
export const REFRESH_COOKIE = 'ss_rt';
export const JWT_ISSUER = 'strugglestyle';
export const JWT_AUDIENCE = 'strugglestyle-admin';

/** Headers every sign-in and edit response carries, so these pages never reach a search index or a shared cache. */
export const PRIVATE_HEADERS = Object.freeze({
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Cache-Control': 'no-store',
});

/** Where to go after signing in: a path on this site only (never another origin), and never the login page itself. */
export function safeNext(value, fallback = '/edit') {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return fallback;
  if (/[\u0000-\u001f]/.test(value)) return fallback;
  const path = value.split(/[?#]/)[0];
  return path === '/login' ? fallback : value;
}

/** Name and value pairs from `Set-Cookie` header lines. A cleared cookie (empty value) has an empty value. */
export function parseSetCookies(lines) {
  return lines.map((line) => {
    const [pair] = line.split(';');
    const i = pair.indexOf('=');
    return { name: pair.slice(0, i).trim(), value: pair.slice(i + 1).trim() };
  });
}

/** The request's `Cookie` header after the cookies a refresh just set: new values replace old ones, cleared ones are dropped. */
export function mergeCookieHeader(cookieHeader, setCookieLines) {
  const jar = new Map();
  for (const part of (cookieHeader ?? '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) jar.set(part.slice(0, i).trim(), part.slice(i + 1).trim());
  }
  for (const { name, value } of parseSetCookies(setCookieLines)) {
    if (value) jar.set(name, value);
    else jar.delete(name);
  }
  return [...jar].map(([k, v]) => `${k}=${v}`).join('; ');
}
