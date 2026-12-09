import { byOrder, lines, media, rows } from '../cms/normalize.js';

const pairs = (flags) => lines(flags);

// Markets and partner countries share a shape. The "all" pill is built in code (taken from `all`).
export const normalizeMarkets = (res, all) => [
  all,
  ...[...rows(res)].sort(byOrder).map((m) => ({
    id: m.code,
    label: m.label,
    flags: pairs(m.flags),
    ...(m.flagsTitle ? { flagsTitle: m.flagsTitle } : {}),
  })),
];

export const normalizeBrands = (res) =>
  [...rows(res)].sort(byOrder).map((b) => ({
    id: b.id,
    name: b.name,
    market: b.market?.code ?? null,
    logo: media(b.logo, b.name),
  }));

export const normalizeCategories = (res) =>
  [...rows(res)].sort(byOrder).map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    summary: c.summary,
    href: `/products/${c.slug}`,
    image: media(c.image),
    productImage: media(c.productImage),
    gallery: (c.gallery ?? []).map((g) => media(g).url),
    clip: c.clip
      ? { url: media(c.clip).url, mime: c.clip.mime ?? 'video/mp4', ...(c.placeholderClip ? { placeholder: true } : {}) }
      : null,
    holdIntro: Boolean(c.holdIntro),
  }));

export const normalizeCertifications = (res) =>
  [...rows(res)].sort(byOrder).map((c) => ({
    id: c.id,
    name: c.name,
    short: c.shortName,
    logo: media(c.logo, c.name),
    issuer: c.issuer,
    category: c.category,
    validUntil: c.validUntil,
    colors: [c.colorMain, c.colorAccent],
    ...(c.renewing ? { renewing: true } : {}),
  }));

export const normalizeFabrics = (res) =>
  [...rows(res)].sort(byOrder).map((f) => ({
    id: f.id,
    code: f.code,
    name: f.name,
    category: f.category,
    composition: f.composition,
    gsm: f.gsm,
    build: f.build,
    stretch: f.stretch,
    weight: f.weight,
    hand: f.hand,
    uses: lines(f.uses),
    colors: (f.colours ?? []).map((c) => (c.backing ? [c.name, c.colour, c.backing] : [c.name, c.colour])),
  }));
