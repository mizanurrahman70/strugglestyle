// Sustainability page content: Strapi single type "sustainability-page". From legacy/sustainability.html.
// `icon` names the legacy inline SVG of each focus link (rendered by components/sustainability).
// `checks`: [bold lead, rest of line]. The legacy markup bolds the opening words of every check.
import 'server-only';

export const sustainabilityIntro = {
  title: 'Sustainability',
  lead: 'From the way we dye our fabrics to the way we make and pack every garment, sustainability and social responsibility always come first.',
  focus: [
    { href: '#impact', icon: 'leaf', title: 'Environmental impact', text: 'Natural, low-water fibres' },
    { href: '#emission', icon: 'cloud', title: 'Lowering emissions', text: 'Action across the value chain' },
    { href: '#waste', icon: 'recycle', title: 'Minimizing waste', text: 'Biodegradable materials' },
    { href: '#efficiency', icon: 'gauge', title: 'Resource efficiency', text: 'Planned, lean production' },
  ],
};

export const sustainabilitySections = [
  {
    key: 'commit',
    anchor: null,
    soft: false,
    flip: false,
    title: 'We are committed to the environment',
    intro:
      'We use eco-friendly practices across our manufacturing processes, from the energy that powers our floors to the materials we pack your products in.',
    more: [
      'Looking after the environment is part of how we plan every order, not an extra step at the end. Our teams review how much energy our machines and lighting use, and we keep upgrading to more efficient equipment as we grow.',
      'We are adding solar power to cover part of our daily electricity needs, and we choose recycled and recyclable cartons, polybags and hangtags wherever a buyer’s requirements allow. If your brand has its own packaging or energy targets, we will work with you to meet them.',
    ],
    checks: [
      ['Energy-efficient', ' facilities'],
      ['Renewable energy', ' from solar panels'],
      ['Sustainable', ' packaging materials'],
    ],
    image: { url: 'images/sustainability/committe.png', alt: 'Cotton growing in the field' },
  },
  {
    key: 'impact',
    anchor: 'impact',
    soft: true,
    flip: true,
    title: 'Environmental impact reduction',
    intro:
      'Fashion is one of the most polluting industries in the world. The first step towards a solution is awareness and the willingness to change, so we look closely at the materials and processes we use.',
    more: [
      'For us that starts with fibre choice. Organic and natural fibres avoid synthetic pesticides and fertilisers, and fibres such as linen and hemp need far less water to grow than conventional cotton. Recycled fibres give materials that already exist a second life.',
      'We also look at how garments are cared for after they leave our floor. Washing at 30°C saves energy and helps reduce the microfibres that shed into waterways, so we recommend it on care labels wherever the fabric allows.',
    ],
    checks: [
      ['Organic and natural fibres', ' that need no chemicals to grow'],
      ['Low-water fibres', ' such as linen, hemp and recycled fibres'],
      ['Washing at 30°C', ' to control microfibre pollution'],
    ],
    image: { url: 'images/sustainability/environmental.png', alt: 'Solar panels supplying renewable energy' },
  },
  {
    key: 'emission',
    anchor: 'emission',
    soft: false,
    flip: false,
    title: 'Lowering emissions',
    intro:
      'Climate change makes cutting carbon urgent, and fashion is a sizeable contributor. We looked at the whole value chain, from farms and factories to brands and retailers, and found three areas to act on.',
    more: [
      'Most of a garment’s footprint is created before it reaches the sewing line, in growing fibre, spinning yarn and finishing fabric. We work with mills that share our goals and help buyers choose lower-impact materials early, when the choice makes the biggest difference.',
      'On our own floors we keep machines well maintained, plan production to avoid idle running time and move towards cleaner energy. With brand partners we share what we learn, so together we can cut emissions across the whole order, not just our part of it.',
    ],
    checks: [
      ['Upstream operations:', ' fibre, yarn and fabric production'],
      ['Our own operations:', ' efficient machinery and cleaner energy'],
      ['Brand partnerships:', ' helping brands cut their own emissions'],
    ],
    image: { url: 'images/sustainability/emissions.png', alt: 'Operators on an efficient production floor' },
  },
  {
    key: 'waste',
    anchor: 'waste',
    soft: true,
    flip: true,
    title: 'Minimizing waste',
    intro:
      'Making and using textiles can leave waste and pollution behind. A circular approach and biodegradable materials help keep fabric out of landfill.',
    more: [
      'A circular approach means thinking about the end of a garment’s life when it is designed. Natural, biodegradable materials such as bamboo, hemp and organic cotton break down far more easily than conventional synthetics once a garment is worn out.',
      'We follow new bio-based fibres made from by-products like citrus rinds and soybeans, and can source them for buyers who want to try them. Producing to confirmed quantities and accurate size ratios also means less unsold stock and fewer garments thrown away.',
    ],
    checks: [
      ['Biodegradable materials', ' such as bamboo, hemp and organic cotton'],
      ['New bio-based fibres', ' from citrus rinds and soybeans'],
      ['Made-to-fit production', ' to avoid overproduction'],
    ],
    image: { url: 'images/sustainability/minimizing.png', alt: 'Rolls of fabric ready for cutting' },
  },
  {
    key: 'efficiency',
    anchor: 'efficiency',
    soft: false,
    flip: false,
    title: 'Efficiency using resources',
    intro:
      'Efficient manufacturing means producing the most with the least input: fewer materials, less energy and less time for every order.',
    more: [
      'Every order starts with a clear plan for each stage, from cutting to packing, so materials and machine time are used where they are needed. Good planning also helps us meet delivery dates without rushing or reworking.',
      'Automation takes care of repetitive tasks, and lean methods such as careful marker planning help us get more pieces from every metre of fabric. We also follow renewable inputs made from sugar, algae and biomass as alternatives to oil-based materials.',
    ],
    checks: [
      ['Production planning', ' for every step and deadline'],
      ['Automation', ' to streamline repetitive tasks'],
      ['Lean manufacturing', ' to cut fabric offcuts'],
      ['Renewable inputs', ' from sugar, algae and biomass'],
    ],
    image: { url: 'images/sustainability/resources.png', alt: 'Operators working on a sewing line' },
  },
];

export const sustainabilityCta = {
  title: 'Make a responsible order with us',
  text: 'Tell us about your promotional or retail order and we will suggest low-impact fibre options.',
  button: 'Contact us',
  href: '/quote',
};
