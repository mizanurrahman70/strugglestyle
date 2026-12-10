// Guards the editor and keeps it out of search engines (spec: inline-page-editor, admin-auth).
//  - /edit and /admin need a signed-in admin; otherwise they redirect to /login?next=<path>.
//  - A short-lived access token that has expired is renewed once through the API with the refresh cookie.
//  - /login sends a signed-in admin on to /edit.
//  - Every response here carries noindex and no-store headers, redirects included.
// The API stays the authority: this only checks the token's signature and expiry to decide where to send the visitor.
import { jwtVerify } from 'jose';
import { NextResponse } from 'next/server';
import {
  ACCESS_COOKIE,
  JWT_AUDIENCE,
  JWT_ISSUER,
  mergeCookieHeader,
  PRIVATE_HEADERS,
  REFRESH_COOKIE,
} from '@/utils/adminSession';

async function hasValidAccessToken(token) {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret), { algorithms: ['HS256'], issuer: JWT_ISSUER, audience: JWT_AUDIENCE });
    return true;
  } catch {
    return false;
  }
}

/** One refresh attempt. Returns the Set-Cookie lines to pass on (also when it fails, so stale cookies are cleared). */
async function refresh(request) {
  const base = (process.env.CMS_API_URL || '').replace(/\/+$/, '');
  const token = request.cookies.get(REFRESH_COOKIE)?.value;
  if (!base || !token) return { ok: false, setCookies: [] };
  try {
    const res = await fetch(`${base}/auth/refresh`, {
      method: 'POST',
      headers: { cookie: `${REFRESH_COOKIE}=${token}`, origin: request.nextUrl.origin },
      cache: 'no-store',
    });
    return { ok: res.ok, setCookies: res.headers.getSetCookie() };
  } catch {
    return { ok: false, setCookies: [] };
  }
}

export async function proxy(request) {
  const { pathname, search } = request.nextUrl;
  let signedIn = await hasValidAccessToken(request.cookies.get(ACCESS_COOKIE)?.value);
  let setCookies = [];
  let cookieHeader = request.headers.get('cookie');
  if (!signedIn) {
    const renewed = await refresh(request);
    setCookies = renewed.setCookies;
    if (renewed.ok) {
      signedIn = true;
      cookieHeader = mergeCookieHeader(cookieHeader, setCookies);
    }
  }

  let response;
  if (pathname === '/login') {
    response = signedIn ? NextResponse.redirect(new URL('/edit', request.url)) : NextResponse.next();
  } else if (!signedIn) {
    const login = new URL('/login', request.url);
    login.searchParams.set('next', pathname + search);
    response = NextResponse.redirect(login);
  } else {
    // The page renders with the renewed cookies, so its own API calls are signed in.
    const requestHeaders = new Headers(request.headers);
    if (cookieHeader) requestHeaders.set('cookie', cookieHeader);
    response = NextResponse.next({ request: { headers: requestHeaders } });
  }
  for (const line of setCookies) response.headers.append('set-cookie', line);
  for (const [name, value] of Object.entries(PRIVATE_HEADERS)) response.headers.set(name, value);
  return response;
}

export const config = { matcher: ['/edit', '/edit/:path*', '/admin/:path*', '/login'] };
