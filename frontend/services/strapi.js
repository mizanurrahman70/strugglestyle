// Site-side Strapi client (design D6). Server-only: the API token never reaches the browser.
import 'server-only';

const REVALIDATE_SECONDS = 300;

export const strapiUrl = () => (process.env.STRAPI_URL || '').replace(/\/+$/, '');

// Last good response per URL. Next's data cache does not help when a revalidation refetch fails (the
// page then regenerates from whatever the service returns), so a failure serves this copy instead.
// The local data is used only when there is no good response yet (first build, or a cold server).
const lastGood = new Map();

// GET `${STRAPI_URL}/api${path}` with the bearer token. Throws on non-2xx when there is no earlier good
// response. Next stores only 200 responses in its fetch data cache (patch-fetch.js), so errors are never cached.
export async function fetchStrapi(path, { tags = [] } = {}) {
  const base = strapiUrl();
  if (!base) throw new Error('STRAPI_URL is not set');
  const token = process.env.STRAPI_API_TOKEN;
  const url = `${base}/api${path}`;
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      next: { tags, revalidate: REVALIDATE_SECONDS },
    });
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

// Runs the CMS path; falls back to local data when STRAPI_URL is unset or the CMS call fails.
export async function fromCms(cmsFn, localFn) {
  if (!strapiUrl()) return localFn();
  try {
    return await cmsFn();
  } catch (error) {
    console.error(`[cms] request failed: ${error?.message ?? error}`);
    return localFn();
  }
}

// Strapi query string from a nested object: { populate: { a: { populate: '*' } } } -> populate[a][populate]=*.
export function query(params, prefix = '') {
  const parts = [];
  for (const [key, value] of Object.entries(params ?? {})) {
    const name = prefix ? `${prefix}[${key}]` : key;
    if (value && typeof value === 'object') parts.push(query(value, name));
    else if (value !== undefined) parts.push(`${encodeURIComponent(name).replace(/%5B/g, '[').replace(/%5D/g, ']')}=${encodeURIComponent(value)}`);
  }
  return parts.filter(Boolean).join('&');
}

// Path + query for a content type. Collections ask for 200 rows (the default page is 25).
export const path = (api, params, { collection = false } = {}) =>
  `/${api}?${query({ ...(collection ? { 'pagination[pageSize]': 200 } : {}), ...params })}`;
