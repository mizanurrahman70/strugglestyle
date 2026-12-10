// The editable pages. A page document is identified by its key (spec: page-content-store).
// `path` is the public URL; the editor lives at `/edit` + path (home at `/edit`).

export const PAGES = Object.freeze({
  home: { label: 'Home', path: '/' },
  about: { label: 'About', path: '/about' },
  manufacturing: { label: 'Manufacturing', path: '/manufacturing' },
  sustainability: { label: 'Sustainability', path: '/sustainability' },
  news: { label: 'News', path: '/news' },
  quote: { label: 'Quote', path: '/quote' },
  products: { label: 'Products', path: '/products' },
  // The product pages (the look builder). Their slugs are the category slugs, which are locked.
  productWoven: { label: 'Woven', path: '/products/woven' },
  productDenim: { label: 'Denim', path: '/products/denim' },
  productLingerie: { label: 'Lingerie', path: '/products/lingerie' },
  productSweater: { label: 'Sweater', path: '/products/sweater' },
  productKnit: { label: 'Knit', path: '/products/knit' },
  // Site-wide content (header, footer, contact, SEO). It has no public page of its own.
  settings: { label: 'Site settings', path: null },
});

export const PAGE_KEYS = Object.freeze(Object.keys(PAGES));

export const isPageKey = (key) => typeof key === 'string' && Object.hasOwn(PAGES, key);

/** The product pages' keys, in the order of the category carousel. */
export const PRODUCT_PAGE_KEYS = Object.freeze(['productLingerie', 'productDenim', 'productSweater', 'productWoven', 'productKnit']);

/** The page key for a product slug (`denim` -> `productDenim`), or null. */
export const productPageKey = (slug) => PRODUCT_PAGE_KEYS.find((k) => PAGES[k].path === `/products/${slug}`) ?? null;

/** The editor URL for a page key, or null for pages with no public path. */
export const editPathFor = (key) => {
  if (!isPageKey(key) || PAGES[key].path === null) return null;
  return PAGES[key].path === '/' ? '/edit' : `/edit${PAGES[key].path}`;
};
