// The resolvers turn seeded CMS content back into what the components took before the CMS: compared here with
// the same data/*.js files the seed was built from, so a field the seed or a resolver drops shows up.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadData } from '../../../backend/scripts/seed/lib/load-data.js';
import { collectionEntries } from '../../../backend/scripts/seed/mappers/collections.js';
import { homeProps } from '../../../backend/scripts/seed/mappers/home.js';
import * as r from './resolve.js';

const data = await loadData(['home', 'categories', 'swatches', 'manufacturing', 'certifications', 'brands', 'news', 'lookbook', 'productBuilder']);
const entries = collectionEntries(data);
const props = homeProps(data);
const urlOf = (m) => (m?.url ? `/${m.url.replace(/^\//, '')}` : null);

test('the hero keeps every slide, text and picture', () => {
  const { slides } = r.resolveHero(props.hero);
  assert.equal(slides.length, data.home.heroSlides.length);
  slides.forEach((s, i) => {
    const want = data.home.heroSlides[i];
    assert.deepEqual([s.id, s.label, s.titleLines, s.text], [i + 1, want.label, want.titleLines, want.text]);
    assert.equal(s.image.url, urlOf(want.image));
    assert.equal(s.mobileImage?.url ?? null, urlOf(want.mobileImage));
  });
});

test('proof stats keep icon, value and caption and get ids', () => {
  assert.deepEqual(r.resolveProofStats(props.proofStats).stats, data.home.proofStats);
});

test('swatches get their colourways back as [name, colour] pairs', () => {
  const { swatches } = r.resolveSwatchStudio(props.swatchStudio, { fabrics: entries.fabrics });
  assert.equal(swatches.length, data.swatches.swatches.length);
  for (const [i, s] of swatches.entries()) {
    const want = data.swatches.swatches[i];
    assert.deepEqual([s.code, s.name, s.gsm, s.stretch, s.uses], [want.code, want.name, want.gsm, want.stretch, want.uses]);
    assert.deepEqual(s.colors, want.colors);
  }
});

test('process steps: home shows each step\'s own picture, the Manufacturing page the swapped one (step 8)', () => {
  const need = { processSteps: entries.processSteps };
  const home = r.resolveProcessFlow(props.processFlow, need, { mode: 'home' });
  const page = r.resolveProcessFlow(props.processFlow, need, { mode: 'page' });
  assert.equal(home.mode, 'home');
  assert.equal(page.mode, 'page');
  assert.equal(home.process.steps.length, 8);
  home.process.steps.forEach((s, i) => {
    const want = data.manufacturing.processSteps[i];
    assert.deepEqual([s.id, s.phase, s.rail, s.title, s.does, s.you], [want.id, want.phase, want.rail, want.title, want.does, want.you]);
    assert.deepEqual([s.node.number, s.node.terminal, s.node.title], [want.node.number, want.node.terminal, want.node.title]);
    assert.equal(s.node.image, want.node.image ? urlOf({ url: want.node.image }) : null);
  });
  assert.equal(home.process.steps[7].image.url, urlOf(data.manufacturing.processSteps[7].image));
  assert.equal(page.process.steps[7].image.url, urlOf(data.manufacturing.manufacturingProcessImages[8]));
  assert.equal(page.process.steps[0].image.url, home.process.steps[0].image.url);
});

test('categories keep their link, gallery paths and clip', () => {
  const { categories, variant } = r.resolveCategories(props.categories, { categories: entries.categories });
  assert.equal(variant, 'home');
  categories.forEach((c, i) => {
    const want = data.categories.categories[i];
    assert.deepEqual([c.slug, c.name, c.summary, c.href], [want.slug, want.name, want.summary, `/products/${want.slug}`]);
    assert.deepEqual(c.gallery, (want.gallery ?? []).map((u) => urlOf({ url: u })));
    assert.equal(c.clip?.url ?? null, want.clip ? urlOf({ url: want.clip.url }) : null);
    assert.equal(Boolean(c.clip?.placeholder), Boolean(want.clip?.placeholder));
  });
  assert.equal(r.resolveCategories(props.categories, { categories: entries.categories }, { variant: 'products' }).variant, 'products');
});

test('certifications and brands keep their fields, and markets start with the built-in "All markets" pill', () => {
  const { certs } = r.resolveCertifications(props.certifications, { certifications: entries.certifications });
  certs.forEach((c, i) => {
    const want = data.certifications.certifications[i];
    assert.deepEqual([c.name, c.short, c.issuer, c.category, c.validUntil, c.colors], [want.name, want.short, want.issuer, want.category, want.validUntil, want.colors]);
    assert.equal(Boolean(c.renewing), Boolean(want.renewing));
  });
  const reach = r.resolveBrandsReach(props.brandsReach, { brands: entries.brands, markets: entries.markets });
  assert.deepEqual(reach.markets, data.brands.markets);
  assert.deepEqual(reach.brands.map((b) => [b.name, b.market]), data.brands.brands.map((b) => [b.name, b.market ?? null]));
});

test('latest news shows the newest "count" stories as cards', () => {
  const newest = [...entries.news].sort((a, b) => b.data.date.localeCompare(a.data.date));
  const { stories } = r.resolveLatestNews({ intro: {}, count: 4 }, { news: newest });
  assert.equal(stories.length, 4);
  assert.deepEqual(stories.map((s) => s.slug), newest.slice(0, 4).map((e) => e.slug));
  assert.ok(stories[0].cardImage.url && stories[0].title);
});

// The other pages.
test('the CEO letter keeps its paragraphs and pull-quote in order', () => {
  const { ceo } = r.resolveCeoMessage({
    photo: { url: '/a.jpg', alt: 'A' },
    letter: [{ kind: 'paragraph', text: 'One', emphasis: '' }, { kind: 'quote', text: 'Two ', emphasis: 'Three' }],
  });
  assert.deepEqual(ceo.letter, [{ type: 'paragraph', text: 'One' }, { type: 'quote', text: 'Two ', emphasis: 'Three' }]);
  assert.equal(ceo.photo.url, '/a.jpg');
});

test('title parts only carry "em" when emphasised', () => {
  assert.deepEqual(r.resolvePageTitle({ title: [{ text: 'a', em: false }, { text: 'b', em: true }] }).title, [{ text: 'a' }, { text: 'b', em: true }]);
});

test('factory specs become [label, value] pairs and logos keep their size', () => {
  const { factories } = r.resolveFactoryGlance({
    intro: {},
    factories: [{ certsPending: '', certLogos: [{ image: { url: '/c.webp', alt: '' }, alt: 'C', size: 'xw' }, { image: { url: '/d.webp', alt: '' }, alt: 'D', size: 'normal' }], specs: [{ label: 'A', value: 'B' }] }],
  });
  assert.deepEqual(factories[0].specs, [['A', 'B']]);
  assert.equal(factories[0].certsPending, null);
  assert.equal(factories[0].id, 1);
  assert.deepEqual([factories[0].certLogos[0].size, factories[0].certLogos[1].size], ['xw', undefined]);
});

test('a content row is keyed by its section id and an empty anchor becomes none', () => {
  const out = r.resolveContentRow({ anchor: '', title: 't', more: [], checks: [{ lead: 'Bold', rest: ' rest' }], image: { url: '/i.png', alt: '' } }, {}, { fullHeight: true }, { id: 'waste' });
  assert.equal(out.section.key, 'waste');
  assert.equal(out.section.anchor, null);
  assert.deepEqual(out.section.checks, [['Bold', ' rest']]);
  assert.equal(out.fullHeight, true);
});

test('the call to action takes its hover colour from the page layout settings', () => {
  assert.deepEqual(r.resolvePoCta({ title: 'T' }, {}, { hover: 'green' }), { title: 'T', hover: 'green' });
});

test('lookbook: the looks resolve to the ring\'s shape, swatches as URLs', () => {
  const props = r.resolveLookbook({ heading: 'Lookbook' }, { looks: entries.looks });
  assert.equal(props.looks.length, data.lookbook.looks.length);
  assert.equal(props.looks[0].name, 'Silk sleep set');
  assert.equal(props.looks[0].code, 'SS-L01');
  assert.equal(props.looks[0].pieces[0].swatch, '/images/swatches/ss-s07-lilac-sm.webp');
});

// ── Product pages: each collection tab is its own builder, priced and composed exactly as the local data does ──
import { pageSections } from '../../../backend/scripts/seed/mappers/pages.js';
import { calcPrice, checkInputs, readInputs } from '../../components/product-builder/pricing.js';
import { currentLookUrl, initialSelection, lookCode, lookName, pickColour, sizeOf, swatchSmallUrl, tileUrl, washOf, worn } from '../../components/product-builder/utils.js';
import { registry, validateProps } from '@strugglestyle/sections';

const local = data.productBuilder.productBuilders.denim;
const pagesData = await loadData(['company', 'sustainability', 'quote']);
const knitPage = () => pageSections({ ...data, ...pagesData }).productKnit;
const builderOf = (sections) => sections.find((s) => s.type === 'productBuilder').props;

test('product builder: one tab per collection, named after the product\'s category entry', () => {
  const { tabs, text } = r.resolveProductBuilder(builderOf(knitPage()), { categories: entries.categories });
  assert.equal(text.orderNow, 'Order now');
  assert.deepEqual(tabs.map((t) => [t.id, t.label, t.thumb]), [['jacket-jeans', 'Jacket & jeans', '/products/denim/half.webp'], ['vest-maxi-skirt', 'Vest & maxi skirt', '/products/denim/skirt/half.webp']]);
  assert.equal(tabs[0].catalogue.name, entries.categories.find((e) => e.slug === 'knit').data.name);
  assert.notEqual(tabs[0].catalogue, tabs[1].catalogue, 'each tab has its own builder');
  // Each tab opens on its own outfit.
  assert.deepEqual(worn(tabs[1].catalogue, initialSelection(tabs[1].catalogue)).map((g) => g.id), ['shirt', 'skirt']);
});

test('product builder: a tab resolves to the local catalogue (rows keep their order and values)', () => {
  const cat = r.resolveProductBuilder(builderOf(knitPage()), { categories: entries.categories }).tabs[0].catalogue;
  for (const key of ['garments', 'fabrics']) assert.deepEqual(cat[key], local[key].map((x) => ({ ...x })), key);
  const strip = (rows) => rows.map(([, ...rest]) => rest);
  assert.deepEqual(strip(cat.washes), strip(local.washes));
  assert.deepEqual(strip(cat.sizeTypes), strip(local.sizeTypes));
  const { shipping, ...rates } = cat.pricing;
  const { shipping: localShipping, ...localRates } = local.pricing;
  assert.deepEqual(rates, localRates);
  assert.deepEqual(shipping.map(({ id, ...x }) => x), localShipping.map(({ id, ...x }) => x));
  assert.equal(washOf(cat, initialSelection(cat))[1], 'Rinse wash');
  assert.equal(sizeOf(cat, initialSelection(cat))[1], 'Standard');
  assert.equal(cat.pricing.shipping.find((x) => x.id === cat.initial.ship).label, 'Sea freight');
});

test('product builder: same look, code, price and pictures from a tab as from the local data', () => {
  const cat = r.resolveProductBuilder(builderOf(knitPage()), { categories: entries.categories }).tabs[1].catalogue;
  const quote = (c, style) => {
    const sel = { ...initialSelection(c, style), fabric: 'ss-s07', colours: Object.fromEntries(c.garments.map((g) => [g.id, 'emerald'])) };
    const inputs = readInputs({ qty: '700', gsm: '95', moq: '1000', cm: '5' });
    assert.equal(checkInputs(inputs, c.pricing).valid, true);
    const price = calcPrice({ garments: worn(c, sel), fabric: c.fabrics[1], ship: c.pricing.shipping[2], wash: c.washes[3], size: c.sizeTypes[2], ...inputs }, c.pricing);
    return { name: lookName(c, sel), code: lookCode(c, sel), unit: price.unitLabel, lines: price.lines, look: currentLookUrl(c, sel), swatch: swatchSmallUrl(c, 'ss-s07', 'emerald') };
  };
  assert.deepEqual(quote(cat, null), quote(local, local.styles[1]));
});

test('product builder: uploaded pictures win; a combination with neither an upload nor a file shows "picture missing"', () => {
  const props = builderOf(knitPage());
  const tab = props.collections[0];
  tab.garments[1] = { ...tab.garments[1], id: 'jacket', label: 'Jacket', tile: { url: '/media/jacket-tile.webp', alt: '' } };
  tab.initial.top = 'jacket';
  tab.fabrics[0].colours.push({ id: 'rust', label: 'Rust', hex: '#A0522D' });
  tab.pictures.push({ label: 'Jacket + trousers, white', first: 'jacket', second: 'pants', fabric: 'ss-w06', colour: 'white', colour2: '', image: { url: '/media/jacket-pants-white.webp', alt: '' } });
  assert.equal(validateProps(registry.get('productBuilder'), props).success, true);

  const cat = r.resolveProductBuilder(props, { categories: entries.categories }).tabs[0].catalogue;
  const sel = initialSelection(cat);
  assert.equal(currentLookUrl(cat, sel), '/media/jacket-pants-white.webp', 'the upload');
  assert.equal(tileUrl(cat, sel, cat.garments[1]), '/media/jacket-tile.webp', 'the garment\'s own tile');
  // Shirt + trousers still use the render files the site ships.
  assert.equal(currentLookUrl(cat, { ...sel, top: 'shirt' }), '/products/woven/looks/shirt-pants-ss-w06-white.webp');
  // The jacket in sky has no upload and no file: the avatar names the missing combination.
  const missing = decodeURIComponent(currentLookUrl(cat, pickColour(sel, 'jacket', 'sky')));
  assert.match(missing, /^data:image\/svg\+xml/);
  assert.match(missing, /Picture missing/);
  assert.match(missing, /Jacket \+ Trousers/);
  assert.match(missing, /Poplin · Sky \/ White/);
  // A colour with no swatch picture shows its own colour.
  assert.match(decodeURIComponent(swatchSmallUrl(cat, 'ss-w06', 'rust')), /fill="#A0522D"/);
});

test('related looks: the seeded cards resolve to the local cards', () => {
  const related = r.resolveRelatedLooks(knitPage().find((s) => s.type === 'relatedLooks').props);
  const knit = data.productBuilder.productBuilders.knit;
  assert.equal(related.title, 'You may also like');
  assert.deepEqual(related.items.map((i) => [i.label, i.cat, i.moq, i.href]), knit.related.map((i) => [i.label, i.cat, i.moq, i.href]));
  assert.equal(related.items[0].photo, `/${knit.related[0].photo}`);
});
