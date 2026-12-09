'use strict';
const { media, rel, UID, lines, entry } = require('../lib/markers');

// The product builder (garments, fabrics, washes, sizes, price rates, related cards) as the default entry: the one
// with no category, used by every product page. All five pages spread the same catalogue, so `productBuilders.woven`
// is the source. Category entries are the editor's to create.
function mapBuilder({ productBuilder }) {
  if (!productBuilder) return [];
  const b = productBuilder.productBuilders.woven;
  const { pricing: p } = b;
  return [
    entry(UID.productBuilder, 'name', {
      name: 'Default',
      garments: b.garments.map((g) => ({
        key: g.id, label: g.label, type: g.type, code: g.code, moq: g.moq,
        leadMin: g.lead[0], leadMax: g.lead[1], use: g.use, cm: g.cm,
        focusY: g.focus[0], focusZoom: g.focus[1], build: lines(g.build),
      })),
      fabrics: b.fabrics.map((f) => ({
        key: f.id, label: f.label, short: f.short, code: f.code, composition: f.comp, gsm: f.gsm,
        grams: f.g, pricePerKg: f.perKg, weave: f.weave, care: f.care,
        colours: f.colours.map(([key, name, hex]) => ({ key, name, hex })),
      })),
      washes: b.washes.map(([key, label, note, costPerPiece]) => ({ key, label, note, costPerPiece })),
      sizeTypes: b.sizeTypes.map(([key, label, sizeRun, extraFabric]) => ({ key, label, sizeRun, extraFabric })),
      shippingMethods: p.shipping.map((s) => ({ key: s.id, label: s.label, perKg: s.perKg, minimum: s.min, days: s.days })),
      volumeTiers: p.volume.map(([fromQty, discount]) => ({ fromQty, discount })),
      sampleDaysMin: b.sampleDays[0],
      sampleDaysMax: b.sampleDays[1],
      wastage: p.wastage, trims: p.trims, packing: p.packing, packKg: p.packKg, margin: p.margin,
      smallRunStep: p.smallRun[0], smallRunCap: p.smallRun[1],
      gsmMin: p.gsmRange[0], gsmMax: p.gsmRange[1],
      related: b.related.map((r) => {
        const slug = r.href.replace(/^\/products\//, '');
        return {
          label: r.label, moq: r.moq,
          category: rel(UID.category, 'slug', slug),
          photo: media(r.photo, r.label),
          hoverPhoto: media(r.alt),
        };
      }),
    }),
  ];
}

module.exports = { mapBuilder };
