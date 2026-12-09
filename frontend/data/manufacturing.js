// Manufacturing content: Strapi single type "manufacturing-page" plus the shared order-process steps.
// From legacy/manufacturing.html. The process ("From purchase order to shipped cartons") also appears on Home
// with the same steps; only the step-8 photo differs (Home: shipping1.jpg; Manufacturing: shipping.png, which
// replaces the legacy shipping.jpg that no longer exists — user decision).
import 'server-only';

export const processIntro = {
  title: 'From purchase order to shipped cartons',
  lead: 'Follow your garments through eight clear stages, from costing and sampling to cutting, sewing and shipping. Our merchandising team plans every detail, our production floor builds it, and you approve each step with one dedicated contact.',
  flowLabel: 'Order procurement flow chart',
  railLabel: 'Order procurement stages',
  lanes: [
    { title: 'Pre-production', team: 'Merchandising team' },
    { title: 'Production', team: 'Production floor' },
  ],
  gate: 'HandoffPP approved + materials in-house',
  prev: 'Previous',
  next: 'Next stage',
};

// `node` = the flow-chart box; the rest = the detail panel. `phase` groups the chip rail (1 pre-production, 2 production, 3 delivery).
export const processSteps = [
  {
    id: 1,
    phase: 1,
    rail: 'Order & merchandising',
    title: 'Order & merchandising',
    text: 'Your merchandiser takes the inquiry or purchase order and confirms styles, quantities, size ratio, target price and delivery date. Then they plan every milestone to that delivery date.',
    image: { url: 'images/shirts-wood.jpg', alt: 'Folded garments in a range of colours' },
    caption: 'Pre-production · Merchandising',
    does: [
      'Review your tech pack and bill of materials',
      'Costing and price confirmation',
      'Time & action calendar with milestone dates',
    ],
    you: { label: 'Your sign-off', text: 'Purchase order, unit price and delivery date' },
    node: {
      terminal: true,
      image: null,
      number: '01 · START',
      title: 'Order procurement',
      subtitle: 'Purchase order, costing & T&A plan',
    },
  },
  {
    id: 2,
    phase: 1,
    rail: 'Design & tech pack',
    title: 'Design & tech pack',
    text: 'Our design team turns your brief into production patterns graded across your size range. They also specify every trim, label and packaging detail.',
    image: { url: 'images/swatches/ss-l04-blush.webp', alt: 'Lingerie fabric swatch' },
    caption: 'Pre-production · Design',
    does: ['Pattern making and size grading', 'Trim, label and packaging specs', 'Colour standards and lab dips'],
    you: { label: 'Your sign-off', text: 'Lab dips and trim cards' },
    node: {
      terminal: false,
      image: 'images/swatches/ss-l04-blush-sm.webp',
      number: '02',
      title: 'Design & tech pack',
      subtitle: 'Patterns, grading, lab dips',
    },
  },
  {
    id: 3,
    phase: 1,
    rail: 'Sampling',
    title: 'Sampling',
    text: 'The sample section sews proto, fit and size-set samples until the garment is right. The approved pre-production sample becomes the standard the whole order is checked against.',
    image: { url: 'images/sew-woman.jpg', alt: 'Sample maker at an industrial sewing machine' },
    caption: 'Pre-production · Sample section',
    does: ['Proto and fit samples', 'Size-set samples across the range', 'Sealed pre-production (PP) sample'],
    you: { label: 'Your sign-off', text: 'Fit comments and PP sample approval' },
    node: {
      terminal: false,
      image: 'images/sew-woman.jpg',
      number: '03',
      title: 'Sampling',
      subtitle: 'Proto → fit → PP sample',
    },
  },
  {
    id: 4,
    phase: 1,
    rail: 'Raw material sourcing',
    title: 'Raw material sourcing',
    text: 'We book fabric, lace, elastic, hooks and cup mouldings from vetted mills and suppliers. Everything is checked on arrival, before it reaches the cutting table.',
    image: { url: 'images/fabric-rolls.jpg', alt: 'Rolls of fabric ready for production' },
    caption: 'Pre-production · Raw sourcing',
    does: ['Bulk fabric and trim booking', 'Incoming fabric and trim inspection', 'Shade and shrinkage testing'],
    you: { label: 'Your sign-off', text: 'Bulk fabric shade and quality' },
    node: {
      terminal: false,
      image: 'images/fabric-rolls.jpg',
      number: '04',
      title: 'Raw material sourcing',
      subtitle: 'Fabric & trims inspected',
    },
  },
  {
    id: 5,
    phase: 2,
    rail: 'Cutting',
    title: 'Cutting',
    text: 'Markers are planned to waste as little fabric as possible. The fabric is relaxed, spread and cut, and the panels are bundled by size and shade so every garment matches.',
    image: { url: 'images/cotton-cloths.jpg', alt: 'Stacked fabric prepared for cutting' },
    caption: 'Production · Cutting',
    does: [
      'Marker planning for low fabric waste',
      'Fabric relaxing, spreading and cutting',
      'Bundles numbered by size and shade',
    ],
    you: { label: 'You receive', text: 'Cutting report and photos' },
    node: {
      terminal: false,
      image: 'images/cotton-cloths.jpg',
      number: '05',
      title: 'Cutting',
      subtitle: 'Markers, spreading, bundles',
    },
  },
  {
    id: 6,
    phase: 2,
    rail: 'Sewing',
    title: 'Sewing',
    text: 'Bundles go to two dedicated lines with 34 sewing machines (Juki, Brother, Yamato and Sew Power) and 5 moulding machines for cups. Quality checks run on every line while the order is sewn.',
    image: { url: 'images/heros/production.webp', alt: 'Operators sewing garments on a production line' },
    caption: 'Production · Sewing',
    does: ['Line balancing for your styles', 'Cup moulding and assembly', 'Inline quality checks on every line'],
    you: { label: 'You receive', text: 'Production photos and progress updates' },
    node: {
      terminal: false,
      image: 'images/heros/production.webp',
      number: '06',
      title: 'Sewing',
      subtitle: '2 lines · 34 machines',
    },
  },
  {
    id: 7,
    phase: 2,
    rail: 'Finishing & quality',
    title: 'Finishing & quality',
    text: 'Each garment is trimmed, pressed, measured and labelled, then folded and packed to your packing list. A final AQL inspection checks the order against the approved PP sample before it ships.',
    image: { url: 'images/heros/finished-garments.webp', alt: 'Finished garments ready for packing' },
    caption: 'Production · Finishing',
    does: [
      'Thread trimming, pressing and measurement checks',
      'Labelling, folding and packing to your list',
      'Final AQL inspection',
    ],
    you: { label: 'Your sign-off', text: 'Final inspection report. Your own third-party inspector is welcome.' },
    node: {
      terminal: false,
      image: 'images/heros/finished-garments.webp',
      number: '07',
      title: 'Finishing & quality',
      subtitle: 'Packing + final AQL',
    },
  },
  {
    id: 8,
    phase: 3,
    rail: 'Shipping & storage',
    title: 'Shipping & storage',
    text: 'Packed cartons are stored dry until they ship. We handle booking and export documents, and the factory is only 21 km from Hazrat Shahjalal International Airport, which suits air shipments.',
    image: { url: 'images/heros/shipping1.jpg', alt: 'Cartons being prepared for shipment' },
    caption: 'Delivery · Shipping & storage',
    does: ['Dry, secure carton storage', 'Freight booking by air or sea', 'Export documentation'],
    you: { label: 'You receive', text: 'Shipping documents and tracking' },
    node: {
      terminal: true,
      image: null,
      number: '08 · DELIVERY',
      title: 'Shipping & storage',
      subtitle: 'Export docs, air or sea freight',
    },
  },
];

// Manufacturing page only: the step-8 photo (see note at the top).
export const manufacturingProcessImages = { 8: { url: 'images/heros/shipping.png' } };

export const mfgIntro = {
  title: 'Production Capacity',
  text: 'Our aim is to become one of the state-of-the-art leading companies, with a focus on responsible business, corporate ethics and protecting the environment. Our mission is to pursue sustainable business growth and continually refine our unique process. We foster a working environment that keeps our people satisfied, cherish the relationship with our stakeholders and are committed to a safe, greener environment. Our goal is to be renowned as a trustworthy and efficient partner for our associates, both local and foreign, by delivering products of high and consistent quality on time, and by engaging in ethical and sustainable business practices.',
  images: {
    main: { url: 'images/sew-line.jpg', alt: 'Operators working on a clean, well-lit sewing line' },
    inset: { url: 'images/sew-woman.jpg', alt: 'Operator at an industrial sewing machine' },
  },
  label: { title: 'Gazipur, Bangladesh', text: 'Holy Intimates · NASA Hitech Style' },
  badge: { title: 'One quality system', text: 'Inline & final AQL checks' },
  // Figures count up (value, optional prefix/suffix). Legacy: [data-count].
  factories: [
    {
      name: 'Holy Intimates',
      kind: 'Lingerie',
      figures: [
        { value: 100, suffix: 'K', label: 'Pieces per month' },
        { value: 34, label: 'Sewing machines' },
        { value: 2, label: 'Production lines' },
        { value: 40, label: 'Skilled people' },
      ],
    },
    {
      name: 'NASA Hitech Style',
      kind: 'Woven bottoms & denim',
      figures: [
        { value: 350, suffix: 'K', label: 'Pieces per month' },
        { value: 1200, suffix: '+', label: 'Machines' },
        { value: 7, label: 'Certifications' },
        { text: '2018', label: 'Established' },
      ],
    },
  ],
  total: { value: '450K', text: 'pieces a month across both factories' },
};

// Partners marquee ("OUR PARTNERS"): two different rows in legacy (machine makers, then brands).
// Logos: "from the previous strugglestyle.net page; show each only with that brand's permission".
export const partnersIntro = {
  title: 'OUR PARTNERS',
  lead: 'We work with leading machine makers and global brands from Japan, Europe and beyond. Their equipment and standards keep our production precise, efficient and on time.',
  ariaLabel: 'Our partners',
};
export const partnerCountries = [
  { id: 'all', label: 'All countries', flags: ['jp', 'it', 'fr'] },
  { id: 'jp', label: 'Japan', flags: ['jp'] },
  { id: 'de', label: 'Germany', flags: ['de'] },
  { id: 'it', label: 'Italy', flags: ['it'] },
  { id: 'sg', label: 'Singapore', flags: ['sg'] },
  { id: 'fr', label: 'France', flags: ['fr'] },
  { id: 'dk', label: 'Denmark', flags: ['dk'] },
];
export const partnerRows = [
  // Row 1: machine makers. Legacy repeats the set once visibly (hidden when filtering) and twice more
  // for screen readers only.
  {
    visibleRepeat: true,
    hiddenCopies: 2,
    items: [
      { country: 'jp', logo: { url: 'images/partners/juki.png', alt: 'JUKI' } },
      { country: 'de', logo: { url: 'images/partners/veit.png', alt: 'Veit' } },
      { country: 'jp', logo: { url: 'images/partners/kansai.png', alt: 'Kansai Special' } },
      { country: 'it', logo: { url: 'images/partners/euromac.png', alt: 'Euromac' } },
      { country: 'sg', logo: { url: 'images/partners/nisho.png', alt: 'Nisho Apparel Machinery' } },
      { country: 'sg', logo: { url: 'images/partners/focus.png', alt: 'Focus Garment Tech' } },
    ],
  },
  // Row 2: brands, scrolling the other way. One hidden copy.
  {
    visibleRepeat: false,
    hiddenCopies: 1,
    items: [
      { country: 'it', logo: { url: 'images/buyers/trussardi.png', alt: 'Trussardi' } },
      { country: 'it', logo: { url: 'images/buyers/silvian-heach.png', alt: 'Silvian Heach' } },
      { country: 'it', logo: { url: 'images/buyers/john-richmond.png', alt: 'John Richmond' } },
      { country: 'fr', logo: { url: 'images/buyers/christian-dior.png', alt: 'Christian Dior' } },
      { country: 'dk', logo: { url: 'images/buyers/bestseller.png', alt: 'Bestseller' } },
      { country: 'de', logo: { url: 'images/buyers/peek-cloppenburg.png', alt: 'Peek & Cloppenburg' } },
      { country: 'fr', logo: { url: 'images/buyers/du-pareil-au-meme.png', alt: 'Du Pareil au Même' } },
      { country: 'fr', logo: { url: 'images/buyers/sergent-major.png', alt: 'Sergent Major' } },
    ],
  },
];

// "Our factories at a glance": two partner factories, one spec sheet each (legacy: data from each
// factory's company profile). `certLogos` sizes and `size` flags match the legacy `.xw` / `.w` tiles.
export const glanceIntro = {
  title: 'Our factories at a glance',
  lead: 'Two export factories in Gazipur, Bangladesh: one for lingerie and underwear, one for woven bottoms and denim.',
  ariaLabel: 'Our factories',
};
export const factories = [
  {
    id: 1,
    name: 'Holy Intimates',
    title: 'Holy Intimates',
    text: 'A lingerie maker founded in 2023, with its own fabric moulding section. Ships to Africa, Canada and the UAE.',
    numbers: [
      { value: '5,200', label: 'Sq ft floor' },
      { value: '5', label: 'Moulding machines' },
      { value: '3', label: 'Export regions' },
    ],
    certsLabel: 'Certification',
    certsPending: 'In process',
    certLogos: [],
    specs: [
      ['Established', '2023'],
      ['Company type', 'Export-oriented lingerie manufacturer'],
      ['Products', 'Bra, panty, brief, boxer, trunk, swimwear'],
      ['Categories', "Infant, children's, ladies' and men's underwear"],
      ['Production', '2 lines, 40 people, 5,200 sq ft'],
      ['Machine brands', 'Juki, Brother, Yamato, Sew Power'],
      ['Location', 'South Chandona, Gazipur, 21 km from Dhaka airport'],
      ['Export markets', 'Africa, Canada, UAE'],
    ],
  },
  {
    id: 2,
    name: 'NASA Hitech Style',
    title: 'NASA Hitech Style Ltd.',
    text: 'A privately owned maker of woven bottoms and jackets, running since July 2018 from a LEED Gold building. It has its own training centre and a sister washing plant with an effluent treatment plant.',
    numbers: [
      { value: '350K', label: 'Pieces per month' },
      { value: '1,200+', label: 'Machines' },
      { value: '7', label: 'Certifications' },
    ],
    certsLabel: 'Certifications',
    certsPending: null,
    certLogos: [
      { url: 'images/certs/leed-gold.webp', alt: 'LEED Gold, U.S. Green Building Council', width: 129, height: 127 },
      { url: 'images/certs/bsci.webp', alt: 'Member of BSCI', width: 129, height: 127 },
      { url: 'images/certs/sedex.webp', alt: 'Sedex', width: 280, height: 78, size: 'xw' },
      { url: 'images/certs/rsc.webp', alt: 'RSC', width: 206, height: 94, size: 'w' },
      { url: 'images/certs/iso-9001.webp', alt: 'ISO 9001:2015', width: 129, height: 129 },
      { url: 'images/certs/oeko-tex-100.webp', alt: 'OEKO-TEX Standard 100', width: 290, height: 93, size: 'xw' },
      {
        url: 'images/certs/wrap.webp',
        alt: 'WRAP, Worldwide Responsible Accredited Production',
        width: 129,
        height: 121,
      },
    ],
    specs: [
      ['Established', 'July 2018'],
      ['Company type', 'Export-oriented woven bottoms manufacturer'],
      ['Products', 'Denim, cargo, capri and Bermuda pants, joggers, jeggings, denim jackets'],
      ['Categories', "Men's, women's, girls', boys' and children's"],
      ['In-house processes', 'Wet & dry wash, print, embroidery, seam and heat sealing'],
      ['Machine brands', 'Juki, Veit, Kansai Special, Euromac, Nisho, Focus'],
      ['Location', 'Madhokhola, Sreepur, Gazipur'],
      ['Worker facilities', "Child care, doctor's office, dining hall, lockers"],
    ],
  },
];

export const manufacturingCta = {
  title: 'Ready to place an order?',
  text: 'Send your tech pack or a short brief. Your merchandiser will reply with costing and a delivery plan.',
  button: 'Start your order',
  href: '/quote',
};
