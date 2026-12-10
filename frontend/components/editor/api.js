// Calls from the editor to the CMS API, through the site's own /cms rewrite (same origin).

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error?.message ?? `Request failed (${status})`);
    this.status = status;
    this.code = body?.error?.code;
    this.details = body?.error?.details;
  }
}

const csrfToken = () => document.cookie.split('; ').find((c) => c.startsWith('ss_csrf='))?.slice('ss_csrf='.length) ?? '';

function request(path, options = {}) {
  const headers = { 'content-type': 'application/json' };
  // Every write carries the CSRF token that login put in a readable cookie (spec: admin-auth).
  if (options.method && options.method !== 'GET') headers['x-csrf-token'] = csrfToken();
  return fetch(`/cms${path}`, { ...options, headers, cache: 'no-store' });
}

// Renews the 15-minute access token from the refresh cookie. False when the session is over.
const renewSession = () => fetch('/cms/auth/refresh', { method: 'POST', cache: 'no-store' }).then((r) => r.ok, () => false);

async function call(path, options) {
  let res = await request(path, options);
  if (res.status === 401) {
    if (await renewSession()) res = await request(path, options);
    if (res.status === 401) {
      // Signed out for good: sign in again and come back to this page. A full navigation, so the proxy sees the cookies.
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- /login is outside the app router's client cache
      window.location.assign(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
    }
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, body);
  return body;
}

export const getDraft = (key) => call(`/pages/${key}/draft`);
export const saveDraft = (key, sections, baseRev) => call(`/pages/${key}/draft`, { method: 'PATCH', body: JSON.stringify({ sections, baseRev }) });
export const publishPage = (key) => call(`/pages/${key}/publish`, { method: 'POST' });
export const discardDraft = (key) => call(`/pages/${key}/discard`, { method: 'POST' });

export const listEntries = (collection) => call(`/collections/${collection}/_list`);
export const createEntry = (collection, body = {}) => call(`/collections/${collection}`, { method: 'POST', body: JSON.stringify(body) });
export const deleteEntry = (collection, slug) => call(`/collections/${collection}/${slug}`, { method: 'DELETE' });
export const getEntryDraft = (collection, slug) => call(`/collections/${collection}/${slug}/draft`);
export const saveEntryDraft = (collection, slug, data, baseRev) => call(`/collections/${collection}/${slug}/draft`, { method: 'PATCH', body: JSON.stringify({ data, baseRev }) });
export const publishEntry = (collection, slug) => call(`/collections/${collection}/${slug}/publish`, { method: 'POST' });
