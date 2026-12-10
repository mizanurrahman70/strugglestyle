// Session cookie names and options (spec admin-auth, design D7, D8).
// The browser reaches the API through the site's /cms rewrite. The refresh cookie is sent on every path (it is httpOnly and
// SameSite=Strict), because proxy.js on /edit renews an expired access token with it; a path of /cms/auth would hide it there.
import { randomBytes } from 'node:crypto';
import { ACCESS_TTL_SECONDS, REFRESH_TTL_SECONDS } from '../services/auth/index.js';

export const COOKIES = Object.freeze({ access: 'ss_at', refresh: 'ss_rt', csrf: 'ss_csrf', hint: 'ss_admin' });

const secret = (config, maxAgeSeconds, path = '/') => ({
  httpOnly: true,
  sameSite: 'strict',
  secure: config.isProduction,
  path,
  maxAge: maxAgeSeconds * 1000,
});
// Readable by page scripts on purpose: the CSRF token must be echoed in a header, and ss_admin only hints that a session may exist.
const readable = (config, maxAgeSeconds) => ({
  httpOnly: false,
  sameSite: 'strict',
  secure: config.isProduction,
  path: '/',
  maxAge: maxAgeSeconds * 1000,
});

export function setSessionCookies(res, config, { accessToken, refreshToken }) {
  res.cookie(COOKIES.access, accessToken, secret(config, ACCESS_TTL_SECONDS));
  res.cookie(COOKIES.refresh, refreshToken, secret(config, REFRESH_TTL_SECONDS));
  res.cookie(COOKIES.csrf, randomBytes(24).toString('base64url'), readable(config, REFRESH_TTL_SECONDS));
  res.cookie(COOKIES.hint, '1', readable(config, REFRESH_TTL_SECONDS));
}

export function clearSessionCookies(res, config) {
  const gone = (opts) => ({ ...opts, maxAge: undefined });
  res.clearCookie(COOKIES.access, gone(secret(config, 0)));
  res.clearCookie(COOKIES.refresh, gone(secret(config, 0)));
  res.clearCookie(COOKIES.csrf, gone(readable(config, 0)));
  res.clearCookie(COOKIES.hint, gone(readable(config, 0)));
}
