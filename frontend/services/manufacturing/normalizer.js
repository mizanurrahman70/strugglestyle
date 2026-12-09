import { byOrder, cta, intro, lines, media, one, rows } from '../cms/normalize.js';

const PHASE = { preProduction: 1, production: 2, delivery: 3 };
const SIZE = { extraWide: 'xw', wide: 'w' };

// Steps for Home (`page` 'home') or Manufacturing ('manufacturing', which uses the per-page photo of a step).
export const normalizeSteps = (res, page = 'home') =>
  [...rows(res)].sort(byOrder).map((s, i) => {
    const photo = page === 'manufacturing' && s.manufacturingImage ? media(s.manufacturingImage) : null;
    const image = media(s.image, '');
    return {
      id: s.id,
      phase: PHASE[s.phase],
      rail: s.railLabel,
      title: s.title,
      text: s.text,
      image: photo ? { ...image, url: photo.url } : image,
      caption: s.caption,
      does: lines(s.whatWeDo),
      you: { label: s.signOffLabel, text: s.signOffText },
      node: {
        terminal: Boolean(s.nodeTerminal),
        image: s.nodeImage ? media(s.nodeImage).url : null,
        number: s.nodeNumber,
        title: s.nodeTitle,
        subtitle: s.nodeSubtitle,
      },
    };
  });

export const normalizePartnerCountries = (res, all) => [
  all,
  ...[...rows(res)].sort(byOrder).map((c) => ({
    id: c.code,
    label: c.label,
    flags: lines(c.flags),
    ...(c.flagsTitle ? { flagsTitle: c.flagsTitle } : {}),
  })),
];

// Two marquee rows: machine makers, then brands. Row flags (visibleRepeat, hiddenCopies) come from code.
export const normalizePartnerRows = (res, localRows) =>
  ['machineMakers', 'brands'].map((row, r) => ({
    ...localRows[r],
    items: [...rows(res)]
      .filter((p) => p.row === row)
      .sort(byOrder)
      .map((p) => ({ country: p.country?.code ?? null, logo: media(p.logo, p.name) })),
  }));

export const normalizeFactories = (res) =>
  [...rows(res)].sort(byOrder).map((f) => ({
    id: f.id,
    name: f.name,
    title: f.title,
    text: f.text,
    numbers: (f.numbers ?? []).map(({ value, label }) => ({ value, label })),
    certsLabel: f.certsLabel,
    certsPending: f.certsPending ?? null,
    certLogos: (f.certLogos ?? []).map((c) => ({
      ...media(c.logo, c.alt),
      alt: c.alt,
      ...(SIZE[c.size] ? { size: SIZE[c.size] } : {}),
    })),
    specs: (f.specs ?? []).map(({ label, value }) => [label, value]),
  }));

// Manufacturing Page single type. `local` = data/manufacturing.js (code defaults for the aria labels).
export function normalizeManufacturingPage(res, local) {
  const p = one(res);
  return {
    mfgIntro: {
      title: p.intro.title,
      text: p.intro.lead,
      images: { main: media(p.mainImage), inset: media(p.insetImage) },
      label: { title: p.locationLabel.title, text: p.locationLabel.text },
      badge: { title: p.qualityBadge.title, text: p.qualityBadge.text },
      factories: (p.factoryFigures ?? []).map((f) => ({
        name: f.name,
        kind: f.kind,
        figures: (f.figures ?? []).map(({ value, suffix, text, label }) => ({
          ...(value != null ? { value } : {}),
          ...(suffix ? { suffix } : {}),
          ...(text ? { text } : {}),
          label,
        })),
      })),
      total: { value: p.totalValue, text: p.totalText },
    },
    processIntro: { ...local.processIntro, ...intro(p.processIntro) },
    partnersIntro: { ...local.partnersIntro, ...intro(p.partnersIntro) },
    glanceIntro: { ...local.glanceIntro, ...intro(p.factoriesIntro) },
    cta: cta(p.cta),
  };
}
