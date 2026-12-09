// Round trip (tasks 5.3-5.5, 7.x): data/*.js -> seed mapper -> fake Strapi 5 response -> normalizer -> deep-equal data/*.js.
// Protects both directions: a mapper change that the normalizer does not follow fails here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import * as settings from '../data/settings.js';
import * as home from '../data/home.js';
import * as categories from '../data/categories.js';
import * as brands from '../data/brands.js';
import * as certifications from '../data/certifications.js';
import * as swatches from '../data/swatches.js';
import * as manufacturing from '../data/manufacturing.js';
import * as sustainability from '../data/sustainability.js';
import * as company from '../data/company.js';
import * as quote from '../data/quote.js';
import * as news from '../data/news.js';
import * as productBuilder from '../data/productBuilder.js';
import { toMedia } from '../utils/media.js';
import { normalizeSettings, normalizePageSeo } from './settings/normalizer.js';
import { normalizeHome } from './home/normalizer.js';
import { normalizeMarkets, normalizeBrands, normalizeCategories, normalizeCertifications, normalizeFabrics } from './catalog/normalizer.js';
import { normalizeSteps, normalizePartnerCountries, normalizePartnerRows, normalizeFactories, normalizeManufacturingPage } from './manufacturing/normalizer.js';
import { normalizeAbout } from './company/normalizer.js';
import { normalizeSustainability } from './sustainability/normalizer.js';
import { normalizeArticles, normalizeSingleArticle, normalizeNewsIntro } from './news/normalizer.js';
import { normalizeQuotePage } from './quotePage/normalizer.js';
import { normalizeBuilder, normalizeCollections } from './products/normalizer.js';
import { richParts } from './cms/normalize.js';

const require = createRequire(import.meta.url);
const { buildPlan } = require('../../backend/scripts/seed/mappers/index.js');
const data = { settings, home, categories, brands, certifications, swatches, manufacturing, sustainability, company, quote, news, productBuilder };
const plan = buildPlan(data);

// Markers -> what Strapi's REST API returns. Components get sequential ids, as Strapi gives them.
function fake(v, key) {
  if (v === undefined) return undefined;
  if (Array.isArray(v)) {
    if (key === 'body') return v;
    return v.map((x, i) => {
      const f = fake(x);
      return f && typeof f === 'object' && !Array.isArray(f) && !('url' in f && 'alternativeText' in f) ? { id: i + 1, ...f } : f;
    });
  }
  if (v && typeof v === 'object') {
    if (typeof v.$media === 'string') return { url: v.$media, alternativeText: v.alt };
    if (v.$rel) return { [v.$rel.field]: v.$rel.value };
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fake(x, k)]).filter(([, x]) => x !== undefined));
  }
  return v;
}
const collection = (uid) => ({
  data: plan.filter((p) => p.uid === uid).map((p, i) => ({ id: i + 1, documentId: `d${i}`, ...fake(p.data) })),
});
const single = (uid) => ({ data: { id: 1, documentId: 'd', ...fake(plan.find((p) => p.uid === uid).data) } });
const UID = (n) => `api::${n}.${n}`;

// Media size is not part of the contract (Strapi fills width/height/mime); undefined keys do not count.
const canon = (v) =>
  JSON.parse(JSON.stringify(v), function (k, x) {
    return k === 'width' || k === 'height' || k === 'mime' ? undefined : x;
  });
const same = (actual, expected) => assert.deepEqual(canon(actual), canon(expected));
const media = (x) => (x ? toMedia(x) : x);

test('settings (with offices and per-page SEO)', () => {
  const s = normalizeSettings(single(UID('site-setting')), collection(UID('office')), settings);
  same(s, settings.siteSettings);
  const sources = { home: 'home-page', manufacturing: 'manufacturing-page', sustainability: 'sustainability-page', about: 'about-page', quote: 'quote-page', news: 'news-page' };
  for (const [key, type] of Object.entries(sources)) {
    const got = normalizePageSeo(single(UID(type)), 'seo');
    assert.equal(got.title, settings.pageSeo[key].title, key);
    assert.equal(got.description, settings.pageSeo[key].description, key);
  }
  assert.equal(normalizePageSeo(single(UID('news-page')), 'articleSeo').title, settings.pageSeo.article.title);
  assert.equal(normalizePageSeo(single(UID('news-page')), 'notFoundSeo').description, settings.pageSeo.notFound.description);
});

test('home page', () => {
  const h = normalizeHome(single(UID('home-page')));
  same(h.heroSlides, home.heroSlides.map((x) => ({ ...x, image: media(x.image), mobileImage: media(x.mobileImage) })));
  same(h.proofStats, home.proofStats);
  same(h.latestIntro, home.latestIntro);
  same(h.quoteBand, home.quoteBand);
  same(h.swatchesIntro, swatches.swatchesIntro);
  const { ariaLabel, ...reach } = brands.reachIntro;
  same(h.reachIntro, reach);
  const { ariaLabel: a2, ...certs } = certifications.certificationsIntro;
  same(h.certificationsIntro, certs);
  same(h.categoriesIntro, { title: categories.categoriesIntro.title, lead: categories.categoriesIntro.lead });
  same(h.processIntro, { title: manufacturing.processIntro.title, lead: manufacturing.processIntro.lead });
});

test('catalog: markets, brands, categories, certifications, fabrics', () => {
  same(normalizeMarkets(collection(UID('market')), brands.markets[0]), brands.markets);
  const withMarket = { data: collection(UID('brand')).data.map((b) => ({ ...b, market: b.market })) };
  same(normalizeBrands(withMarket), brands.brands.map((b) => ({ ...b, logo: toMedia(b.logo, b.name) })));
  same(normalizeCategories(collection(UID('category'))), categories.categories.map((c) => ({ ...c, image: media(c.image), productImage: toMedia(c.productImage), clip: c.clip ? { ...c.clip } : null })).map((c) => ({ ...c, gallery: c.gallery })));
  same(normalizeCertifications(collection(UID('certification'))), certifications.certifications.map((c) => ({ ...c, logo: toMedia(c.logo, c.name) })));
  same(normalizeFabrics(collection(UID('fabric'))), swatches.swatches);
});

test('manufacturing: steps (home and manufacturing photo), partners, factories, page', () => {
  const steps = collection(UID('order-process-step'));
  same(normalizeSteps(steps, 'home'), manufacturing.processSteps);
  const mfg = manufacturing.processSteps.map((s) =>
    manufacturing.manufacturingProcessImages[s.id] ? { ...s, image: { ...s.image, ...manufacturing.manufacturingProcessImages[s.id] } } : s,
  );
  same(normalizeSteps(steps, 'manufacturing'), mfg);
  assert.notEqual(normalizeSteps(steps, 'home')[7].image.url, normalizeSteps(steps, 'manufacturing')[7].image.url);
  same(normalizePartnerCountries(collection(UID('partner-country')), manufacturing.partnerCountries[0]), manufacturing.partnerCountries);
  same(normalizePartnerRows(collection(UID('partner')), manufacturing.partnerRows), manufacturing.partnerRows);
  same(normalizeFactories(collection(UID('factory'))), manufacturing.factories);
  const p = normalizeManufacturingPage(single(UID('manufacturing-page')), manufacturing);
  same(p.mfgIntro, manufacturing.mfgIntro);
  same(p.processIntro, manufacturing.processIntro);
  same(p.partnersIntro, manufacturing.partnersIntro);
  same(p.glanceIntro, manufacturing.glanceIntro);
  same(p.cta, manufacturing.manufacturingCta);
});

test('about, sustainability, quote', () => {
  const a = normalizeAbout(single(UID('about-page')), collection(UID('team-member')), collection(UID('office')), company);
  same(a, { title: company.aboutTitle, ceo: company.ceo, journey: company.journey, team: company.team, locations: company.locations, cta: company.aboutCta });
  const s = normalizeSustainability(single(UID('sustainability-page')), sustainability);
  same(s, { intro: sustainability.sustainabilityIntro, sections: sustainability.sustainabilitySections, cta: sustainability.sustainabilityCta });
  same(normalizeQuotePage(single(UID('quote-page'))), quote.quotePage);
});

test('news: list, single, drafts and intro', () => {
  const articles = collection(UID('article'));
  const expected = news.stories.map((s) => ({ ...s, cardImage: toMedia(s.cardImage), homeImage: toMedia(s.homeImage), figure: { ...s.figure, image: toMedia(s.figure.image) } }));
  same(normalizeArticles(articles), expected);
  const one = normalizeSingleArticle({ data: [articles.data[0]] });
  same(one, expected[0]);
  assert.equal(normalizeSingleArticle({ data: [] }), null);
  same(normalizeNewsIntro(single(UID('news-page')), news), news.newsIntro);
});

test('rich-title emphasis split: found, not found, at the start and at the end', () => {
  assert.deepEqual(richParts({ title: 'a big day', emphasis: 'big' }), [{ text: 'a ' }, { text: 'big', em: true }, { text: ' day' }]);
  assert.deepEqual(richParts({ title: 'a big day', emphasis: 'small' }), [{ text: 'a big day' }]);
  assert.deepEqual(richParts({ title: 'big day', emphasis: 'big' }), [{ text: 'big', em: true }, { text: ' day' }]);
  assert.deepEqual(richParts({ title: 'a big', emphasis: 'big' }), [{ text: 'a ' }, { text: 'big', em: true }]);
  assert.deepEqual(richParts({ title: 'plain' }), [{ text: 'plain' }]);
});

test('categories: product photo set (Denim) and empty (the others)', () => {
  const byslug = Object.fromEntries(normalizeCategories(collection(UID('category'))).map((c) => [c.slug, c]));
  assert.equal(byslug.denim.productImage.url, 'products/denim/model.webp');
  assert.ok(byslug.denim.productImage.alt);
  for (const slug of ['lingerie', 'sweater', 'woven', 'knit']) assert.equal(byslug[slug].productImage, null, slug);
  // Every card links to its product page, from the CMS and from the local data.
  for (const c of [...Object.values(byslug), ...categories.categories]) assert.equal(c.href, `/products/${c.slug}`, c.slug);
});

test('product collections: every page\'s tabs round-trip, details included', () => {
  const rows = plan.filter((p) => p.uid === 'api::product-collection.product-collection');
  for (const [slug, b] of Object.entries(productBuilder.productBuilders)) {
    const res = { data: rows.filter((r) => r.data.category.$rel.value === slug).map((p, i) => ({ id: i + 1, ...fake(p.data) })) };
    const local = b.styles.map((s) => ({ ...s, details: (s.details ?? []).map((d) => toMedia(d)) }));
    same(normalizeCollections(res), local);
  }
});

test('product builder: seed mapper -> normalizer gives the local builder content, related photos included', () => {
  const rows = collection(UID('product-builder')).data;
  assert.equal(rows.length, 1);
  assert.equal(rows[0].name, 'Default');
  assert.equal(rows[0].category, undefined); // the default has no category
  // Strapi returns the related category with its name; the fake only has the slug the seed linked it by.
  rows[0].related = rows[0].related.map((r) => ({ ...r, category: { ...r.category, name: categories.categories.find((c) => c.slug === r.category.slug).name } }));
  const got = normalizeBuilder(rows[0]);
  const { slug, name, category, seoKey, styles, look, swatch, quoteUrl, initial, ...editable } = productBuilder.productBuilders.woven;
  same(got, editable);
});
