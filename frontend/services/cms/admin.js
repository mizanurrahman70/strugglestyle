// Calls to the CMS API made while rendering an editor page, as the signed-in admin (spec: admin-auth).
// It forwards the visitor's session cookie, and for writes the CSRF header and the site's own origin.
import 'server-only';
import { headers } from 'next/headers';
import { cmsUrl } from './api';

const cookieValue = (cookieHeader, name) =>
  (cookieHeader ?? '').split(';').map((p) => p.trim()).find((p) => p.startsWith(`${name}=`))?.slice(name.length + 1);

/** `fetch` against the CMS API with the current admin's session. Never cached. */
export async function adminFetch(path, init = {}) {
  const h = await headers();
  const cookie = h.get('cookie') ?? '';
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const proto = h.get('x-forwarded-proto') ?? (/^(localhost|127\.0\.0\.1)(:|$)/.test(host ?? '') ? 'http' : 'https');
  const write = init.method && init.method !== 'GET';
  return fetch(`${cmsUrl()}${path}`, {
    ...init,
    headers: {
      ...init.headers,
      cookie,
      ...(write && { origin: `${proto}://${host}`, 'x-csrf-token': cookieValue(cookie, 'ss_csrf') ?? '' }),
    },
    cache: 'no-store',
  });
}
