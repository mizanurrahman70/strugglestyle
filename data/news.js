// News stories: Strapi collection "article". From legacy/article.html (bodies), legacy/news.html
// (news cards) and legacy/index.html (home "Latest" cards). Bodies use Strapi's Blocks rich-text
// shape: { type: 'heading' | 'paragraph', children: [{ text, bold? }] }.
import 'server-only';

const h2 = (text) => ({ type: 'heading', level: 2, children: [{ text }] });
const p = (...children) => ({
  type: 'paragraph',
  children: children.map((c) => (typeof c === 'string' ? { text: c } : c)),
});
const b = (text) => ({ text, bold: true });

export const newsIntro = {
  title: 'Latest from Struggle Style',
  lead: 'Fresh updates from our factory floor: new fabrics, sustainability milestones and stories from the team behind your garments.',
  ariaLabel: 'News and insights',
  readMore: 'Read article',
  backLabel: 'Back to News',
  notFound: {
    title: 'Article not found',
    text: 'This story link is unavailable. Return to the news page to choose another article.',
  },
};

export const stories = [
  {
    id: 1,
    slug: 'denim-finishing',
    tag: 'Denim',
    date: '2026-10-12',
    dateLabel: '12 Oct 2026',
    title: 'How low-water washing changes denim finishing',
    teaser: 'How ozone and laser finishing use far less water while keeping the worn-in look buyers ask for.',
    lead: 'Ozone and laser finishing can help create a worn-in look with fewer conventional wet-process steps. The best results still begin with the fabric and finish target.',
    cardImage: { url: 'images/denim-close.jpg', alt: 'Denim pocket stitching' },
    homeImage: { url: 'images/denim-close.jpg', alt: '' },
    figure: {
      image: { url: 'images/denim-close.jpg', alt: 'Close detail of denim pocket stitching' },
      caption: 'Denim finishing choices affect both the surface character and the process behind it.',
    },
    body: [
      h2('Start with the finish you need'),
      p(
        'A worn-in denim look can come from several combinations of abrasion, washing and surface treatment. Before selecting a process, define what matters in the sample: shade, contrast, hand feel, placement and consistency across sizes.',
      ),
      p(
        'Laser equipment uses controlled light to mark or fade selected areas. Ozone treatment can alter indigo tone in a finishing process. They are different tools, and neither is a one-step substitute for every wash recipe.',
      ),
      h2('Check the whole process'),
      p(
        'Water and chemical use depend on the fabric, machine, recipe and the additional rinsing or softening needed to reach the approved result. A lower-water claim should be assessed against the complete finish, not a single operation in isolation.',
      ),
      p(
        'For a development sample, compare the look and feel against the original reference, then confirm durability and repeatability before placing a bulk order. Keep the approved sample and process notes together so the target is clear to the production team.',
      ),
    ],
  },
  {
    id: 2,
    slug: 'cotton-choices',
    tag: 'Materials',
    date: '2026-09-28',
    dateLabel: '28 Sep 2026',
    title: 'Choosing between organic, recycled and blended cotton',
    teaser: 'How each cotton option affects hand feel, cost, certification and lead time for your next collection.',
    lead: 'The fiber choice affects the fabric’s feel, performance, sourcing paperwork and end-of-life options. Start with the garment’s job, then compare the evidence behind each material claim.',
    cardImage: { url: 'images/fabric-rolls.jpg', alt: 'Stacked fabric rolls' },
    homeImage: { url: 'images/fabric-rolls.jpg', alt: '' },
    figure: {
      image: { url: 'images/fabric-rolls.jpg', alt: 'Fabric rolls stacked together in a textile workspace' },
      caption: 'Fabric selection is a balance of product requirements and verifiable sourcing information.',
    },
    body: [
      h2('What each option tells you'),
      p(
        b('Organic cotton'),
        ' refers to how the cotton is grown under a defined standard. Ask which certification or chain-of-custody documents support the claim, and confirm that the documents cover the material being ordered.',
      ),
      p(
        b('Recycled cotton'),
        ' can come from different feedstocks, including textile waste. Ask what the recycled input is, how its share is documented and whether the resulting yarn meets the strength and appearance requirements of the product.',
      ),
      p(
        b('Blended cotton'),
        ' combines cotton with another fiber to meet a particular hand feel, stretch, durability or cost target. The mix can affect care, recycling routes and the evidence needed to substantiate material claims.',
      ),
      h2('Choose against the product brief'),
      p(
        'Request a swatch or development sample, compare it against the garment’s performance needs and review the supporting paperwork before approving a material. Check shade, shrinkage, surface appearance and care instructions on the finished construction, not just on a fiber description.',
      ),
      p(
        'For a clear comparison, share one specification with each mill or supplier: fiber composition, weight, finish, color and required documents. That makes differences easier to assess without relying on broad labels alone.',
      ),
    ],
  },
  {
    id: 3,
    slug: 'buyer-guide',
    tag: 'Buyer Guide',
    date: '2026-09-09',
    dateLabel: '09 Sep 2026',
    title: 'MOQs, lead times and Incoterms explained for new importers',
    teaser: 'A plain-language guide to minimum orders, production timelines and who pays for shipping at each stage.',
    lead: 'Three terms shape an apparel order: the quantity a supplier can make, the time required to make it, and how shipping responsibilities are divided.',
    cardImage: { url: 'images/port.jpg', alt: 'Cargo port with freight containers ready for shipment' },
    homeImage: { url: 'images/port.jpg', alt: '' },
    figure: {
      image: { url: 'images/port.jpg', alt: 'Cargo port with freight containers ready for shipment' },
      caption: 'Production planning and shipping terms should be agreed before an order is confirmed.',
    },
    body: [
      h2('Minimum order quantity'),
      p(
        'An MOQ is the smallest order a supplier or mill is prepared to accept. It can vary by garment style, fabric, color, trim and production setup. Ask whether the quantity applies per style, color or size range, and confirm any material minimums separately.',
      ),
      h2('Lead time'),
      p(
        'A useful timeline separates development and approvals from bulk production and shipment. Fabric availability, lab dips, sample sign-off, trim sourcing and inspection can all affect the calendar. Ask what event starts the quoted lead time and which approvals must be complete first.',
      ),
      h2('Incoterms'),
      p(
        'Incoterms set out which party arranges transport, handles specified costs and carries risk at defined points in the shipment. The named place or port matters. Put the exact rule and location in the purchase contract, and confirm the current edition with your freight or trade adviser.',
      ),
      p(
        'Before confirming an order, align the quantity basis, approval dates, production timeline, delivery location and shipping term in writing. This gives both sides a shared plan to work from.',
      ),
    ],
  },
  {
    id: 4,
    slug: 'quality-checks',
    tag: 'Quality',
    date: '2026-08-21',
    dateLabel: '21 Aug 2026',
    title: 'Inside our inline quality checks, from cutting to packing',
    teaser: 'The checkpoints our QC team runs on every line to catch defects before garments leave the factory.',
    lead: 'Checking quality during production gives a team a chance to catch a problem near the operation where it began, rather than finding it only at final inspection.',
    // Legacy: the News card uses sew-woman.jpg, the Home card sew-line.jpg.
    cardImage: { url: 'images/sew-woman.jpg', alt: 'Operator checking stitching on a sewing line' },
    homeImage: { url: 'images/sew-line.jpg', alt: '' },
    figure: {
      image: { url: 'images/sew-woman.jpg', alt: 'Garment operator checking stitching at a sewing line' },
      caption: 'Regular checks help teams compare work on the line with the approved specification.',
    },
    body: [
      h2('Check at the points that matter'),
      p(
        'Inline checks happen while garments are being made. The exact checkpoints depend on the style and its specification, but teams commonly review cut panels, construction, measurements, stitching and workmanship as work moves through the line.',
      ),
      p(
        'Comparing early pieces with the approved sample can reveal a mismatch before it is repeated across a larger batch. A clear measurement method and agreed tolerances help make those checks consistent.',
      ),
      h2('Record the finding and follow through'),
      p(
        'When a defect appears, record what was found, where it occurred and what correction was agreed. Recheck the next pieces after the correction, and share recurring issues with the people responsible for the relevant operation.',
      ),
      p(
        'Finishing and packing checks still matter. Confirm the final appearance, labels, folding and packing details against the buyer’s specification so the inspection covers the complete garment, not only the sewing stage.',
      ),
    ],
  },
];
