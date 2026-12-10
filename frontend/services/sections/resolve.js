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
    // Steps run by phase, then by their order, so a step added later still lands in its own lane.
    steps: [...processSteps]
      .sort((a, b) => PHASE[a.data.phase] - PHASE[b.data.phase] || (a.order ?? 0) - (b.order ?? 0))
      .map((e, i) => {
      const d = e.data;
      const swap = display.mode === 'page' && d.manufacturingImage?.url;
      return {
        id: e.order ?? i + 1,
        slug: e.slug,
        phase: PHASE[d.phase],
        rail: d.rail,
        title: d.title,
        text: d.text,
        image: { ...image(d.image), ...(swap ? { url: image(d.manufacturingImage).url } : {}) },
        caption: d.caption,
        does: d.does,
        you: d.you,
        // A step without its own thumbnail shows its main picture in the flow chart.
        node: { ...d.node, image: d.node.image?.url ? image(d.node.image).url : d.node.terminal ? null : image(d.image).url },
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

const story = (e) => {
  const d = data(e);
  const { homeImage: _legacy, ...rest } = d; // older entries may still carry a separate home image; the card image is the single source
  return { id: e.slug, ...rest, cardImage: image(d.cardImage), figure: d.figure && { ...d.figure, image: image(d.figure.image) } };
};

export const resolveLatestNews = ({ intro, count }, { news }) => ({
  intro,
  stories: news.slice(0, count).map(story),
});

export const resolveQuoteBand = (props) => ({ band: props });

// The other pages. Props are stored in the editor's shape; these give the existing components the shape they take
// (ids for React keys, tuples for the spec sheet, `type` for the letter).
const withIds = (list) => list.map((item, i) => ({ id: i + 1, ...item }));
const titleParts = (parts) => parts.map((p) => ({ text: p.text, ...(p.em ? { em: true } : {}) }));

export const resolvePageTitle = ({ title }) => ({ title: titleParts(title) });

export const resolveCeoMessage = (props) => ({
  ceo: {
    ...props,
    photo: image(props.photo),
    letter: props.letter.map(({ kind, text, emphasis }) => ({ type: kind, text, ...(kind === 'quote' && emphasis ? { emphasis } : {}) })),
  },
});

export const resolveJourney = (props) => ({
  journey: { ...props, title: titleParts(props.title), media: { ...props.media, image: image(props.media.image) } },
});

export const resolveTeam = (props) => ({
  team: { ...props, members: withIds(props.members.map((m) => ({ ...m, photo: image(m.photo) }))) },
});

export const resolveLocations = (props) => ({ locations: { ...props, offices: withIds(props.offices) } });

export const resolvePoCta = (props, _collections, display = {}) => ({ ...props, ...display });

export const resolveMfgIntro = (props) => ({
  intro: { ...props, images: { main: image(props.images.main), inset: image(props.images.inset) } },
});

export const resolveFactoryGlance = ({ intro, factories }) => ({
  intro,
  factories: withIds(
    factories.map((fa) => ({
      ...fa,
      certsPending: fa.certsPending || null,
      certLogos: fa.certLogos.map((c) => ({ ...image(c.image), alt: c.alt, ...(c.size && c.size !== 'normal' ? { size: c.size } : {}) })),
      specs: fa.specs.map((s) => [s.label, s.value]),
    })),
  ),
});

export const resolvePartners = ({ intro, countries, rows }) => ({
  partners: {
    intro,
    countries,
    rows: rows.map((row) => ({
      visibleRepeat: row.visibleRepeat,
      hiddenCopies: row.hiddenCopies ?? 0,
      items: row.items.map((it) => ({ country: it.country, logo: { ...image(it.logo), alt: it.alt } })),
    })),
  },
});

export const resolveSustainabilityIntro = (props) => ({ intro: props });

/** `section` is the stored section: its id keys the row and labels its heading. */
export const resolveContentRow = (props, _collections, display = {}, section = {}) => ({
  section: {
    key: section.id ?? 'row',
    ...props,
    anchor: props.anchor || null,
    more: props.more ?? [],
    checks: (props.checks ?? []).map((c) => [c.lead, c.rest ?? '']),
    // No intrinsic size: the row sets its own 4:3 frame, and stored dimensions made the picture grow to full height.
    image: props.image?.url ? { url: props.image.url, alt: props.image.alt ?? '' } : null,
  },
  fullHeight: Boolean(display.fullHeight),
});

export const resolveNewsGrid = (props, { news }) => ({ ...props, stories: news.map(story) });

export const resolveQuoteRequest = (props) => ({ page: { ...props, nextSteps: { ...props.nextSteps, steps: withIds(props.nextSteps.steps) } } });

// The ring turns the looks in their manual order; a swatch is its URL, as the panel's <Img> takes it.
export const resolveLookbook = (props, { looks }) => ({
  ...props,
  looks: looks.map((e) => ({
    id: e.slug,
    name: e.data.name,
    category: e.data.category,
    code: e.data.code,
    image: image(e.data.image),
    pieces: e.data.pieces.map((p) => ({ swatch: image(p.swatch)?.url ?? '', name: p.name, detail: p.detail, moq: p.moq })),
  })),
});

// The product pages' resolvers (look builder, related cards) live in their own file.
export * from './resolveProduct.js';
