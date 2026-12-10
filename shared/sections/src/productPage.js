// The sections a product page starts with: the look builder, with the example collections (Denim's), and the
// "You may also like" cards. A product added under "Product categories" gets these the first time its page is
// opened, and the site shows them until the page is published.
import productBuilder from '../types/productBuilder.js';
import relatedLooks from '../types/relatedLooks.js';

/** @param {string} slug The category slug, for example `swimwear`. */
export const productPageSections = (slug) => [
  { id: 'builder', type: productBuilder.type, v: productBuilder.version, hidden: false, props: { ...productBuilder.defaults(), product: slug } },
  { id: 'related', type: relatedLooks.type, v: relatedLooks.version, hidden: false, props: relatedLooks.defaults() },
];
