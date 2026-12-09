import { intro, lines, media, one } from '../cms/normalize.js';

// Home Page single type. The section intros that live on this page are returned too; the services
// merge them over the code defaults (aria labels, clip tag, flow-chart text).
export function normalizeHome(res) {
  const h = one(res);
  const q = h.quoteBand;
  return {
    heroSlides: (h.heroSlides ?? []).map((s) => ({
      id: s.id,
      label: s.label,
      titleLines: lines(s.title),
      text: s.text,
      image: media(s.image, ''),
      mobileImage: media(s.mobileImage, ''),
    })),
    proofStats: (h.proofStats ?? []).map(({ id, icon, value, label }) => ({ id, icon, value, label })),
    latestIntro: intro(h.latestIntro),
    quoteBand: {
      title: q.title,
      text: q.text,
      primary: { label: q.button, href: q.href },
      secondary: { label: h.quoteBandWhatsappLabel },
      listTitle: h.quoteBandListTitle,
      list: lines(h.quoteBandList),
    },
    categoriesIntro: intro(h.categoriesIntro),
    swatchesIntro: { ...intro(h.swatchesIntro), note: h.swatchesNote },
    reachIntro: { ...intro(h.brandsIntro), empty: h.brandsEmpty },
    certificationsIntro: intro(h.certificationsIntro),
    processIntro: intro(h.processIntro),
  };
}
