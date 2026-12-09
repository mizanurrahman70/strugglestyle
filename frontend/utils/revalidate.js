// CMS API -> cache tags (spec: cms-site-integration). After a publish the API posts `{ tags: [...] }` with the
// shared secret; the tags are the ones `services/cms/api.js` puts on its fetches: `page:<key>`,
// `collection:<name>` and `entry:<name>:<slug>`.
import { createHash, timingSafeEqual } from 'node:crypto';

const TAG = /^(page|collection|entry):[A-Za-z0-9_-]+(:[A-Za-z0-9_-]+)?$/;
const MAX_TAGS = 100;

/** The valid tags in a request body, without duplicates. Anything that is not a known tag shape is dropped. */
export function tagsFromBody(body) {
  const list = Array.isArray(body?.tags) ? body.tags : [];
  return [...new Set(list.filter((t) => typeof t === 'string' && TAG.test(t)))].slice(0, MAX_TAGS);
}

// Constant-time comparison (both sides hashed so the lengths match).
export function secretMatches(given, expected) {
  if (!expected || typeof given !== 'string') return false;
  const h = (s) => createHash('sha256').update(s).digest();
  return timingSafeEqual(h(given), h(expected));
}

// POST handler factory: the route passes the real revalidateTag, tests pass a spy.
export const createRevalidateHandler = ({ getSecret, revalidate }) =>
  async function POST(request) {
    if (!secretMatches(request.headers.get('x-revalidate-secret'), getSecret())) {
      return Response.json({ revalidated: false, error: 'unauthorized' }, { status: 401 });
    }
    let body = null;
    try {
      body = await request.json();
    } catch {}
    const tags = tagsFromBody(body);
    for (const tag of tags) revalidate(tag, 'max');
    return Response.json({ revalidated: true, tags });
  };
