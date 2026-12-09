// REST queries for this content type: explicit populate, nothing over-fetched (design D6).
// Single types use the singular API name, collections the plural.
import { path } from '../cms/strapi.js';

export const Q = {
  markets: path('markets', { sort: 'order:asc' }, { collection: true }),
  brands: path('brands', { sort: 'order:asc', populate: { logo: true, market: true } }, { collection: true }),
  categories: path('categories', { sort: 'order:asc', populate: { image: true, productImage: true, gallery: true, clip: true } }, { collection: true }),
  certifications: path('certifications', { sort: 'order:asc', populate: { logo: true } }, { collection: true }),
  fabrics: path('fabrics', { sort: 'order:asc', populate: { colours: true } }, { collection: true }),
};
