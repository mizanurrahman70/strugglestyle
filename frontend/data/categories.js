// Product categories: Strapi collection "category". Shared by the Home and Products carousels
// (identical markup in legacy/index.html and legacy/products.html).
// `productImage` (optional) replaces `image` on the Products page card only.
// Every card has a clip (design D7a); Lingerie's is a placeholder until its own clip exists.
import 'server-only';

export const categories = [
  {
    id: 1,
    slug: 'lingerie',
    name: 'Lingerie',
    summary: 'Sleepwear, bras & briefs',
    href: '/products/lingerie',
    image: { url: 'images/cat-lingerie.jpg', alt: 'Model wearing a lilac silk sleepwear set' },
    gallery: ['images/lingerie.jpg'],
    clip: { url: 'media/clips/woven.mp4', mime: 'video/mp4', placeholder: true },
    holdIntro: false,
  },
  {
    id: 2,
    slug: 'denim',
    name: 'Denim',
    summary: 'Jeans, jackets & vests',
    href: '/products/denim',
    image: { url: 'images/cat-denim.jpg', alt: 'Model wearing a denim vest' },
    // Products page card only (Home keeps `image`). The other categories have none until their photography exists.
    productImage: { url: 'products/denim/model.webp', alt: 'Model in a light-wash denim jacket and wide-leg jeans' },
    gallery: [
      'products/denim/model.webp',
      'products/denim/skirt/model.webp',
      'images/look-denimjacket.jpg',
      'products/denim/half.webp',
      'images/denim-folded.jpg',
    ],
    clip: { url: 'media/clips/denim.mp4', mime: 'video/mp4' },
    // legacy data-hold: the intro preloader waits for this clip
    holdIntro: true,
  },
  {
    id: 3,
    slug: 'sweater',
    name: 'Sweater',
    summary: 'Pullovers & knit tops',
    href: '/products/sweater',
    image: { url: 'images/cat-sweater.jpg', alt: 'Model wearing a pink knit top' },
    gallery: ['images/look-chunkyknit.jpg', 'images/look-knitvest.jpg', 'images/sweater-scissors.jpg'],
    clip: { url: 'products/denim/jacketVideo/jacket.mp4', mime: 'video/mp4' },
    holdIntro: false,
  },
  {
    id: 4,
    slug: 'woven',
    name: 'Woven',
    summary: 'Shirts, trousers & sets',
    href: '/products/woven',
    image: { url: 'images/cat-woven.jpg', alt: 'Model wearing a cream woven shirt' },
    gallery: ['images/look-linendress.jpg', 'images/shirts-flannel.jpg'],
    clip: { url: 'media/clips/woven.mp4', mime: 'video/mp4' },
    holdIntro: false,
  },
  {
    id: 5,
    slug: 'knit',
    name: 'Knit',
    summary: 'Activewear, tees & polos',
    href: '/products/knit',
    image: { url: 'images/cat-knit.jpg', alt: 'Model wearing a knit sports bra' },
    gallery: ['images/look-sweatshirt.jpg', 'images/shirts-wood.jpg', 'images/cotton-cloths.jpg'],
    clip: { url: 'products/denim/look.mp4', mime: 'video/mp4' },
    holdIntro: false,
  },
];

export const categoriesIntro = {
  title: 'Offering a diverse range of products',
  lead: 'Dedicated production teams, responsible material choices and consistent quality checks — from the first sample to the final shipment.',
  clipTag: '3D avatar clip',
};
