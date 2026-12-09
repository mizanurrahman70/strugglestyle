// Strapi webhook -> cache tags (design D7). Tags match the `tags` each service passes to fetchStrapi:
// single types use their singular name, collections their plural.
import { createHash, timingSafeEqual } from 'node:crypto';

const SINGLES = ['site-setting', 'home-page', 'manufacturing-page', 'sustainability-page', 'about-page', 'news-page', 'quote-page'];
const COLLECTIONS = {
  article: 'articles',
  brand: 'brands',
  category: 'categories',
  certification: 'certifications',
  fabric: 'fabrics',
  factory: 'factories',
  look: 'looks',
  market: 'markets',
  office: 'offices',
  'order-process-step': 'order-process-steps',
  partner: 'partners',
  'product-builder': 'product-builders',
  'partner-country': 'partner-countries',
  'product-collection': 'product-collections',
  'team-member': 'team-members',
};
export const ALL_TAGS = [...SINGLES, ...Object.values(COLLECTIONS)];

// Webhook body -> tags to revalidate. Any media event clears everything (images sit in many pages);
// an unknown model (for example the admin's "Trigger" test) clears nothing.
export function tagsForEvent(body) {
  const event = String(body?.event ?? '');
  if (event.startsWith('media.') || body?.model === 'file' || body?.uid === 'plugin::upload.file') return ALL_TAGS;
  const model = body?.model;
  if (SINGLES.includes(model)) return [model];
  return COLLECTIONS[model] ? [COLLECTIONS[model]] : [];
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
    const tags = tagsForEvent(body);
    for (const tag of tags) revalidate(tag, 'max');
    return Response.json({ revalidated: true, tags });
  };
