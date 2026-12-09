'use strict';
const { media, UID, lines, link, single } = require('../lib/markers');

// siteSettings + pageSeo -> Site Settings single type. Offices come from the About data (see about.js).
function mapSettings({ siteSettings: s }) {
  return [
    single(UID.siteSetting, {
      name: s.name,
      shortName: s.shortName,
      tagline: s.tagline,
      copyright: s.copyright,
      logoOnDark: media(s.logo.onDark.url, s.logo.onDark.alt),
      logoOnLight: media(s.logo.onLight.url, s.logo.onLight.alt || s.logo.single.alt),
      email: s.contact.email,
      phone: s.contact.phone,
      whatsapp: s.contact.whatsapp,
      addressLines: lines(s.contact.addressLines),
      social: s.social.map(({ network, label, url }) => ({ network, label, url })),
      nav: s.nav.map(link),
      headerCta: link(s.cta),
      infoLinks: s.infoLinks.map(link),
      defaultTitle: s.seo.defaultTitle,
      titleTemplate: s.seo.titleTemplate,
      defaultDescription: s.seo.defaultDescription,
      themeColor: s.seo.themeColor,
      productThemeColor: s.seo.productThemeColor,
    }),
  ];
}

module.exports = { mapSettings };
