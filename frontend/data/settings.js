// Site-wide settings: one Strapi single type ("site-setting"). Copied from the legacy footer, header
// and <head> (legacy/*.html). Every mailto/tel link and the footer read from here.
import 'server-only';

export const siteSettings = {
  id: 1,
  name: 'Struggle Style Inc.',
  shortName: 'Struggle Style',
  tagline: 'Quality textiles and apparel, manufactured with efficiency and sustainability for brands worldwide.',
  copyright: '© 2026 Struggle Style Inc. All rights reserved.',
  logo: {
    onDark: { url: 'images/logo-gold-dark.svg', alt: 'Struggle Style', width: 3700, height: 1524 },
    onLight: { url: 'images/logo-gold.svg', alt: '', width: 3700, height: 1524 },
    // Article pages: the light logo alone, with alt text. Product pages: the same gold logo.
    single: { url: 'images/logo-gold.svg', alt: 'Struggle Style', width: 3700, height: 1524 },
    product: { url: 'images/logo-gold.svg', alt: 'Struggle Style', width: 3700, height: 1524 },
  },
  contact: {
    email: 'info@strugglestyle.net',
    phone: '+1 (267) 536-8321',
    phoneHref: 'tel:+12675368321',
    whatsapp: '+1 (267) 536-8321',
    whatsappHref: 'https://wa.me/12675368321',
    // Footer contact block: two lines (legacy: "2221 Powel Avenue, 1st Floor,<br>Bronx, NY 10462").
    addressLines: ['2221 Powel Avenue, 1st Floor,', 'Bronx, NY 10462'],
  },
  offices: [
    { id: 1, name: 'Head office', address: '2221 Powel Avenue, 1st Floor, Bronx, NY 10462' },
    {
      id: 2,
      name: 'Hong Kong office',
      address: 'Kwong Yuen Building 2/F, Flat-P, 4 Kam Lam Street, Kowloon, Hong Kong',
    },
    {
      id: 3,
      name: 'Bangladesh office',
      address: 'Azhar Comfort Complex, Level 9, GA-130/A, Progati Sharani, Gulshan-1, Dhaka 1212',
    },
  ],
  social: [
    { id: 1, network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/struggle-style-wear-952125307' },
    { id: 2, network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/strugglestylewear' },
    { id: 3, network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/share/zWskqrghouEvd4Uw' },
    { id: 4, network: 'x', label: 'X', url: 'https://x.com/struggl86081532' },
  ],
  nav: [
    { id: 1, label: 'Home', href: '/' },
    { id: 2, label: 'Products', href: '/products' },
    { id: 3, label: 'Manufacturing', href: '/manufacturing' },
    { id: 4, label: 'Sustainability', href: '/sustainability' },
    { id: 5, label: 'About', href: '/about' },
    { id: 6, label: 'News', href: '/news' },
  ],
  cta: { label: 'Get a Quote', href: '/quote' },
  // Footer "Information" column. The legacy links go nowhere ("#"), except Contact (per-page target).
  infoLinks: [
    { id: 1, label: 'Terms & Conditions', href: '#' },
    { id: 2, label: 'Privacy Policy', href: '#' },
    { id: 3, label: 'Cookies', href: '#' },
    { id: 4, label: 'Contact', href: '#' },
  ],
  seo: {
    defaultTitle: 'Struggle Style | Responsible Apparel Manufacturing',
    titleTemplate: '%s | Struggle Style',
    defaultDescription:
      'Struggle Style manufactures lingerie, denim, sweaters, wovens and knits for brands in the US, Canada, the UK, the EU and Latin America.',
    themeColor: '#2B241C',
    productThemeColor: '#11402A',
  },
};

// Per-page <title>/<meta description> exactly as legacy (legacy/*.html <head>).
export const pageSeo = {
  home: { title: 'Struggle Style | Responsible Apparel Manufacturing', description: null },
  products: { title: 'Products | Struggle Style', description: null },
  manufacturing: { title: 'Manufacturing | Struggle Style', description: null },
  news: { title: 'News | Struggle Style', description: null },
  quote: { title: 'Get a Quote | Struggle Style', description: null },
  about: {
    title: 'About Us | Struggle Style',
    description:
      'About Struggle Style Inc.: a message from our CEO on bringing together apparel and art, from Bangladesh to New York.',
  },
  sustainability: {
    title: 'Sustainability | Struggle Style',
    description:
      'How Struggle Style reduces environmental impact, lowers emissions, minimises waste and uses resources efficiently across apparel manufacturing.',
  },
  article: {
    title: 'Article | Struggle Style',
    description: 'Stories and practical guides from Struggle Style on garment manufacturing, materials and quality.',
  },
  notFound: { title: 'Article not found | Struggle Style', description: null },
  // Both product pages share the woven description in legacy (denim.html is a copy of woven.html).
  productDenim: {
    title: 'Denim | Struggle Style',
    description:
      'Build a woven look: shirts, blazers, dresses, trousers and skirts in cotton poplin or satin charmeuse, made to order by Struggle Style.',
  },
  productLingerie: {
    title: 'Lingerie | Struggle Style',
    description:
      'Build a woven look: shirts, blazers, dresses, trousers and skirts in cotton poplin or satin charmeuse, made to order by Struggle Style.',
  },
  productSweater: {
    title: 'Sweater | Struggle Style',
    description:
      'Build a woven look: shirts, blazers, dresses, trousers and skirts in cotton poplin or satin charmeuse, made to order by Struggle Style.',
  },
  productKnit: {
    title: 'Knit | Struggle Style',
    description:
      'Build a woven look: shirts, blazers, dresses, trousers and skirts in cotton poplin or satin charmeuse, made to order by Struggle Style.',
  },
  productWoven: {
    title: 'Woven | Struggle Style',
    description:
      'Build a woven look: shirts, blazers, dresses, trousers and skirts in cotton poplin or satin charmeuse, made to order by Struggle Style.',
  },
};
