// Page metadata for Next.js `metadata` / `viewport` exports (spec: content-data-layer, "Per-page metadata").
// Titles and descriptions come from the content layer (data/settings.js pageSeo), so Strapi can own them.
import 'server-only';
import { getPageSeo, getSiteSettings } from '../settings/index.js';

// Metadata for a page key (home, products, about, article, productWoven …).
export async function buildMetadata(key, overrides = {}) {
  const { title, description } = await getPageSeo(key);
  return { title, description, ...overrides };
}

// Viewport + theme colour: the product pages (green palette) use the green browser chrome colour.
export async function buildViewport(key) {
  const { seo } = await getSiteSettings();
  const product = typeof key === 'string' && key.startsWith('product');
  return { width: 'device-width', initialScale: 1, themeColor: product ? seo.productThemeColor : seo.themeColor };
}
