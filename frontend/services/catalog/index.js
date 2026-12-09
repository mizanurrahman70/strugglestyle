// Catalogue content: categories, brands and markets, certifications, swatches. Strapi: collections
// category, brand, market, certification, fabric; section intros come from the Home Page. Falls back to data/*.js.
import 'server-only';
import { cache } from 'react';
import { categories, categoriesIntro } from '../../data/categories.js';
import { brands, markets, reachIntro } from '../../data/brands.js';
import { certifications, certificationsIntro } from '../../data/certifications.js';
import { swatches, swatchesIntro } from '../../data/swatches.js';
import { toMedia } from '../../utils/media.js';
import { fetchStrapi, fromCms } from '../cms/strapi.js';
import { Q } from './queries.js';
import { homeFromCms } from '../home/index.js';
import { normalizeBrands, normalizeCategories, normalizeCertifications, normalizeFabrics, normalizeMarkets } from './normalizer.js';

const get = (query, tag) => fetchStrapi(query, { tags: [tag] });

export const getCategories = cache(async () =>
  fromCms(
    async () => normalizeCategories(await get(Q.categories, 'categories')),
    () => categories.map((c) => ({ ...c, image: toMedia(c.image), productImage: toMedia(c.productImage), clip: c.clip ? { ...c.clip } : null })),
  ),
);
export const getCategoriesIntro = cache(async () =>
  fromCms(async () => ({ ...categoriesIntro, ...(await homeFromCms()).categoriesIntro }), () => categoriesIntro),
);

export const getBrands = cache(async () =>
  fromCms(async () => normalizeBrands(await get(Q.brands, 'brands')), () => brands.map((b) => ({ ...b, logo: toMedia(b.logo, b.name) }))),
);
export const getMarkets = cache(async () =>
  fromCms(async () => normalizeMarkets(await get(Q.markets, 'markets'), markets[0]), () => markets),
);
export const getReachIntro = cache(async () =>
  fromCms(async () => ({ ...reachIntro, ...(await homeFromCms()).reachIntro }), () => reachIntro),
);

export const getCertifications = cache(async () =>
  fromCms(
    async () => normalizeCertifications(await get(Q.certifications, 'certifications')),
    () => certifications.map((c) => ({ ...c, logo: toMedia(c.logo, c.name) })),
  ),
);
export const getCertificationsIntro = cache(async () =>
  fromCms(async () => ({ ...certificationsIntro, ...(await homeFromCms()).certificationsIntro }), () => certificationsIntro),
);

export const getSwatches = cache(async () =>
  fromCms(async () => normalizeFabrics(await get(Q.fabrics, 'fabrics')), () => swatches),
);
export const getSwatchesIntro = cache(async () =>
  fromCms(async () => ({ ...swatchesIntro, ...(await homeFromCms()).swatchesIntro }), () => swatchesIntro),
);
