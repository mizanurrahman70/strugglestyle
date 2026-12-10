// Products page and product-builder service. Reads data/lookbook.js and data/productBuilder.js.
import 'server-only';
import { cache } from 'react';
import { looks } from '../../data/lookbook.js';
import { productBuilders } from '../../data/productBuilder.js';
import { toMedia } from '../../utils/media.js';

// The lookbook ring.
export const getLookbook = cache(async () => looks.map((l) => ({ ...l, image: toMedia(l.image) })));

// The collection tabs for a product page: every style has `details` (media objects, possibly empty).
export const getCollections = cache(async (slug) =>
  (productBuilders[slug]?.styles ?? []).map((s) => ({ ...s, details: (s.details ?? []).map((d) => toMedia(d)) })),
);

// What every product page's builder shares: the catalogue without the page identity and the tabs.
const { slug: _s, name: _n, category: _c, seoKey: _k, styles: _t, ...localBase } = productBuilders.woven;

// A page's builder options, rates and related cards.
export const getBuilderBase = cache(async () => localBase);

// The builder catalogue for a product page, or null for an unknown slug (the route then 404s).
export const getProductBuilder = cache(async (slug) => {
  const local = productBuilders[slug];
  if (!local) return null;
  const { slug: id, name, category, seoKey } = local;
  return { slug: id, name, category, seoKey, ...(await getBuilderBase(slug)), styles: await getCollections(slug) };
});

export const getProductBuilderSlugs = cache(async () => Object.keys(productBuilders));
