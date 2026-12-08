// Catalogue content: categories, brands and markets, certifications, swatches.
// Strapi later: /api/categories, /api/brands, /api/markets, /api/certifications, /api/fabrics.
import 'server-only';
import { cache } from 'react';
import { categories, categoriesIntro } from '../data/categories.js';
import { brands, markets, reachIntro } from '../data/brands.js';
import { certifications, certificationsIntro } from '../data/certifications.js';
import { swatches, swatchesIntro } from '../data/swatches.js';
import { toMedia } from '../utils/media.js';

export const getCategories = cache(async () =>
  categories.map((c) => ({ ...c, image: toMedia(c.image), clip: c.clip ? { ...c.clip } : null })),
);
export const getCategoriesIntro = cache(async () => categoriesIntro);

export const getBrands = cache(async () => brands.map((b) => ({ ...b, logo: toMedia(b.logo, b.name) })));
export const getMarkets = cache(async () => markets);
export const getReachIntro = cache(async () => reachIntro);

export const getCertifications = cache(async () =>
  certifications.map((c) => ({ ...c, logo: toMedia(c.logo, c.name) })),
);
export const getCertificationsIntro = cache(async () => certificationsIntro);

export const getSwatches = cache(async () => swatches);
export const getSwatchesIntro = cache(async () => swatchesIntro);
