// Pure resolvers (spec: cms-site-integration): a section's stored props plus the collection entries it shows,
// in; the props the view component already takes, out. No fetching and no server-only code, so the editor can
// reuse them on the client.
import { toMedia } from '../../utils/media.js';

const image = (value) => (value?.url ? toMedia(value) : null);
const data = (entry) => ({ slug: entry.slug, ...entry.data });

export const resolveHero = ({ slides }) => ({
  slides: slides.map((s, i) => ({ id: i + 1, ...s, image: image(s.image), mobileImage: image(s.mobileImage) })),
});

export const resolveProofStats = ({ stats }) => ({ stats: stats.map((s, i) => ({ id: i + 1, ...s })) });

export const resolveSwatchStudio = ({ intro }, { fabrics }) => ({
  intro,
  swatches: fabrics.map((e, i) => {
    const d = e.data;
    return { id: i + 1, ...d, colors: d.colours.map((c) => (c.backing ? [c.name, c.colour, c.backing] : [c.name, c.colour])) };
  }),
});

const PHASE = { preProduction: 1, production: 2, delivery: 3 };

/** `mode` is 'home' or 'page': the Manufacturing page shows a different picture for the steps that have one. */
export const resolveProcessFlow = ({ intro }, { processSteps }, display = {}) => ({
  mode: display.mode === 'page' ? 'page' : 'home',
  process: {
    intro,
    steps: processSteps.map((e, i) => {
      const d = e.data;
      const swap = display.mode === 'page' && d.manufacturingImage?.url;
      return {
        id: e.order ?? i + 1,
        phase: PHASE[d.phase],
        rail: d.rail,
        title: d.title,
        text: d.text,
        image: { ...image(d.image), ...(swap ? { url: image(d.manufacturingImage).url } : {}) },
        caption: d.caption,
        does: d.does,
        you: d.you,
        node: { ...d.node, image: d.node.image?.url ? image(d.node.image).url : null },
      };
    }),
  },
});

export const resolveCategories = ({ intro }, { categories }, display = {}) => ({
  intro,
  variant: display.variant === 'products' ? 'products' : 'home',
  categories: categories.map((e) => {
    const d = e.data;
    return {
      id: e.slug,
      slug: e.slug,
      name: d.name,
      summary: d.summary,
      href: `/products/${e.slug}`,
      image: image(d.image),
      productImage: image(d.productImage),
      gallery: (d.gallery ?? []).map((g) => image(g.image).url),
      clip: d.clip?.url ? { url: d.clip.url, mime: 'video/mp4', ...(d.clip.placeholder ? { placeholder: true } : {}) } : null,
      holdIntro: Boolean(d.holdIntro),
    };
  }),
});

export const resolveCertifications = ({ intro }, { certifications }) => ({
  intro,
  certs: certifications.map((e, i) => {
    const d = e.data;
    return {
      id: i + 1,
      name: d.name,
      short: d.shortName,
      logo: image(d.logo),
      issuer: d.issuer,
      category: d.category,
      validUntil: d.validUntil,
      ...(d.renewing ? { renewing: true } : {}),
      colors: [d.colorMain, d.colorAccent],
    };
  }),
});

/** The "All markets" pill is built by the site, not stored (see the seed). */
export const ALL_MARKET = { id: 'all', label: 'All markets', flags: ['us', 'ca', 'eu'] };

export const resolveBrandsReach = ({ intro }, { brands, markets }) => ({
  intro,
  markets: [ALL_MARKET, ...markets.map((e) => ({ id: e.slug, label: e.data.label, flags: e.data.flags, ...(e.data.flagsTitle ? { flagsTitle: e.data.flagsTitle } : {}) }))],
  brands: brands.map((e, i) => ({ id: i + 1, name: e.data.name, market: e.data.market ?? null, logo: image(e.data.logo) })),
});

export const resolveLatestNews = ({ intro, count }, { news }) => ({
  intro,
  stories: news.slice(0, count).map((e) => {
    const d = data(e);
    return { id: e.slug, ...d, cardImage: image(d.cardImage), homeImage: image(d.homeImage), figure: d.figure && { ...d.figure, image: image(d.figure.image) } };
  }),
});

export const resolveQuoteBand = (props) => ({ band: props });
