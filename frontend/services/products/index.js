// Products page and product-builder service.
// Strapi later: /api/looks?populate=*, /api/product-builders?filters[slug][$eq]=…
import 'server-only';
import { cache } from 'react';
import { looks } from '../../data/lookbook.js';
import { productBuilders } from '../../data/productBuilder.js';
import { toMedia } from '../../utils/media.js';

export const getLookbook = cache(async () => looks.map((l) => ({ ...l, image: toMedia(l.image) })));

// The builder catalogue for a product page, or null for an unknown slug (the route then 404s).
export const getProductBuilder = cache(async (slug) => productBuilders[slug] ?? null);

export const getProductBuilderSlugs = cache(async () => Object.keys(productBuilders));
