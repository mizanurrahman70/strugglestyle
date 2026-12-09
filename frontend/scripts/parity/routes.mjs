// Next.js route -> legacy page that it must match (spec: design-parity, site-routing).
export const ROUTES = {
  '/': 'index.html',
  '/products': 'products.html',
  '/products/denim': 'products/denim.html',
  '/products/woven': 'products/woven.html',
  '/manufacturing': 'manufacturing.html',
  '/sustainability': 'sustainability.html',
  '/about': 'about.html',
  '/news': 'news.html',
  '/news/denim-finishing': 'article.html?story=denim-finishing',
  '/news/cotton-choices': 'article.html?story=cotton-choices',
  '/news/buyer-guide': 'article.html?story=buyer-guide',
  '/news/quality-checks': 'article.html?story=quality-checks',
  '/quote': 'quote.html',
};

export const WIDTHS = [375, 768, 1280, 1440];

export const slug = (route) => (route === '/' ? 'home' : route.slice(1).replace(/\//g, '__'));
