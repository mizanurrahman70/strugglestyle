// The page documents for the content the site has today: each page's list of sections (design D2).
// Home's process flow and categories are links to the sections that own that content, on Manufacturing and
// Products, so the text is stored once and edited in one place (design D13).
import { PAGES, PRODUCT_PAGE_KEYS, registry } from '@strugglestyle/sections';
import { image } from '../lib/images.js';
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
    products: [
      own(IDS.productCategories, 'categories', p.categories, { variant: 'products' }),
      own('lookbook', 'lookbook', registry.get('lookbook').defaults()),
    ],
    ...productPages(data.productBuilder.productBuilders),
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

export const SEED_PAGE_ORDER = ['manufacturing', 'products', ...PRODUCT_PAGE_KEYS, 'about', 'sustainability', 'news', 'quote', 'home'];

const pct = (fraction) => Math.round(fraction * 10000) / 100;

/**
 * A product page's collection tabs from data/productBuilder.js: one tab per style, each with the whole builder
 * (tuples become objects, fractions whole percentages), opening on the outfit the style put on the avatar.
 */
export function tabsFromData(b) {
  const { pricing, initial } = b;
  const builder = {
    garments: b.garments.map((g) => ({
      id: g.id,
      type: g.type,
      label: g.label,
      code: g.code,
      moq: g.moq,
      leadMin: g.lead[0],
      leadMax: g.lead[1],
      use: g.use,
      cm: g.cm,
      focusY: g.focus[0],
      focusZoom: g.focus[1],
      build: [...g.build],
    })),
    fabrics: b.fabrics.map((x) => ({
      id: x.id,
      label: x.label,
      short: x.short,
      code: x.code,
      comp: x.comp,
      g: x.g,
      perKg: x.perKg,
      weave: x.weave,
      care: x.care,
      colours: x.colours.map(([id, label, hex]) => ({ id, label, hex })),
    })),
    // The site opened on the rinse wash, the standard sizes and sea freight.
    washes: b.washes.map(([id, label, note, cost]) => ({ label, note, cost, selected: id === 'rinse' })),
    sizeTypes: b.sizeTypes.map(([id, label, run, extra]) => ({ label, run, extra: pct(extra), selected: id === 'standard' })),
    pricing: {
      wastage: pct(pricing.wastage),
      trims: pricing.trims,
      packing: pricing.packing,
      packKg: pricing.packKg,
      margin: pct(pricing.margin),
      smallRunStep: pct(pricing.smallRun[0]),
      smallRunCap: pct(pricing.smallRun[1]),
      gsmMin: pricing.gsmRange[0],
      gsmMax: pricing.gsmRange[1],
      volume: pricing.volume.map(([from, discount]) => ({ label: `${from.toLocaleString('en-US')}+ pcs`, from, discount: pct(discount) })),
      shipping: pricing.shipping.map((x) => ({ label: x.label, perKg: x.perKg, min: x.min, days: x.days, selected: x.id === 'sea' })),
    },
    // The render files cover these garments, fabrics and colours, so no picture needs uploading.
    pictures: [],
  };
  return b.styles.map((st) => ({
    label: st.label,
    thumb: image({ url: st.thumb, alt: '' }),
    ...structuredClone(builder),
    initial: { full: '', top: st.top ?? '', bottom: st.bottom ?? '', fabric: initial.fabric, colour: initial.colour },
  }));
}

/**
 * Each product page: its look builder and its "You may also like" cards. Every page starts with the Denim page's
 * collections as the example; the name, card photo and summary come from the product's category entry.
 */
function productPages(builders) {
  const text = registry.get('productBuilder').defaults().text;
  const related = registry.get('relatedLooks').defaults();
  const example = tabsFromData(builders.denim);
  return Object.fromEntries(
    PRODUCT_PAGE_KEYS.map((key) => {
      const b = Object.values(builders).find((x) => PAGES[key].path === `/products/${x.slug}`);
      const relatedProps = {
        ...related,
        items: b.related.map((r) => ({
          label: r.label,
          cat: r.cat,
          moq: r.moq,
          photo: image({ url: r.photo, alt: r.label }),
          hover: image({ url: r.alt, alt: '' }),
          link: { label: 'View', href: r.href },
        })),
      };
      const builder = { product: b.slug, collections: structuredClone(example), text };
      return [key, [own('builder', 'productBuilder', builder), own('related', 'relatedLooks', relatedProps)]];
    }),
  );
}
