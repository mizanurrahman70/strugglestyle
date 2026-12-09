// Home page content: Strapi single type "home-page". From legacy/index.html.
import 'server-only';

// Hero slideshow, fixed order. Each title line is one entry (legacy used "<br>" between them).
export const heroSlides = [
  {
    id: 1,
    label: 'Finished garments',
    titleLines: ['Finished garments made', 'to your specification'],
    text: 'Lingerie, denim, sweaters, wovens and knits — sampled, graded and produced to your tech pack with transparent costing at every step.',
    image: { url: 'images/heros/finished-garments.webp', alt: '' },
    mobileImage: { url: 'images/heros/mobile/finished-garments.webp', alt: '' },
  },
  {
    id: 2,
    label: 'Raw materials',
    titleLines: ['Responsible raw materials', 'from the field'],
    text: 'Organic and recycled cotton options for every collection, chosen together with you at the sampling stage before bulk production begins.',
    image: { url: 'images/heros/raw-materials.webp', alt: '' },
    mobileImage: { url: 'images/heros/mobile/raw-materials.webp', alt: '' },
  },
  {
    id: 3,
    label: 'Production',
    titleLines: ['Skilled hands on', 'a fair floor'],
    text: 'Safe, well-lit floors and fair working hours, with careful quality checks at every stage of production, from cutting to packing.',
    image: { url: 'images/heros/production.webp', alt: '' },
    mobileImage: { url: 'images/heros/mobile/production.webp', alt: '' },
  },
  {
    id: 4,
    label: 'Energy',
    titleLines: ['Working toward cleaner', 'energy and efficiency'],
    text: 'Efficient machinery in use today, with renewable energy planning under way to lower the footprint of every garment we make.',
    image: { url: 'images/heros/clean-energy.webp', alt: '' },
    mobileImage: { url: 'images/heros/mobile/clean-energy.webp', alt: '' },
  },
  {
    id: 5,
    label: 'Shipping',
    titleLines: ['Shipped to brands', 'around the world'],
    text: 'FOB Chattogram or delivered straight to your port, with clear lead times and a detailed quotation within one business day.',
    image: { url: 'images/heros/shipping.webp', alt: '' },
    mobileImage: { url: 'images/heros/mobile/shipping.webp', alt: '' },
  },
];

// Proof stats band. `icon` names the legacy inline SVG (see components/home/ProofStats).
export const proofStats = [
  { id: 1, icon: 'sprout', value: '100,000', label: 'Pieces monthly capacity' },
  { id: 2, icon: 'globe', value: '3+ markets', label: 'Africa, Canada, UAE & more' },
  { id: 3, icon: 'heart', value: '40 people', label: 'On our team' },
];

export const latestIntro = {
  title: 'Latest from Struggle Style',
  lead: 'Fresh updates from our factory floor: new fabrics, sustainability milestones and stories from the team behind your garments.',
};

// "Ready to source?" band (#quote). Contact email/phone come from site settings.
export const quoteBand = {
  title: 'Ready to source? Get an instant price estimate.',
  text: 'Share a few details about your order. Our team replies with a tailored quotation and sampling plan within one business day.',
  primary: { label: 'Get a quote', href: '/quote' },
  secondary: { label: 'Chat on WhatsApp' },
  listTitle: 'What to send us',
  list: [
    'Product style and category',
    'Order quantity',
    'Fabric preferences',
    'Target price and tech pack (if you have one)',
  ],
};
