'use strict';
const { media, UID, lines, seo, intro, single } = require('../lib/markers');

function mapHome({ home, categories, swatches, brands, certifications, manufacturing, settings }) {
  const q = home.quoteBand;
  return [
    single(UID.homePage, {
      seo: seo(settings.pageSeo.home),
      heroSlides: home.heroSlides.map((s) => ({
        label: s.label,
        title: lines(s.titleLines),
        text: s.text,
        image: media(s.image.url, s.image.alt),
        mobileImage: media(s.mobileImage?.url, s.mobileImage?.alt),
      })),
      proofStats: home.proofStats.map(({ icon, value, label }) => ({ icon, value, label })),
      categoriesIntro: intro(categories.categoriesIntro),
      swatchesIntro: intro(swatches.swatchesIntro),
      swatchesNote: swatches.swatchesIntro.note,
      brandsIntro: { title: brands.reachIntro.title, lead: brands.reachIntro.lead },
      brandsEmpty: brands.reachIntro.empty,
      certificationsIntro: intro(certifications.certificationsIntro),
      processIntro: intro(manufacturing.processIntro),
      latestIntro: intro(home.latestIntro),
      quoteBand: { title: q.title, text: q.text, button: q.primary.label, href: q.primary.href },
      quoteBandWhatsappLabel: q.secondary.label,
      quoteBandListTitle: q.listTitle,
      quoteBandList: lines(q.list),
    }),
  ];
}

module.exports = { mapHome };
