// The page documents for the content the site has today: each page's list of sections (design D2).
// Home's process flow and categories are links to the sections that own that content, on Manufacturing and
// Products, so the text is stored once and edited in one place (design D13).
import { registry } from '@strugglestyle/sections';
import { homeProps } from './home.js';

/** Section ids are fixed, so seeding again finds the same sections. */
export const IDS = Object.freeze({ procurement: 'procurement', productCategories: 'categories' });

const own = (id, type, props, display) => ({
  id,
  type,
  v: registry.get(type).version,
  hidden: false,
  props,
  ...(display ? { display } : {}),
});
const linked = (id, type, page, sectionId, display) => ({ id, type, hidden: false, link: { page, sectionId }, display });

/** @returns {Record<'manufacturing' | 'products' | 'home', object[]>} Seed order: owners first, then the page that links. */
export function pageSections(data) {
  const p = homeProps(data);
  return {
    // The page that owns the process flow. Its other sections are added by the full page seed (task 4.3).
    manufacturing: [own(IDS.procurement, 'processFlow', p.processFlow, { mode: 'page' })],
    // The page that owns the category carousel. Its other sections are added by the full page seed (task 4.3).
    products: [own(IDS.productCategories, 'categories', p.categories, { variant: 'products' })],
    home: [
      own('hero', 'hero', p.hero),
      own('proof-stats', 'proofStats', p.proofStats),
      own('swatch-studio', 'swatchStudio', p.swatchStudio),
      linked('process', 'processFlow', 'manufacturing', IDS.procurement, { mode: 'home' }),
      linked('categories', 'categories', 'products', IDS.productCategories, { variant: 'home' }),
      own('certifications', 'certifications', p.certifications),
      own('brands-reach', 'brandsReach', p.brandsReach),
      own('latest-news', 'latestNews', p.latestNews),
      own('quote-band', 'quoteBand', p.quoteBand),
    ],
  };
}

export const SEED_PAGE_ORDER = ['manufacturing', 'products', 'home'];
