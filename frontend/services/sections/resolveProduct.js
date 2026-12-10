// Pure resolvers for the product pages (see resolve.js): the look builder's section (its collection tabs, each a
// builder of its own) plus the product's category entry, in; the props ProductBuilder and RelatedLooks take, out.
// No fetching and no server-only code.
import { RENDER_FABRICS, RENDER_GARMENTS, slugify } from '@strugglestyle/sections';
import { renderKey } from '../../components/product-builder/utils.js';
import { mediaUrl, toMedia } from '../../utils/media.js';

const image = (value) => (value?.url ? toMedia(value) : null);

// The look builder takes a catalogue in the shape data/productBuilder.js has (tuples, fractions, ids); a tab stores
// objects and whole percentages. Washes, size types and shipping methods get an id from their name, which
// the selection holds while the buyer clicks around.
const LOOK_TEMPLATE = 'products/woven/looks/{first}-{second}-{fabric}-{colour}.webp';
const SWATCH_TEMPLATE = 'images/swatches/{fabric}-{colour}.webp';
const fraction = (percent) => percent / 100;

/** Ids from names, made unique: "Stone wash" -> "stone-wash", a second one -> "stone-wash-2". */
function namedIds(list, name) {
  const seen = new Map();
  return list.map((item, i) => {
    const base = slugify(item[name]) || `option-${i + 1}`;
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    return { ...item, id: n === 1 ? base : `${base}-${n}` };
  });
}
const firstPick = (list) => (list.find((x) => x.selected) ?? list[0])?.id;

/** The render file set, so the builder knows which combinations have a picture without an upload. */
const SHIPPED = {
  garments: { ...RENDER_GARMENTS },
  fabrics: Object.fromEntries(Object.entries(RENDER_FABRICS).map(([k, v]) => [k, [...v]])),
};

/** An uploaded avatar picture's key, as the builder looks it up (utils.renderKey): empty slots read 'none'. */
function pictureKey(p) {
  const second = p.first ? p.colour2 || p.colour : p.colour;
  return renderKey(p.first || 'none', p.second || 'none', p.fabric, p.first ? p.colour : '', p.second ? second : '');
}

/** One collection tab -> the builder catalogue (without the product's name and category). */
export function catalogueFromTab(d) {
  const washes = namedIds(d.washes, 'label');
  const sizeTypes = namedIds(d.sizeTypes, 'label');
  const shipping = namedIds(d.pricing.shipping, 'label');
  const url = (value) => mediaUrl(image(value)?.url ?? '');
  return {
    look: LOOK_TEMPLATE,
    swatch: SWATCH_TEMPLATE,
    quoteUrl: '/quote',
    shipped: SHIPPED,
    renders: Object.fromEntries(d.pictures.map((p) => [pictureKey(p), url(p.image)])),
    // Which "Avatar pictures" item an uploaded picture is, so a click on the avatar opens it in the editor.
    pictureAt: Object.fromEntries(d.pictures.map((p, i) => [url(p.image), i])),
    tiles: Object.fromEntries(d.garments.filter((g) => g.tile?.url).map((g) => [g.id, url(g.tile)])),
    swatches: Object.fromEntries(
      d.fabrics.flatMap((x) =>
        x.colours
          .filter((c) => c.swatch?.url)
          .map((c) => [`${x.id}|${c.id}`, { full: url(c.swatch), small: url(c.swatch) }]),
      ),
    ),
    initial: {
      full: d.initial.full || undefined,
      top: d.initial.top || undefined,
      bottom: d.initial.bottom || undefined,
      fabric: d.initial.fabric,
      colour: d.initial.colour,
      wash: firstPick(washes),
      size: firstPick(sizeTypes),
      ship: firstPick(shipping),
    },
    garments: d.garments.map((g) => ({
      id: g.id,
      label: g.label,
      type: g.type,
      code: g.code,
      moq: g.moq,
      lead: [g.leadMin, g.leadMax],
      use: g.use,
      cm: g.cm,
      focus: [g.focusY, g.focusZoom],
      build: g.build,
    })),
    fabrics: d.fabrics.map((x) => ({
      id: x.id,
      label: x.label,
      short: x.short,
      code: x.code,
      comp: x.comp,
      gsm: `${x.g} GSM`,
      g: x.g,
      perKg: x.perKg,
      weave: x.weave,
      care: x.care,
      colours: x.colours.map((c) => [c.id, c.label, c.hex]),
    })),
    washes: washes.map((w) => [w.id, w.label, w.note, w.cost]),
    sizeTypes: sizeTypes.map((s) => [s.id, s.label, s.run, fraction(s.extra)]),
    pricing: {
      wastage: fraction(d.pricing.wastage),
      trims: d.pricing.trims,
      packing: d.pricing.packing,
      packKg: d.pricing.packKg,
      margin: fraction(d.pricing.margin),
      // Tiers are read high to low (the first one the quantity reaches wins).
      volume: [...d.pricing.volume].sort((a, b) => b.from - a.from).map((t) => [t.from, fraction(t.discount)]),
      smallRun: [fraction(d.pricing.smallRunStep), fraction(d.pricing.smallRunCap)],
      gsmRange: [d.pricing.gsmMin, d.pricing.gsmMax],
      shipping: shipping.map((s) => ({ id: s.id, label: s.label, perKg: s.perKg, min: s.min, days: s.days })),
    },
  };
}

/**
 * The look builder: one tab per collection, each with its own catalogue. The product's name (breadcrumbs, quote
 * category) comes from its entry in the categories collection, the one the Home and Products carousels show.
 */
export function resolveProductBuilder({ product, collections, text }, { categories }) {
  const name =
    categories.find((e) => e.slug === product)?.data.name ?? product.charAt(0).toUpperCase() + product.slice(1);
  const tabs = namedIds(collections, 'label').map((tab) => ({
    id: tab.id,
    label: tab.label,
    thumb: image(tab.thumb)?.url ?? '',
    style: null,
    catalogue: { ...catalogueFromTab(tab), name, category: name },
  }));
  return { tabs, text };
}

export const resolveRelatedLooks = ({ eyebrow, title, all, items }) => ({
  eyebrow,
  title,
  all,
  items: items.map((item) => ({
    label: item.label,
    cat: item.cat,
    moq: item.moq,
    photo: image(item.photo)?.url ?? '',
    alt: image(item.hover)?.url ?? '',
    href: item.link.href,
  })),
});
