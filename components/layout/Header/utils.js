// Header logic as pure functions (design D4/D10).
//
// Legacy behaviour (verified in legacy/*.html):
//  - Home: transparent over the dark hero with a top scrim; turns solid once scrollY > 40.
//  - Products, Manufacturing, Sustainability, About, News, Quote: no dark hero, so the header is
//    solid from load (`hdr.classList.add('scrolled')`).
//  - Article pages and the denim/woven product pages have their own header design, always solid.

// 'home' | 'solid' | 'doc' | 'article' | 'product'
export function headerVariant(pathname) {
  if (pathname === '/') return 'home';
  // Sustainability and About share a header: current-page underline and a translucent mobile panel.
  if (pathname === '/sustainability' || pathname === '/about') return 'doc';
  if (/^\/news\/[^/]+/.test(pathname)) return 'article';
  // Only the two real product pages; /products/sweater etc. are 404s and keep the standard header.
  if (/^\/products\/(denim|woven)\/?$/.test(pathname)) return 'solid'; // same header as the rest of the site
  return 'solid';
}

// Which main-nav item is the current page (marks aria-current="page").
export function isActive(href, pathname) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Solid once scrolled past this many px (legacy: scrollY > 40).
export const SCROLL_THRESHOLD = 40;

// Header is drawn solid when it always is for the page, when scrolled, or when the menu is open.
export function isSolid({ variant, scrolled, open }) {
  return variant !== 'home' || scrolled || open;
}
