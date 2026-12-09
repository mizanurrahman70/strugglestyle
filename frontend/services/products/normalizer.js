// Strapi product-collection rows -> the builder's style shape { id, label, thumb, top, bottom, details }.
// `thumb` stays a URL string, as in data/productBuilder.js; `details` are media objects in stored order.
import { byOrder, lines, media, rows } from '../cms/normalize.js';

export const normalizeCollections = (res) =>
  [...rows(res)].sort(byOrder).map((c) => ({
    id: c.key,
    label: c.name,
    thumb: media(c.thumb)?.url ?? null,
    top: c.top ?? null,
    bottom: c.bottom ?? null,
    details: (c.details ?? []).map((d) => media(d, `${c.name} detail`)),
  }));

// Strapi look rows -> the lookbook's look shape { id, name, category, code, image, pieces }.
// `category` is the category's display name (the ring prints it), `swatch` stays a URL string.
export const normalizeLooks = (res) =>
  [...rows(res)].sort(byOrder).map((l) => ({
    id: l.id,
    name: l.name,
    category: l.category?.name ?? '',
    code: l.code,
    image: media(l.image, l.name),
    pieces: (l.pieces ?? []).map((p) => ({
      swatch: media(p.swatch, p.name)?.url ?? null,
      name: p.name,
      detail: p.detail ?? '',
      moq: p.moq,
    })),
  }));

// A number from Strapi (decimals can arrive as text). Anything else throws, so the page falls back to the local
// data instead of pricing with NaN.
const num = (v, what) => {
  const n = v == null || (typeof v === 'string' && v.trim() === '') ? NaN : Number(v);
  if (!Number.isFinite(n)) throw new Error(`product-builder: ${what} is not a number`);
  return n;
};
const list = (v, what) => {
  if (!Array.isArray(v) || !v.length) throw new Error(`product-builder: ${what} is empty`);
  return v;
};

// One Product Builder entry -> the builder catalogue's editable part, in today's shape (tuples and the
// `pricing` block included), so pricing.js, utils.js and the components stay as they are (design D2).
// Image-bound and code-bound values (look and swatch paths, quote link, first selection) are not in the CMS:
// the service merges them from the local data. Throws when a value the calculator needs is missing.
export function normalizeBuilder(b) {
  if (!b) throw new Error('product-builder: empty entry');
  const pricing = {
    wastage: num(b.wastage, 'wastage'),
    trims: num(b.trims, 'trims'),
    packing: num(b.packing, 'packing'),
    packKg: num(b.packKg, 'packKg'),
    margin: num(b.margin, 'margin'),
    // Discounts apply from the highest quantity down, so the tiers are sorted that way.
    volume: list(b.volumeTiers, 'volumeTiers')
      .map((t) => [num(t.fromQty, 'fromQty'), num(t.discount, 'discount')])
      .sort((x, y) => y[0] - x[0]),
    smallRun: [num(b.smallRunStep, 'smallRunStep'), num(b.smallRunCap, 'smallRunCap')],
    gsmRange: [num(b.gsmMin, 'gsmMin'), num(b.gsmMax, 'gsmMax')],
    shipping: list(b.shippingMethods, 'shippingMethods').map((s) => ({
      id: s.key,
      label: s.label,
      perKg: num(s.perKg, 'perKg'),
      min: num(s.minimum, 'minimum'),
      days: s.days,
    })),
  };
  return {
    sampleDays: [num(b.sampleDaysMin, 'sampleDaysMin'), num(b.sampleDaysMax, 'sampleDaysMax')],
    garments: list(b.garments, 'garments').map((g) => ({
      id: g.key,
      label: g.label,
      type: g.type,
      code: g.code,
      moq: num(g.moq, 'moq'),
      lead: [num(g.leadMin, 'leadMin'), num(g.leadMax, 'leadMax')],
      use: num(g.use, 'use'),
      cm: num(g.cm, 'cm'),
      focus: [num(g.focusY, 'focusY'), num(g.focusZoom, 'focusZoom')],
      build: lines(g.build),
    })),
    fabrics: list(b.fabrics, 'fabrics').map((f) => ({
      id: f.key,
      label: f.label,
      short: f.short,
      code: f.code,
      comp: f.composition,
      gsm: f.gsm,
      g: num(f.grams, 'grams'),
      perKg: num(f.pricePerKg, 'pricePerKg'),
      weave: f.weave,
      care: f.care,
      colours: list(f.colours, `${f.key} colours`).map((c) => [c.key, c.name, c.hex]),
    })),
    related: (b.related ?? []).map((r) => ({
      label: r.label,
      cat: r.category?.name ?? '',
      moq: r.moq,
      photo: media(r.photo)?.url ?? null,
      alt: media(r.hoverPhoto)?.url ?? null,
      href: r.category?.slug ? `/products/${r.category.slug}` : '/products',
    })),
    washes: list(b.washes, 'washes').map((w) => [w.key, w.label, w.note ?? '', num(w.costPerPiece, 'costPerPiece')]),
    sizeTypes: list(b.sizeTypes, 'sizeTypes').map((s) => [s.key, s.label, s.sizeRun ?? '', num(s.extraFabric, 'extraFabric')]),
    pricing,
  };
}
