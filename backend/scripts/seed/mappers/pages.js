// The page documents for the content the site has today: each page's list of sections (design D2).
// Home's process flow and categories are links to the sections that own that content, on Manufacturing and
// Products, so the text is stored once and edited in one place (design D13).
import { registry } from '@strugglestyle/sections';
import { homeProps } from './home.js';
import { otherProps } from './others.js';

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

/** @returns {Record<string, object[]>} Seed order: owners first, then the page that links. */
export function pageSections(data) {
  const p = homeProps(data);
  const o = otherProps(data);
  return {
    // The page that owns the process flow (it comes first on the page).
    manufacturing: [
      own(IDS.procurement, 'processFlow', p.processFlow, { mode: 'page' }),
      own('production-capacity', 'mfgIntro', o.manufacturing.mfgIntro),
      own('factories', 'factoryGlance', o.manufacturing.factoryGlance),
      own('partners', 'partners', o.manufacturing.partners),
      own('cta', 'poCta', o.manufacturing.poCta, { hover: 'green', motion: 'full', compactAt: 'lt-760' }),
    ],
    // The page that owns the category carousel (it comes first on the page).
    products: [own(IDS.productCategories, 'categories', p.categories, { variant: 'products' }), own('lookbook', 'lookbook', registry.get('lookbook').defaults())],
    about: [
      own('title', 'pageTitle', o.about.pageTitle),
      own('ceo-message', 'ceoMessage', o.about.ceoMessage),
      own('journey', 'journey', o.about.journey),
      own('team', 'team', o.about.team),
      own('locations', 'locations', o.about.locations),
      own('cta', 'poCta', o.about.poCta),
    ],
    sustainability: [
      own('intro', 'sustainabilityIntro', o.sustainability.intro),
      ...o.sustainability.rows.map((row, i) => own(row.key, 'contentRow', row.props, i === 0 ? { fullHeight: true } : undefined)),
      own('cta', 'poCta', o.sustainability.poCta),
    ],
    news: [own('news-grid', 'newsGrid', o.news.newsGrid)],
    quote: [own('quote-request', 'quoteRequest', o.quote.quoteRequest)],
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

export const SEED_PAGE_ORDER = ['manufacturing', 'products', 'about', 'sustainability', 'news', 'quote', 'home'];
