// The editable pages. A page document is identified by its key (spec: page-content-store).
// `path` is the public URL; the editor lives at `/edit` + path (home at `/edit`).
import { isValidSlug } from './collection.js';

export const PAGES = Object.freeze({
  home: { label: 'Home', path: '/' },
  about: { label: 'About', path: '/about' },
  manufacturing: { label: 'Manufacturing', path: '/manufacturing' },
  sustainability: { label: 'Sustainability', path: '/sustainability' },
  news: { label: 'News', path: '/news' },
  quote: { label: 'Quote', path: '/quote' },
  products: { label: 'Products', path: '/products' },
  // The first product pages (the look builder), under the keys they were created with. A product added later under
  // "Product categories" gets the key `product-<slug>` (see productPageKey): its page exists as soon as it does.
  productWoven: { label: 'Woven', path: '/products/woven' },
  productDenim: { label: 'Denim', path: '/products/denim' },
  productLingerie: { label: 'Lingerie', path: '/products/lingerie' },
  productSweater: { label: 'Sweater', path: '/products/sweater' },
  productKnit: { label: 'Knit', path: '/products/knit' },
  // Site-wide content (header, footer, contact, SEO). It has no public page of its own.
  settings: { label: 'Site settings', path: null },
});

export const PAGE_KEYS = Object.freeze(Object.keys(PAGES));

/** The first product pages' keys, in the order of the category carousel. */
export const PRODUCT_PAGE_KEYS = Object.freeze(['productLingerie', 'productDenim', 'productSweater', 'productWoven', 'productKnit']);

/** What `pages` names in a section definition to allow it on every product page, the ones added later included. */
export const PRODUCT_PAGES = 'product';

const PRODUCT_PREFIX = 'product-';
const FIRST_PRODUCTS = Object.freeze(Object.fromEntries(PRODUCT_PAGE_KEYS.map((k) => [PAGES[k].path.slice('/products/'.length), k])));

/** The page key for a product slug: `denim` -> `productDenim`, `swimwear` -> `product-swimwear`. Null for a bad slug. */
export const productPageKey = (slug) => (isValidSlug(slug) ? (FIRST_PRODUCTS[slug] ?? `${PRODUCT_PREFIX}${slug}`) : null);

/** The product slug a page key is for, or null when it is not a product page. */
export function productSlugOf(key) {
  if (typeof key !== 'string') return null;
  if (PRODUCT_PAGE_KEYS.includes(key)) return PAGES[key].path.slice('/products/'.length);
  if (!key.startsWith(PRODUCT_PREFIX)) return null;
  const slug = key.slice(PRODUCT_PREFIX.length);
  return isValidSlug(slug) && !FIRST_PRODUCTS[slug] ? slug : null;
}

export const isProductPageKey = (key) => productSlugOf(key) !== null;

export const isPageKey = (key) => typeof key === 'string' && (Object.hasOwn(PAGES, key) || isProductPageKey(key));

/** `{ label, path }` for any page key, product pages added later included; null for an unknown key. */
export function pageOf(key) {
  if (typeof key === 'string' && Object.hasOwn(PAGES, key)) return PAGES[key];
  const slug = productSlugOf(key);
  return slug ? { label: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '), path: `/products/${slug}` } : null;
}

/** The page key a public path belongs to (`/products/swimwear` -> `product-swimwear`), or null. */
export function pageKeyForPath(path) {
  const clean = typeof path === 'string' ? path.replace(/\/+$/, '') || '/' : null;
  if (!clean) return null;
  const fixed = Object.keys(PAGES).find((k) => PAGES[k].path === clean);
  if (fixed) return fixed;
  const m = /^\/products\/([^/]+)$/.exec(clean);
  return m ? productPageKey(m[1]) : null;
}

/** True when a section definition may be used on this page. */
export const allowsPage = (def, key) => def.pages.includes(key) || (def.pages.includes(PRODUCT_PAGES) && isProductPageKey(key));

/** The editor URL for a page key, or null for pages with no public path. */
export const editPathFor = (key) => {
  const page = pageOf(key);
  if (!page || page.path === null) return null;
  return page.path === '/' ? '/edit' : `/edit${page.path}`;
};
