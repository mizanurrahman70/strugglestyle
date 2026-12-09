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
  // Site-wide content (header, footer, contact, SEO). It has no public page of its own.
  settings: { label: 'Site settings', path: null },
});

export const PAGE_KEYS = Object.freeze(Object.keys(PAGES));

export const isPageKey = (key) => typeof key === 'string' && Object.hasOwn(PAGES, key);

/** The editor URL for a page key, or null for pages with no public path. */
export const editPathFor = (key) => {
  if (!isPageKey(key) || PAGES[key].path === null) return null;
  return PAGES[key].path === '/' ? '/edit' : `/edit${PAGES[key].path}`;
};
