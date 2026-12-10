// The example collection tabs every product page starts with (the Denim page's "Jacket & jeans" and "Vest & maxi
// skirt"), and the builder a new tab starts with. Values are the site's current builder (data/productBuilder.js),
// in the shape the productBuilder section stores: objects instead of tuples, percentages as whole numbers.
// Its garment, fabric and colour keys are the ones the site has render files for (src/renders.js).

const garment = (id, type, label, code, moq, lead, use, cm, focus, build) => ({
  id, type, label, code, moq, leadMin: lead[0], leadMax: lead[1], use, cm, focusY: focus[0], focusZoom: focus[1], build,
});
const colours = (rows) => rows.map(([id, label, hex]) => ({ id, label, hex }));

export const exampleBuilder = () => ({
  garments: [
    garment('shirt', 'top', 'Shirt', 'SH', 300, [40, 55], 1.6, 2.8, [35, 2.2], ['Point collar, full button placket', 'Patch chest pocket', 'Dropped shoulder, barrel cuffs']),
    garment('blazer', 'top', 'Blazer', 'BZ', 200, [55, 70], 2.2, 6.5, [36, 2.1], ['Double-breasted, peak lapel', 'Flap pockets', 'Half-lined with recycled lining']),
    garment('dress', 'full', 'Dress', 'DR', 300, [45, 60], 2.4, 3.8, [47, 1.4], ['Square neck, adjustable straps', 'Shirred waist panel', 'Midi length, side seam pockets']),
    garment('pants', 'bottom', 'Trousers', 'PT', 300, [45, 60], 1.8, 3.0, [73, 1.95], ['High rise, straight wide leg', 'Elasticated back waistband', 'Side seam pockets']),
    garment('skirt', 'bottom', 'Skirt', 'SK', 300, [40, 55], 0.9, 2.0, [61, 3.0], ['Mini length, flared', 'Concealed side zip', 'Clean-finish hem']),
  ],
  fabrics: [
    {
      id: 'ss-w06', label: 'Cotton poplin', short: 'Poplin', code: 'PO', comp: '100% cotton', g: 115, perKg: 7.5, weave: 'Plain weave, 40s × 40s', care: 'Machine wash 30°C',
      colours: colours([['white', 'White', '#F5F5F1'], ['sky', 'Sky', '#B8CDE3'], ['sage', 'Sage', '#B9C8AE'], ['black', 'Black', '#232427']]),
    },
    {
      id: 'ss-s07', label: 'Satin charmeuse', short: 'Satin', code: 'ST', comp: '100% recycled polyester', g: 95, perKg: 9.2, weave: 'Satin weave, fluid drape', care: 'Hand wash cold',
      colours: colours([['champagne', 'Champagne', '#DCC7A3'], ['emerald', 'Emerald', '#1E6B4A'], ['lilac', 'Lilac', '#B3A0D4'], ['black', 'Black', '#1E1E22']]),
    },
  ],
  initial: { full: '', top: 'shirt', bottom: 'pants', fabric: 'ss-w06', colour: 'white' },
  washes: [
    { label: 'Raw / no wash', note: 'Crisp, as woven', cost: 0, selected: false },
    { label: 'Rinse wash', note: 'Softens, removes sizing', cost: 0.15, selected: true },
    { label: 'Enzyme wash', note: 'Soft hand, low water', cost: 0.35, selected: false },
    { label: 'Stone wash', note: 'Worn-in, faded', cost: 0.55, selected: false },
    { label: 'Bleach wash', note: 'Lightened, vintage look', cost: 0.6, selected: false },
  ],
  sizeTypes: [
    { label: 'Standard', run: 'XS – XL', extra: 0, selected: true },
    { label: 'Extended', run: 'XS – 3XL', extra: 6, selected: false },
    { label: 'Plus', run: '1X – 4X', extra: 12, selected: false },
    { label: 'Petite / Tall', run: 'P XS–L · T S–XL', extra: 4, selected: false },
  ],
  pricing: {
    wastage: 8, trims: 0.45, packing: 0.25, packKg: 0.06, margin: 12, smallRunStep: 25, smallRunCap: 40, gsmMin: 60, gsmMax: 400,
    volume: [
      { label: '5,000+ pcs', from: 5000, discount: 12 },
      { label: '3,000+ pcs', from: 3000, discount: 8 },
      { label: '1,000+ pcs', from: 1000, discount: 4 },
    ],
    shipping: [
      { label: 'FOB Chattogram', perKg: 0, min: 0, days: 'Ready at port', selected: false },
      { label: 'Sea freight', perKg: 1.1, min: 350, days: '25–35 days in transit', selected: true },
      { label: 'Air freight', perKg: 5.2, min: 250, days: '5–8 days in transit', selected: false },
      { label: 'Express courier', perKg: 9.5, min: 60, days: '3–5 days in transit', selected: false },
    ],
  },
  pictures: [],
});

/** One collection tab: its name, portrait, the outfit it opens on, and its own builder. */
export const exampleTab = (label, thumb, top, bottom) => {
  const builder = exampleBuilder();
  return { label, thumb: { url: thumb, alt: '' }, ...builder, initial: { ...builder.initial, top, bottom } };
};

/** The Denim page's tabs, the example every product page starts with. */
export const exampleTabs = () => [
  exampleTab('Jacket & jeans', '/products/denim/half.webp', 'blazer', 'pants'),
  exampleTab('Vest & maxi skirt', '/products/denim/skirt/half.webp', 'shirt', 'skirt'),
];
