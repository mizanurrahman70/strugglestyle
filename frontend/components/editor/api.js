// Calls from the editor to the CMS API, through the site's own /cms rewrite (same origin).

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error?.message ?? `Request failed (${status})`);
    this.status = status;
    this.code = body?.error?.code;
    this.details = body?.error?.details;
  }
}

async function call(path, options) {
  const res = await fetch(`/cms${path}`, { ...options, headers: { 'content-type': 'application/json' }, cache: 'no-store' });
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
