// REST queries for the product pages (design D3). Only the collection tabs come from Strapi; the builder's
// garments, fabrics and pricing stay in data/productBuilder.js.
import { path } from '../cms/strapi.js';

export const Q = {
  looks: () =>
    path(
      'looks',
      { sort: 'order:asc', populate: { category: true, image: true, pieces: { populate: { swatch: true } } } },
      { collection: true },
    ),
  collections: (slug) =>
    path(
      'product-collections',
      { filters: { category: { slug: { $eq: slug } } }, sort: 'order:asc', populate: { thumb: true, details: true } },
      { collection: true },
    ),
  // Every published builder: the default (no category) and any category's own. At most six, so one request serves all pages.
  builders: path(
    'product-builders',
    {
      populate: {
        category: { fields: ['slug', 'name'] },
        garments: true,
        fabrics: { populate: { colours: true } },
        washes: true,
        sizeTypes: true,
        shippingMethods: true,
        volumeTiers: true,
        related: { populate: { category: true, photo: true, hoverPhoto: true } },
      },
    },
    { collection: true },
  ),
};
