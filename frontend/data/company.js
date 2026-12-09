// About page content: Strapi single type "about-page" (CEO letter, journey, team, locations, CTA).
// From legacy/about.html. Titles that emphasise a word are split into parts: { text, em? }.
import 'server-only';

export const aboutTitle = [
  { text: 'We build the bridge between your ' },
  { text: 'expectation', em: true },
  { text: ' & reality' },
];

export const ceo = {
  name: 'Didarul Maksud',
  initials: 'DM',
  role: 'Chief Executive Officer',
  photo: { url: 'images/ceo.jpg', alt: 'Didarul Maksud, CEO of Struggle Style Inc.', width: 1360, height: 1538 },
  facts: [
    { year: '2020', text: 'Global trading began in Bangladesh' },
    { year: '2023', text: 'New York operation opened' },
  ],
  title: 'Apparel and art, made for the world',
  first:
    'With global economic activity recovering, we have resumed our quest to become the No. 1 brand around the world.',
  // Letter paragraphs. The first is always visible; the rest reveal one at a time on scroll (legacy).
  // `quote`: the pull-quote, with an emphasised last line.
  letter: [
    {
      type: 'paragraph',
      text: 'In 2020, we started our global trading from Bangladesh with a focus on bringing together apparel and art. Economies and people grew insular during the COVID-19 pandemic, but we have the power to brighten customer mood by conducting our business with energy and enthusiasm. Opened in September 2023, our newly refurbished STRUGGLE Style Inc. started operation from New York, USA, to optimize our idea for our buyers and partners.',
    },
    {
      type: 'paragraph',
      text: 'Our Struggle Style philosophy is to enrich the lives of people everywhere with simple, high-quality clothing. Struggle Style is the concrete expression of our commitment to reduce the environmental impact of our daily business activities, to help achieve sustainable growth for society, and to make the world a better place through our business and products. As society and Struggle Style evolve, affinity and support for Struggle Style is growing everywhere.',
    },
    { type: 'quote', text: 'Changing clothes. Changing commercial wisdom. ', emphasis: 'Changing the world.' },
    {
      type: 'paragraph',
      text: 'The unique concept of Struggle Style is the foundation on which we continue to expand our business internationally as we pursue our corporate commitment. I am keen to join forces with enterprising individuals and companies worldwide to build a framework for sustainable growth.',
    },
  ],
  signature: { name: 'Didarul Maksud', role: 'CEO, Struggle Style Inc.' },
};

export const journey = {
  title: [{ text: 'Let’s begin the ' }, { text: 'journey', em: true }, { text: ' with us' }],
  text: 'We are committed to providing our customers with the best quality products at competitive prices. We appreciate your promotional orders and look forward to a good business relationship.',
  steps: [
    { number: '01', title: 'Sampling', text: 'Fit, fabric and trims approved first' },
    { number: '02', title: 'Production', text: 'Planned, lean and quality checked' },
    { number: '03', title: 'Delivery', text: 'Packed and shipped on schedule' },
  ],
  primary: { label: 'Explore our concept', href: '/manufacturing' },
  secondary: { label: 'Request a quote', href: '/quote' },
  media: {
    href: '/manufacturing',
    ariaLabel: 'See how we manufacture',
    image: { url: 'images/heros/finished-garments.webp', alt: 'Finished garments ready for buyers' },
    tagline: 'Dhaka · Hong Kong · New York',
    badge: { title: 'See our manufacturing', text: 'From raw material to your door' },
  },
};

export const team = {
  title: 'The people behind Struggle Style',
  lead: 'Talk to us directly. Our leadership team works with every buyer and partner, from the first sample to the final shipment.',
  link: { label: 'Work with our team', href: '/quote' },
  members: [
    {
      id: 1,
      name: 'Didarul Maksud',
      initials: 'DM',
      role: 'Chief Executive Officer',
      photo: { url: 'images/ceo.jpg', alt: 'Didarul Maksud' },
      phone: { label: '+1 (267) 536-8321', href: 'tel:+12675368321' },
      email: 'didar@strugglestyle.net',
    },
    {
      id: 2,
      name: 'Kamrul Hasan',
      initials: 'KH',
      role: 'Chief Consultant, Sourcing & Supply Chain Management · USA office',
      photo: { url: 'images/team-kamrul.jpg', alt: 'Kamrul Hasan' },
      phone: { label: '+1 (347) 978-2389', href: 'tel:+13479782389' },
      email: 'kamrul@strugglestyle.net',
    },
  ],
};

// Offices with a map. `query` is the Google Maps search for the embed (legacy data-q, URL-encoded there).
export const locations = {
  title: 'Find our offices',
  lead: 'Three offices across three countries. Select one to see it on the map.',
  mapTitle: 'Office location map',
  openLabel: 'Open in Google Maps',
  offices: [
    {
      id: 1,
      name: 'Head office',
      place: 'New York, USA',
      address: '2221 Powel Avenue, 1st Floor, Bronx, NY 10462',
      query: '2221 Powel Avenue, Bronx, NY 10462',
    },
    {
      id: 2,
      name: 'Hong Kong office',
      place: 'Kowloon, Hong Kong',
      address: 'Kwong Yuen Building 2/F, Flat-P, 4 Kam Lam Street, Kowloon, Hong Kong',
      query: 'Kwong Yuen Building, 4 Kam Lam Street, Kowloon, Hong Kong',
    },
    {
      id: 3,
      name: 'Bangladesh office',
      place: 'Dhaka, Bangladesh',
      address: 'Azhar Comfort Complex, Level 9, GA-130/A, Progati Sharani, Gulshan-1, Dhaka 1212',
      query: 'Azhar Comfort Complex, Progati Sharani, Gulshan 1, Dhaka 1212',
    },
  ],
};

export const aboutCta = {
  title: 'Let’s build something together',
  text: 'Tell us about your brand and your next order. Our team replies with a tailored quotation within one business day.',
  button: 'Contact us',
  href: '/quote',
};
