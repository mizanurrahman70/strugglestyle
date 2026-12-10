// Site-side client for the CMS API in backend/ (spec: cms-site-integration). Server-only: it runs while rendering.
// The API serves published content only; the website never holds a secret to read it.
import 'server-only';

const REVALIDATE_SECONDS = 300;

export const cmsUrl = () => (process.env.CMS_API_URL || '').replace(/\/+$/, '');

// Last good response per URL: when a revalidation refetch fails, the page keeps the content it already had.
const lastGood = new Map();

/** GET `${CMS_API_URL}${path}`. Throws on a non-2xx answer when there is no earlier good response. */
export async function fetchCms(path, { tags = [], fresh = false } = {}) {
  const base = cmsUrl();
  if (!base) throw new Error('CMS_API_URL is not set');
  const url = `${base}${path}`;
  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' }, ...(fresh ? { cache: 'no-store' } : { next: { tags, revalidate: REVALIDATE_SECONDS } }) });
    if (!res.ok) throw new Error(`${path} responded ${res.status}`);
    const json = await res.json();
    lastGood.set(url, json);
    return json;
  } catch (error) {
    if (!lastGood.has(url)) throw error;
    console.error(`[cms] request failed, serving the last good response: ${error?.message ?? error}`);
    return lastGood.get(url);
  }
}

/** Runs the CMS call; uses the local data when CMS_API_URL is unset or the call fails with nothing cached. */
export async function fromCms(cmsFn, localFn) {
  if (!cmsUrl()) return localFn();
  try {
    return await cmsFn();
  } catch (error) {
    console.error(`[cms] request failed: ${error?.message ?? error}`);
    return localFn();
  }
}

/** `{ key, sections, publishedAt }`. Tag `page:<key>`. */
export const getPage = (key) => fetchCms(`/pages/${encodeURIComponent(key)}`, { tags: [`page:${key}`] });

/** The entries of a collection, in the order the API returns them. Tag `collection:<name>`. `fresh` skips the cache (the editor). */
export async function getCollection(name, { fresh = false } = {}) {
  const { entries } = await fetchCms(`/collections/${encodeURIComponent(name)}`, { tags: [`collection:${name}`], fresh });
  return entries;
}

/** A page's published document, or null when the CMS is not configured or has no such page (the site then renders from local data). */
export async function loadPage(key) {
  if (!cmsUrl()) return null;
  try {
    return await getPage(key);
  } catch (error) {
    // A page the CMS has not created yet (404) is normal: the site shows its local content, quietly.
    if (!/responded 404/.test(error?.message ?? '')) console.error(`[cms] ${key} page unavailable, using local data: ${error?.message ?? error}`);
    return null;
  }
}
