// Products page and product-builder service.
// Strapi: collection `product-collection` (the collection tabs and their detail photos) and single type
// `product-builder` (garments, fabrics, washes, sizes, rates, related cards: a default plus optional per-category entries). The lookbook stays in data/*.js.
import 'server-only';
import { cache } from 'react';
import { looks } from '../../data/lookbook.js';
import { productBuilders } from '../../data/productBuilder.js';
import { toMedia } from '../../utils/media.js';
import { rows } from '../cms/normalize.js';
import { fetchStrapi, fromCms } from '../cms/strapi.js';
import { normalizeBuilder, normalizeCollections, normalizeLooks } from './normalizer.js';
import { Q } from './queries.js';

const localLooks = () => looks.map((l) => ({ ...l, image: toMedia(l.image) }));

// The lookbook ring. Falls back to the local looks when the CMS is unset, down or has none yet.
export const getLookbook = cache(async () =>
  fromCms(
    async () => {
      const list = normalizeLooks(await fetchStrapi(Q.looks(), { tags: ['looks'] }));
      return list.length ? list : localLooks();
    },
    localLooks,
  ),
);

// Local styles in the CMS shape: every style has `details` (media objects, possibly empty).
const localStyles = (slug) =>
  (productBuilders[slug]?.styles ?? []).map((s) => ({ ...s, details: (s.details ?? []).map((d) => toMedia(d)) }));

// The collection tabs for a product page. Falls back to the local styles when the CMS is unset or down,
// and also when it has no collection for this page, so an unseeded CMS never leaves a page without tabs.
export const getCollections = cache(async (slug) =>
  fromCms(
    async () => {
      const styles = normalizeCollections(await fetchStrapi(Q.collections(slug), { tags: ['product-collections'] }));
      return styles.length ? styles : localStyles(slug);
    },
    () => localStyles(slug),
  ),
);

// What every product page's builder shares: the local catalogue without the page identity and the tabs.
const { slug: _s, name: _n, category: _c, seoKey: _k, styles: _t, ...localBase } = productBuilders.woven;

// Every published Product Builder entry. Empty when the CMS is unset or down (the local data then applies).
const getBuilders = cache(async () =>
  fromCms(async () => rows(await fetchStrapi(Q.builders, { tags: ['product-builders'] })), () => []),
);

// A page's builder options, rates and related cards, from the first of these the calculator can use:
// the page's own category entry, the default entry (no category), the local data. A bad category entry therefore
// only affects its own page. The look and swatch paths, quote link and first selection are code-bound and always
// come from the local data (design D3).
export const getBuilderBase = cache(async (slug) => {
  const entries = await getBuilders();
  const own = entries.filter((e) => e.category?.slug === slug);
  const defaults = entries.filter((e) => !e.category);
  for (const entry of [...own, ...defaults]) {
    try {
      return { ...localBase, ...normalizeBuilder(entry) };
    } catch (error) {
      console.error(`[cms] product builder "${entry.name ?? entry.id}" not used: ${error?.message ?? error}`);
    }
  }
  return localBase;
});

// The builder catalogue for a product page, or null for an unknown slug (the route then 404s).
// Only built-in slugs have a page: a CMS category or collection never creates one.
export const getProductBuilder = cache(async (slug) => {
  const local = productBuilders[slug];
  if (!local) return null;
  const { slug: id, name, category, seoKey } = local;
  return { slug: id, name, category, seoKey, ...(await getBuilderBase(slug)), styles: await getCollections(slug) };
});

export const getProductBuilderSlugs = cache(async () => Object.keys(productBuilders));
