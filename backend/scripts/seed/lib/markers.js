'use strict';

// Mappers are pure: they describe media and relations with markers, and the runner
// (resolve.js) swaps the markers for real Strapi ids. That keeps mappers testable without Strapi.

const media = (url, alt = '') => (url ? { $media: url, alt: alt || '' } : undefined);
const mediaList = (urls) => urls.map((u) => media(u));
const rel = (uid, field, value) => ({ $rel: { uid, field, value } });

const isMedia = (v) => v && typeof v === 'object' && typeof v.$media === 'string';
const isRel = (v) => v && typeof v === 'object' && v.$rel;

const UID = {
  market: 'api::market.market',
  partnerCountry: 'api::partner-country.partner-country',
  brand: 'api::brand.brand',
  partner: 'api::partner.partner',
  category: 'api::category.category',
  productCollection: 'api::product-collection.product-collection',
  productBuilder: 'api::product-builder.product-builder',
  look: 'api::look.look',
  lookRender: 'api::look-render.look-render',
  certification: 'api::certification.certification',
  fabric: 'api::fabric.fabric',
  step: 'api::order-process-step.order-process-step',
  factory: 'api::factory.factory',
  team: 'api::team-member.team-member',
  office: 'api::office.office',
  article: 'api::article.article',
  siteSetting: 'api::site-setting.site-setting',
  homePage: 'api::home-page.home-page',
  manufacturingPage: 'api::manufacturing-page.manufacturing-page',
  sustainabilityPage: 'api::sustainability-page.sustainability-page',
  aboutPage: 'api::about-page.about-page',
  newsPage: 'api::news-page.news-page',
  quotePage: 'api::quote-page.quote-page',
};

// Small builders shared by the mappers.
const lines = (arr) => arr.join('\n');
const seo = (s) => ({
  metaTitle: s.title ?? undefined,
  metaDescription: s.description ?? undefined,
});
const intro = (i) => ({ title: i.title, lead: i.lead });
const cta = (c) => ({ title: c.title, text: c.text, button: c.button, href: c.href });
const link = (l) => ({ label: l.label, href: l.href });
// [{ text, em? }] parts -> { title, emphasis }
const richTitle = (parts) => ({
  title: parts.map((p) => p.text).join(''),
  emphasis: parts.find((p) => p.em)?.text,
});
const single = (uid, data) => ({ kind: 'single', uid, data });
const entry = (uid, keyField, data) => ({ kind: 'collection', uid, keyField, key: data[keyField], data });

module.exports = { media, mediaList, rel, isMedia, isRel, UID, lines, seo, intro, cta, link, richTitle, single, entry };
