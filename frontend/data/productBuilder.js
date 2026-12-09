// Product look builder catalogue: Strapi single type per product page ("product-builder").
// From legacy/products/woven.html `WOVEN`; legacy/products/denim.html carries an identical copy plus
// STYLES (its style bar). Values are unchanged; only paths are rewritten for the new routes
// ("../images/…" -> "images/…", "woven/looks/…" -> "products/woven/looks/…", "x.html" -> "/products/x").
// Legacy notes kept: `use` = fabric per piece (m²), `cm` = cut & make (USD), `perKg` = fabric price
// (USD/kg); every rate is SAMPLE, to be confirmed by Struggle Style before launch.
// `focus: [y%, zoom]`: the garment's vertical centre in the full-body render and the zoom that fills its tile.
import 'server-only';

const woven = {
  look: 'products/woven/looks/{first}-{second}-{fabric}-{colour}.webp',
  swatch: 'images/swatches/{fabric}-{colour}.webp',
  quoteUrl: '/quote',
  sampleDays: [7, 10],
  initial: { top: 'shirt', bottom: 'pants', fabric: 'ss-w06', colour: 'white' },
  garments: [
    {
      id: 'shirt',
      label: 'Shirt',
      type: 'top',
      code: 'SH',
      moq: 300,
      lead: [40, 55],
      use: 1.6,
      cm: 2.8,
      focus: [35, 2.2],
      build: ['Point collar, full button placket', 'Patch chest pocket', 'Dropped shoulder, barrel cuffs'],
    },
    {
      id: 'blazer',
      label: 'Blazer',
      type: 'top',
      code: 'BZ',
      moq: 200,
      lead: [55, 70],
      use: 2.2,
      cm: 6.5,
      focus: [36, 2.1],
      build: ['Double-breasted, peak lapel', 'Flap pockets', 'Half-lined with recycled lining'],
    },
    {
      id: 'dress',
      label: 'Dress',
      type: 'full',
      code: 'DR',
      moq: 300,
      lead: [45, 60],
      use: 2.4,
      cm: 3.8,
      focus: [47, 1.4],
      build: ['Square neck, adjustable straps', 'Shirred waist panel', 'Midi length, side seam pockets'],
    },
    {
      id: 'pants',
      label: 'Trousers',
      type: 'bottom',
      code: 'PT',
      moq: 300,
      lead: [45, 60],
      use: 1.8,
      cm: 3.0,
      focus: [73, 1.95],
      build: ['High rise, straight wide leg', 'Elasticated back waistband', 'Side seam pockets'],
    },
    {
      id: 'skirt',
      label: 'Skirt',
      type: 'bottom',
      code: 'SK',
      moq: 300,
      lead: [40, 55],
      use: 0.9,
      cm: 2.0,
      focus: [61, 3.0],
      build: ['Mini length, flared', 'Concealed side zip', 'Clean-finish hem'],
    },
  ],
  fabrics: [
    {
      id: 'ss-w06',
      label: 'Cotton poplin',
      short: 'Poplin',
      code: 'PO',
      comp: '100% cotton',
      gsm: '115 GSM',
      g: 115,
      perKg: 7.5,
      weave: 'Plain weave, 40s × 40s',
      care: 'Machine wash 30°C',
      colours: [
        ['white', 'White', '#F5F5F1'],
        ['sky', 'Sky', '#B8CDE3'],
        ['sage', 'Sage', '#B9C8AE'],
        ['black', 'Black', '#232427'],
      ],
    },
    {
      id: 'ss-s07',
      label: 'Satin charmeuse',
      short: 'Satin',
      code: 'ST',
      comp: '100% recycled polyester',
      gsm: '95 GSM',
      g: 95,
      perKg: 9.2,
      weave: 'Satin weave, fluid drape',
      care: 'Hand wash cold',
      colours: [
        ['champagne', 'Champagne', '#DCC7A3'],
        ['emerald', 'Emerald', '#1E6B4A'],
        ['lilac', 'Lilac', '#B3A0D4'],
        ['black', 'Black', '#1E1E22'],
      ],
    },
  ],
  // "You may also like"; `alt` is revealed on hover.
  related: [
    {
      label: 'Chunky rib sweater',
      cat: 'Sweater',
      moq: '600',
      photo: 'images/look-chunkyknit.jpg',
      alt: 'images/swatches/ss-k08-cream.webp',
      href: '/products/sweater',
    },
    {
      label: 'Cropped denim jacket',
      cat: 'Denim',
      moq: '1,000',
      photo: 'images/look-denimjacket.jpg',
      alt: 'images/swatches/ss-d01-mid-wash.webp',
      href: '/products/denim',
    },
    {
      label: 'Cable knit vest',
      cat: 'Sweater',
      moq: '600',
      photo: 'images/look-knitvest.jpg',
      alt: 'images/swatches/ss-k08-bottle-green.webp',
      href: '/products/sweater',
    },
    {
      label: 'Sweatshirt & baggy jeans',
      cat: 'Knit',
      moq: '1,000',
      photo: 'images/look-sweatshirt.jpg',
      alt: 'images/swatches/ss-t05-sand.webp',
      href: '/products/knit',
    },
  ],
  // Wash: [id, label, note, USD per piece]; size type: [id, label, size run, extra fabric]. SAMPLE rates.
  washes: [
    ['raw', 'Raw / no wash', 'Crisp, as woven', 0],
    ['rinse', 'Rinse wash', 'Softens, removes sizing', 0.15],
    ['enzyme', 'Enzyme wash', 'Soft hand, low water', 0.35],
    ['stone', 'Stone wash', 'Worn-in, faded', 0.55],
    ['bleach', 'Bleach wash', 'Lightened, vintage look', 0.6],
  ],
  sizeTypes: [
    ['standard', 'Standard', 'XS – XL', 0],
    ['extended', 'Extended', 'XS – 3XL', 0.06],
    ['plus', 'Plus', '1X – 4X', 0.12],
    ['petite-tall', 'Petite / Tall', 'P XS–L · T S–XL', 0.04],
  ],
  pricing: {
    wastage: 0.08, // cutting loss on fabric
    trims: 0.45, // buttons, labels, thread per garment
    packing: 0.25, // polybag, hangtag, carton share per piece
    packKg: 0.06, // packed weight added per piece
    margin: 0.12, // factory overhead & margin
    volume: [
      [5000, 0.12],
      [3000, 0.08],
      [1000, 0.04],
    ], // [from qty, discount]
    smallRun: [0.25, 0.4], // below MOQ: +25% per MOQ multiple short, capped at 40%
    gsmRange: [60, 400],
    shipping: [
      { id: 'fob', label: 'FOB Chattogram', perKg: 0, min: 0, days: 'Ready at port' },
      { id: 'sea', label: 'Sea freight', perKg: 1.1, min: 350, days: '25–35 days in transit' },
      { id: 'air', label: 'Air freight', perKg: 5.2, min: 250, days: '5–8 days in transit' },
      { id: 'express', label: 'Express courier', perKg: 9.5, min: 60, days: '3–5 days in transit' },
    ],
  },
};

// Denim page style bar (legacy denim.html STYLES); thumbs were relative to products/.
// `details`: the detail photos shown under the builder while that tab is selected (in this order).
const denimStyles = [
  {
    id: 'jacket',
    label: 'Jacket & jeans',
    thumb: 'products/denim/half.webp',
    top: 'blazer',
    bottom: 'pants',
    details: [
      { url: 'products/denim/detail.webp', alt: 'Distressed knee and whiskered front of the light-wash jeans' },
      { url: 'products/denim/hem.webp', alt: 'Raw-edge wide-leg jean hems over pointed denim boots' },
      { url: 'products/denim/placket.webp', alt: 'Jacket front placket with metal shank buttons and flap chest pockets' },
      { url: 'products/denim/wash.webp', alt: 'Close-up of the faded light-blue wash and side seam' },
    ],
  },
  {
    id: 'skirt',
    label: 'Vest & maxi skirt',
    thumb: 'products/denim/skirt/half.webp',
    top: 'shirt',
    bottom: 'skirt',
    details: [
      { url: 'products/denim/skirt/belt.webp', alt: 'Western belt with a silver buckle on the maxi skirt waistband' },
      { url: 'products/denim/skirt/hem.webp', alt: 'Maxi skirt hem falling over open-toe denim heels' },
      { url: 'products/denim/skirt/panels.webp', alt: 'Vertical seamed panels running down the maxi skirt' },
      { url: 'products/denim/skirt/vest.webp', alt: 'Two-tone ribbed and woven denim halter vest with a patch pocket' },
    ],
  },
];

// Sub-collections for the other pages: each tab puts a different top and bottom on the avatar. Thumbs reuse the
// woven look renders until each collection has its own photography.
const thumb = (first, second) => `products/woven/looks/${first}-${second}-ss-w06-white.webp`;
const sub = (id, label, top, bottom) => ({
  id,
  label,
  thumb: thumb(top ?? 'none', bottom ?? 'none'),
  top,
  bottom,
});
const wovenStyles = [
  sub('shirt-trouser', 'Shirt & trousers', 'shirt', 'pants'),
  sub('blazer-trouser', 'Blazer & trousers', 'blazer', 'pants'),
  sub('shirt-skirt', 'Shirt & skirt', 'shirt', 'skirt'),
  sub('blazer-skirt', 'Blazer & skirt', 'blazer', 'skirt'),
];
const lingerieStyles = [
  sub('top-set', 'Shirt set', 'shirt', null),
  sub('lounge', 'Lounge trousers', null, 'pants'),
  sub('slip', 'Slip skirt', null, 'skirt'),
];
const sweaterStyles = [
  sub('classic', 'Classic layers', 'blazer', null),
  sub('cosy', 'Cosy & trousers', 'shirt', 'pants'),
  sub('winter-skirt', 'Winter skirt', 'shirt', 'skirt'),
];
const knitStyles = [
  sub('everyday', 'Everyday knit', 'shirt', null),
  sub('knit-trouser', 'Knit & trousers', 'shirt', 'pants'),
  sub('knit-skirt', 'Knit & skirt', 'blazer', 'skirt'),
];

export const productBuilders = {
  woven: { slug: 'woven', name: 'Woven', category: 'Woven', seoKey: 'productWoven', styles: wovenStyles, ...woven },
  denim: { slug: 'denim', name: 'Denim', category: 'Denim', seoKey: 'productDenim', styles: denimStyles, ...woven },
  // Every other category card opens the same builder, under its own name.
  lingerie: { slug: 'lingerie', name: 'Lingerie', category: 'Lingerie', seoKey: 'productLingerie', styles: lingerieStyles, ...woven },
  sweater: { slug: 'sweater', name: 'Sweater', category: 'Sweater', seoKey: 'productSweater', styles: sweaterStyles, ...woven },
  knit: { slug: 'knit', name: 'Knit', category: 'Knit', seoKey: 'productKnit', styles: knitStyles, ...woven },
};
