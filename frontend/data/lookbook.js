// Lookbook ring looks: Strapi collection "look". From legacy/products.html (LOOKS + the ring markup).
// Piece swatch paths are relative to images/ in legacy; stored here as full public paths.
// `code` and `number` are derived exactly as legacy did (SS-L01…, "Look 01 of 10").
import 'server-only';

export const looks = [
  {
    id: 1,
    name: 'Silk sleep set',
    category: 'Lingerie',
    code: 'SS-L01',
    image: { url: 'images/cat-lingerie.jpg', alt: 'Silk sleep set' },
    pieces: [
      {
        swatch: 'images/swatches/ss-s07-lilac-sm.webp',
        name: 'Satin shirt top',
        detail: 'Mulberry silk, 19 momme',
        moq: '500 pcs',
      },
      {
        swatch: 'images/swatches/ss-s07-lilac-sm.webp',
        name: 'Wide sleep trousers',
        detail: 'Mulberry silk, 19 momme',
        moq: '500 pcs',
      },
      {
        swatch: 'images/swatches/ss-w06-white-sm.webp',
        name: 'Piped trims',
        detail: 'Organic cotton piping',
        moq: 'Included',
      },
    ],
  },
  {
    id: 2,
    name: 'Rib denim vest',
    category: 'Denim',
    code: 'SS-L02',
    image: { url: 'images/cat-denim.jpg', alt: 'Rib denim vest' },
    pieces: [
      {
        swatch: 'images/swatches/ss-d01-indigo-sm.webp',
        name: 'Rib-knit denim vest',
        detail: 'Cotton denim, 10 oz',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-d01-mid-wash-sm.webp',
        name: 'Relaxed jeans',
        detail: 'Cotton denim, 12 oz, eco-wash',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-d01-indigo-sm.webp',
        name: 'Denim shoulder bag',
        detail: 'Denim offcuts, upcycled',
        moq: '1,000 pcs',
      },
    ],
  },
  {
    id: 3,
    name: 'Soft knit set',
    category: 'Sweater',
    code: 'SS-L03',
    image: { url: 'images/cat-sweater.jpg', alt: 'Soft knit set' },
    pieces: [
      {
        swatch: 'images/swatches/ss-k08-cream-sm.webp',
        name: 'Boxy knit top',
        detail: 'Recycled wool blend, 7GG',
        moq: '600 pcs',
      },
      {
        swatch: 'images/swatches/ss-d01-mid-wash-sm.webp',
        name: 'Wide-leg jeans',
        detail: 'Cotton denim, 12 oz',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-j02-off-white-sm.webp',
        name: 'Knit care label',
        detail: 'Organic cotton label',
        moq: 'Included',
      },
    ],
  },
  {
    id: 4,
    name: 'Satin shirt suit',
    category: 'Woven',
    code: 'SS-L04',
    image: { url: 'images/cat-woven.jpg', alt: 'Satin shirt suit' },
    pieces: [
      {
        swatch: 'images/swatches/ss-s07-champagne-sm.webp',
        name: 'Oversized satin shirt',
        detail: 'Silk-touch satin, 120 GSM',
        moq: '800 pcs',
      },
      {
        swatch: 'images/swatches/ss-s07-champagne-sm.webp',
        name: 'Straight trousers',
        detail: 'Silk-touch satin, 120 GSM',
        moq: '800 pcs',
      },
      {
        swatch: 'images/swatches/ss-w06-white-sm.webp',
        name: 'Shell buttons',
        detail: 'Natural shell, 4-hole',
        moq: 'Included',
      },
    ],
  },
  {
    id: 5,
    name: 'Active set',
    category: 'Knit',
    code: 'SS-L05',
    image: { url: 'images/cat-knit.jpg', alt: 'Active set' },
    pieces: [
      {
        swatch: 'images/swatches/ss-r03-dusty-rose-sm.webp',
        name: 'Sports bra',
        detail: 'Recycled nylon-elastane',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-r03-dusty-rose-sm.webp',
        name: 'High-rise leggings',
        detail: 'Recycled nylon-elastane',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-k08-charcoal-sm.webp',
        name: 'Logo waistband',
        detail: 'Jacquard elastic',
        moq: 'Included',
      },
    ],
  },
  {
    id: 6,
    name: 'Cable knit vest',
    category: 'Sweater',
    code: 'SS-L06',
    image: { url: 'images/look-knitvest.jpg', alt: 'Cable knit vest' },
    pieces: [
      {
        swatch: 'images/swatches/ss-k08-cream-sm.webp',
        name: 'Cable knit vest',
        detail: 'Organic cotton, 5GG',
        moq: '600 pcs',
      },
      {
        swatch: 'images/swatches/ss-t05-sand-sm.webp',
        name: 'Pleated chinos',
        detail: 'Cotton twill, 260 GSM',
        moq: '800 pcs',
      },
      {
        swatch: 'images/swatches/ss-k08-bottle-green-sm.webp',
        name: 'Contrast tipping',
        detail: 'Recycled yarn trim',
        moq: 'Included',
      },
    ],
  },
  {
    id: 7,
    name: 'Denim jacket set',
    category: 'Denim',
    code: 'SS-L07',
    image: { url: 'images/look-denimjacket.jpg', alt: 'Denim jacket set' },
    pieces: [
      {
        swatch: 'images/swatches/ss-d01-mid-wash-sm.webp',
        name: 'Cropped denim jacket',
        detail: 'Cotton denim, 12 oz',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-d01-indigo-sm.webp',
        name: 'Straight jeans',
        detail: 'Cotton denim, 12 oz, eco-wash',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-j02-off-white-sm.webp',
        name: 'Ribbed crop top',
        detail: 'Organic jersey, 180 GSM',
        moq: '1,000 pcs',
      },
    ],
  },
  {
    id: 8,
    name: 'Linen maxi dress',
    category: 'Woven',
    code: 'SS-L08',
    image: { url: 'images/look-linendress.jpg', alt: 'Linen maxi dress' },
    pieces: [
      {
        swatch: 'images/swatches/ss-w06-sage-sm.webp',
        name: 'Linen maxi dress',
        detail: 'Linen-cotton blend, 150 GSM',
        moq: '800 pcs',
      },
      {
        swatch: 'images/swatches/ss-w06-white-sm.webp',
        name: 'Self-fabric belt',
        detail: 'Linen-cotton blend',
        moq: 'Included',
      },
      {
        swatch: 'images/swatches/ss-j02-terracotta-sm.webp',
        name: 'Dye options',
        detail: 'Low-impact reactive dyes',
        moq: 'Included',
      },
    ],
  },
  {
    id: 9,
    name: 'Sweatshirt & baggy jeans',
    category: 'Knit',
    code: 'SS-L09',
    image: { url: 'images/look-sweatshirt.jpg', alt: 'Sweatshirt & baggy jeans' },
    pieces: [
      {
        swatch: 'images/swatches/ss-t05-sand-sm.webp',
        name: 'Crewneck sweatshirt',
        detail: 'Recycled French terry, 320 GSM',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-d01-indigo-sm.webp',
        name: 'Baggy jeans',
        detail: 'Cotton denim, 13 oz',
        moq: '1,000 pcs',
      },
      {
        swatch: 'images/swatches/ss-t05-black-sm.webp',
        name: 'Chest print',
        detail: 'Water-based ink',
        moq: 'Included',
      },
    ],
  },
  {
    id: 10,
    name: 'Chunky knit sweater',
    category: 'Sweater',
    code: 'SS-L10',
    image: { url: 'images/look-chunkyknit.jpg', alt: 'Chunky knit sweater' },
    pieces: [
      {
        swatch: 'images/swatches/ss-k08-cream-sm.webp',
        name: 'Chunky rib sweater',
        detail: 'Wool blend, 3GG',
        moq: '600 pcs',
      },
      {
        swatch: 'images/swatches/ss-k08-camel-sm.webp',
        name: 'Colour option',
        detail: 'Wool blend, 3GG',
        moq: '600 pcs',
      },
      {
        swatch: 'images/swatches/ss-w06-white-sm.webp',
        name: 'Woven brand label',
        detail: 'Recycled polyester',
        moq: 'Included',
      },
    ],
  },
];
