import { link, lines, media, seo, rows, one } from '../cms/normalize.js';

const digits = (s) => String(s ?? '').replace(/\D/g, '');

// `site`: Site Settings response; `offices`: Offices collection response; `local`: data/settings.js (code defaults).
export function normalizeSettings(site, offices, local) {
  const s = one(site);
  const d = local.siteSettings;
  const dim = (m, base) => ({ ...m, width: m.width ?? base.width, height: m.height ?? base.height });
  const onLight = media(s.logoOnLight);
  return {
    id: 1,
    name: s.name,
    shortName: s.shortName,
    tagline: s.tagline,
    copyright: s.copyright,
    logo: {
      onDark: dim(media(s.logoOnDark), d.logo.onDark),
      onLight: dim({ ...onLight, alt: d.logo.onLight.alt }, d.logo.onLight),
      single: dim({ ...onLight, alt: d.logo.single.alt }, d.logo.single),
      product: dim({ ...onLight, alt: d.logo.product.alt }, d.logo.product),
    },
    contact: {
      email: s.email,
      phone: s.phone,
      phoneHref: `tel:+${digits(s.phone)}`,
      whatsapp: s.whatsapp,
      whatsappHref: `https://wa.me/${digits(s.whatsapp)}`,
      addressLines: lines(s.addressLines),
    },
    offices: rows(offices).map((o) => ({ id: o.id, name: o.name, address: o.address })),
    social: (s.social ?? []).map(({ id, network, label, url }) => ({ id, network, label, url })),
    nav: (s.nav ?? []).map((l) => ({ id: l.id, ...link(l) })),
    cta: link(s.headerCta),
    infoLinks: (s.infoLinks ?? []).map((l) => ({ id: l.id, ...link(l) })),
    seo: {
      defaultTitle: s.defaultTitle,
      titleTemplate: s.titleTemplate,
      defaultDescription: s.defaultDescription,
      themeColor: s.themeColor,
      productThemeColor: s.productThemeColor,
    },
  };
}

// Which single type and field hold the SEO of each page key. Product keys stay in code.
export const PAGE_SEO_SOURCES = {
  home: ['home-page', 'seo'],
  manufacturing: ['manufacturing-page', 'seo'],
  sustainability: ['sustainability-page', 'seo'],
  about: ['about-page', 'seo'],
  quote: ['quote-page', 'seo'],
  news: ['news-page', 'seo'],
  article: ['news-page', 'articleSeo'],
  notFound: ['news-page', 'notFoundSeo'],
};

export function normalizePageSeo(res, field) {
  const v = seo(one(res)[field]);
  if (!v.title) throw new Error(`no ${field} title`);
  return v;
}
