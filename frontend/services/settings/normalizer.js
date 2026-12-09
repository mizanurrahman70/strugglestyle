import { link, lines, seo, rows, one } from '../cms/normalize.js';

const digits = (s) => String(s ?? '').replace(/\D/g, '');

// `site`: Site Settings response; `offices`: Offices collection response; `local`: data/settings.js (code defaults).
export function normalizeSettings(site, offices, local) {
  const s = one(site);
  const d = local.siteSettings;
  return {
    id: 1,
    name: s.name,
    shortName: s.shortName,
    tagline: s.tagline,
    copyright: s.copyright,
    // The logos are brand assets that ship with the site (public/images), so they show on every page even when
    // the media server is down.
    logo: d.logo,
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
