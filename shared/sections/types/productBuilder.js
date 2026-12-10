import { slugify, SLUG_PATTERN } from '../src/collection.js';
import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PRODUCT_PAGES } from '../src/pages.js';
import { exampleTab, exampleTabs } from '../src/productExample.js';
import { HEX, HEX_MESSAGE } from '../collections/_common.js';

// The look builder on a product page. The collection tabs sit above it; each tab is a complete builder of its own
// (garments, fabrics and colours, washes, size types, price rates, the avatar pictures), so choosing a tab swaps the
// whole builder below. The product's name, card photo and summary are not here: they come from its entry in the
// "Product categories" collection, which the Home and Products carousels show too, so they are edited in one place.
//
// Garments, fabrics and colours are named by a key. Keys the site has render files for (src/renders.js) show their
// pictures straight away; for any other key the avatar pictures are uploaded in the tab ("Avatar pictures").

const KEY = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const KEY_MESSAGE = 'Lowercase letters, digits and hyphens, like mid-wash';
const CODE = /^[A-Z0-9]+$/;
const key = (label, help) => f.text({ label, help, required: true, max: 30, pattern: KEY, patternMessage: KEY_MESSAGE });
const optionalKey = (label, help) => f.text({ label, help, max: 30, pattern: KEY, patternMessage: KEY_MESSAGE });
const text = (label, max = 40) => f.text({ label, required: true, max });
const pct = (label, help) => f.number({ label, help, required: true, min: 0, max: 100 });
const usd = (label, help) => f.number({ label, help, required: true, min: 0, max: 10_000 });
const code = (label, help) => f.text({ label, help, required: true, max: 4, pattern: CODE, patternMessage: 'Capital letters and digits only' });

export const PRODUCT_SLUGS = Object.freeze(['lingerie', 'denim', 'sweater', 'woven', 'knit']);

export const PRODUCT_BUILDER_TEXT = Object.freeze({
  crumbsHome: 'Home',
  crumbsProducts: 'Products',
  garments: 'Garments',
  fabric: 'Fabric',
  colours: 'Colours',
  railColour: 'Colour',
  railFabric: 'Fabric',
  railWash: 'Wash',
  railSize: 'Size type',
  moq: 'MOQ',
  orderTitle: 'Your order',
  quantity: 'Quantity',
  moqField: 'MOQ',
  gsm: 'GSM',
  cm: 'CM charge',
  shipping: 'Shipping',
  estimate: 'Estimated price',
  total: 'Order total',
  breakdown: 'Price breakdown',
  orderNow: 'Order now',
  disclaimer: 'Indicative FOB estimate · sample rates, final price confirmed with your order',
});

const garments = f.repeater({
  label: 'Garments',
  help: 'The garment tiles of this collection.',
  required: true,
  min: 1,
  max: 12,
  itemLabel: 'label',
  defaultItem: () => ({ id: 'new-garment', type: 'top', label: 'New garment', code: 'NG', moq: 300, leadMin: 40, leadMax: 55, use: 1.5, cm: 3, focusY: 35, focusZoom: 2, build: [] }),
  item: {
    id: key('Key', 'Names the garment in its avatar pictures, for example jacket. Changing it needs new pictures.'),
    type: f.select({
      label: 'Worn as',
      required: true,
      options: [
        { value: 'top', label: 'Top' },
        { value: 'bottom', label: 'Bottom' },
        { value: 'full', label: 'Full outfit (replaces top and bottom)' },
      ],
    }),
    label: text('Name', 30),
    code: code('Style code part', 'Two letters in the style code, for example JK.'),
    moq: f.number({ label: 'MOQ (pcs)', required: true, int: true, min: 1, max: 1_000_000 }),
    leadMin: f.number({ label: 'Production days, from', required: true, int: true, min: 1, max: 365 }),
    leadMax: f.number({ label: 'Production days, to', required: true, int: true, min: 1, max: 365 }),
    use: f.number({ label: 'Fabric use (m² per piece)', required: true, min: 0.01, max: 20 }),
    cm: usd('Cut & make (USD per piece)'),
    tile: f.image({ label: 'Tile picture', help: 'Optional. Without it, the tile shows this garment cropped from its avatar picture.' }),
    focusY: f.number({ label: 'Tile crop: height (%)', help: 'Where the garment sits in the avatar picture, from the top.', required: true, min: 0, max: 100 }),
    focusZoom: f.number({ label: 'Tile crop: zoom', required: true, min: 1, max: 5 }),
    build: f.lines({ label: 'Build notes', max: 6, maxLength: 120 }),
  },
});

const fabrics = f.repeater({
  label: 'Fabrics',
  required: true,
  min: 1,
  max: 8,
  itemLabel: 'label',
  defaultItem: () => ({
    id: 'new-fabric', label: 'New fabric', short: 'Fabric', code: 'NF', comp: '100% cotton', g: 150, perKg: 7, weave: 'Plain weave', care: 'Machine wash 30°C',
    colours: [{ id: 'black', label: 'Black', hex: '#232427' }],
  }),
  item: {
    id: key('Key', 'Names the fabric in its avatar pictures and swatches, for example ss-d01.'),
    label: text('Name'),
    short: text('Short name', 20),
    code: code('Style code part'),
    comp: text('Composition', 60),
    g: f.number({ label: 'Weight (GSM)', required: true, int: true, min: 20, max: 1000 }),
    perKg: usd('Price (USD per kg)'),
    weave: text('Weave', 60),
    care: text('Care', 60),
    colours: f.repeater({
      label: 'Colours',
      required: true,
      min: 1,
      max: 12,
      itemLabel: 'label',
      defaultItem: () => ({ id: 'new-colour', label: 'New colour', hex: '#232427' }),
      item: {
        id: key('Key', 'Names the colour in its avatar pictures, for example indigo.'),
        label: text('Name', 30),
        hex: f.text({ label: 'Colour', help: 'Like #2C3E63. Used for the glow behind the avatar, and as the swatch while it has no picture.', required: true, max: 7, pattern: HEX, patternMessage: HEX_MESSAGE }),
        swatch: f.image({ label: 'Swatch picture', help: 'Optional. The fabric in this colour.' }),
      },
    }),
  },
});

const pictures = f.repeater({
  label: 'Avatar pictures',
  help: 'The avatar for an outfit, fabric and colour. Leave "first" or "second" garment empty for a single garment. When the page shows "picture missing", add the combination it names here.',
  max: 400,
  itemLabel: 'label',
  defaultItem: () => ({ label: 'New picture', first: 'shirt', second: 'pants', fabric: 'ss-w06', colour: 'white', colour2: '', image: { url: '/products/woven/looks/shirt-pants-ss-w06-white.webp', alt: '' } }),
  item: {
    label: text('Name', 80),
    first: optionalKey('Top or full outfit (key)', 'Empty when only a bottom is worn.'),
    second: optionalKey('Bottom (key)', 'Empty for a top or a full outfit alone.'),
    fabric: key('Fabric (key)'),
    colour: key('Colour (key)', 'The colour of the first garment worn.'),
    colour2: optionalKey('Second garment\'s colour (key)', 'Empty when both garments are the same colour.'),
    image: f.image({ label: 'Picture', required: true }),
  },
});


export default defineSection({
  type: 'productBuilder',
  label: 'Look builder',
  version: 2,
  pages: [PRODUCT_PAGES],
  fields: {
    product: f.text({
      label: 'Product',
      help: 'The category this page shows, by its address name (denim, woven, ...). Its name, card photo and summary are edited under "Product categories", shared with the Home and Products carousels.',
      required: true,
      max: 80,
      pattern: SLUG_PATTERN,
      patternMessage: 'Use the category\'s address name: lowercase letters, digits and single hyphens',
    }),
    collections: f.repeater({
      label: 'Collections',
      help: 'The tabs above the builder. Each one is a builder of its own; choosing a tab on the page opens it here. "Copy" starts a new collection from an existing one.',
      required: true,
      min: 1,
      max: 12,
      itemLabel: 'label',
      defaultItem: () => exampleTab('New collection', '/products/woven/looks/shirt-pants-ss-w06-white.webp', 'shirt', 'pants'),
      item: {
        label: text('Tab name'),
        thumb: f.image({ label: 'Tab portrait', required: true }),
        initial: f.group({
          label: 'First look',
          help: 'What the avatar wears when this tab opens (keys of the garments below). A full outfit replaces the top and bottom.',
          required: true,
          fields: {
            full: optionalKey('Full outfit (key)'),
            top: optionalKey('Top (key)'),
            bottom: optionalKey('Bottom (key)'),
            fabric: key('Fabric (key)'),
            colour: key('Colour (key)'),
          },
        }),
        garments,
        fabrics,
        washes: f.repeater({
          label: 'Washes',
          required: true,
          min: 1,
          max: 12,
          itemLabel: 'label',
          defaultItem: () => ({ label: 'New wash', note: 'Describe the finish', cost: 0, selected: false }),
          item: {
            label: text('Name'),
            note: text('Note', 60),
            cost: usd('Cost (USD per garment)', '0 shows "Free".'),
            selected: f.boolean({ label: 'Selected first', help: 'Without one, the first wash.' }),
          },
        }),
        sizeTypes: f.repeater({
          label: 'Size types',
          required: true,
          min: 1,
          max: 12,
          itemLabel: 'label',
          defaultItem: () => ({ label: 'New size type', run: 'S – XL', extra: 0, selected: false }),
          item: {
            label: text('Name'),
            run: text('Size run'),
            extra: pct('Extra fabric (%)', '0 shows "Base".'),
            selected: f.boolean({ label: 'Selected first', help: 'Without one, the first size type.' }),
          },
        }),
        pricing: f.group({
          label: 'Price rates',
          required: true,
          fields: {
            wastage: pct('Fabric wastage (%)'),
            trims: usd('Trims (USD per garment)'),
            packing: usd('Packing (USD per piece)'),
            packKg: f.number({ label: 'Packed weight added (kg per piece)', required: true, min: 0, max: 10 }),
            margin: pct('Overhead & margin (%)'),
            smallRunStep: pct('Small-run surcharge (%)', 'Added for each MOQ multiple short when the quantity is below MOQ.'),
            smallRunCap: pct('Small-run surcharge cap (%)'),
            gsmMin: f.number({ label: 'Lowest GSM a buyer can enter', required: true, int: true, min: 1, max: 2000 }),
            gsmMax: f.number({ label: 'Highest GSM a buyer can enter', required: true, int: true, min: 1, max: 2000 }),
            volume: f.repeater({
              label: 'Volume discounts',
              max: 8,
              itemLabel: 'label',
              defaultItem: () => ({ label: 'New tier', from: 10_000, discount: 15 }),
              item: {
                label: f.text({ label: 'Name', help: 'Only shown here, in the editor.', required: true, max: 40 }),
                from: f.number({ label: 'From quantity (pcs)', required: true, int: true, min: 1, max: 10_000_000 }),
                discount: pct('Discount (%)'),
              },
            }),
            shipping: f.repeater({
              label: 'Shipping methods',
              required: true,
              min: 1,
              max: 8,
              itemLabel: 'label',
              defaultItem: () => ({ label: 'New method', perKg: 0, min: 0, days: '10–15 days in transit', selected: false }),
              item: {
                label: text('Name'),
                perKg: usd('Freight (USD per kg)', '0 means it is included.'),
                min: usd('Minimum charge (USD per order)'),
                days: text('Transit time'),
                selected: f.boolean({ label: 'Selected first', help: 'Without one, the first method.' }),
              },
            }),
          },
        }),
        pictures,
      },
    }),
    text: f.group({
      label: 'Wording',
      required: true,
      fields: {
        crumbsHome: text('Breadcrumb: home'),
        crumbsProducts: text('Breadcrumb: products'),
        garments: text('Garments heading'),
        fabric: text('Fabric heading'),
        colours: text('Colours heading'),
        railColour: text('Side button: colour', 20),
        railFabric: text('Side button: fabric', 20),
        railWash: text('Side button: wash', 20),
        railSize: text('Side button: size type', 20),
        moq: text('MOQ chip', 20),
        orderTitle: text('Calculator heading'),
        quantity: text('Field: quantity', 30),
        moqField: text('Field: MOQ', 30),
        gsm: text('Field: GSM', 30),
        cm: text('Field: CM charge', 30),
        shipping: text('Field: shipping', 30),
        estimate: text('Price label'),
        total: text('Total label'),
        breakdown: text('Breakdown toggle'),
        orderNow: text('Order button', 30),
        disclaimer: f.text({ label: 'Note under the button', required: true, max: 160 }),
      },
    }),
  },
  defaults: () => ({ product: 'denim', collections: exampleTabs(), text: { ...PRODUCT_BUILDER_TEXT } }),
  // Version 1 had one shared catalogue, per-page `name` and `category`, style tabs that only changed the outfit,
  // and detail photos. Each tab becomes a full builder (the example's), opening on the outfit it had.
  migrations: {
    2: (props) => {
      const { upClose: _u, detailsSuffix: _d, ...wording } = props.text ?? {};
      const styles = props.styles?.length ? props.styles : [{ label: 'Jacket & jeans', thumb: { url: '/products/denim/half.webp', alt: '' }, top: 'blazer', bottom: 'pants' }];
      const product = slugify(props.name ?? '');
      return {
        product: PRODUCT_SLUGS.includes(product) ? product : 'denim',
        collections: styles.map((s) => {
          const tab = exampleTab(s.label, s.thumb?.url ?? '/products/denim/half.webp', s.top === 'none' ? '' : s.top, s.bottom === 'none' ? '' : s.bottom);
          return { ...tab, thumb: s.thumb ?? tab.thumb };
        }),
        text: { ...PRODUCT_BUILDER_TEXT, ...wording },
      };
    },
  },
  check: (props) => props.collections.flatMap((tab, i) => tabErrors(tab, `collections[${i}]`)),
});

/** The rules inside one collection tab: unique keys, a first look and pictures that name what the tab offers. */
export function tabErrors(tab, at) {
  const errors = [];
  const add = (path, message) => errors.push({ path: `${at}.${path}`, message });
  const unique = (list, path, what) => {
    const seen = new Set();
    list.forEach((item, i) => {
      if (seen.has(item.id)) add(`${path}[${i}].id`, `Another ${what} has this key`);
      seen.add(item.id);
    });
  };
  unique(tab.garments, 'garments', 'garment');
  unique(tab.fabrics, 'fabrics', 'fabric');
  tab.fabrics.forEach((fabric, i) => unique(fabric.colours, `fabrics[${i}].colours`, 'colour'));
  tab.garments.forEach((g, i) => {
    if (g.leadMax < g.leadMin) add(`garments[${i}].leadMax`, 'Must be the same as "from" or more');
  });

  const typeOf = (id) => tab.garments.find((g) => g.id === id)?.type;
  const fabricOf = (id) => tab.fabrics.find((x) => x.id === id);
  const hasColour = (fabric, id) => fabric.colours.some((c) => c.id === id);
  const wear = (path, id, types, what) => {
    if (id && !types.includes(typeOf(id))) add(path, typeOf(id) ? `This garment is not worn as ${what}` : 'No garment has this key');
  };

  const { full, top, bottom, fabric, colour } = tab.initial;
  wear('initial.full', full, ['full'], 'a full outfit');
  wear('initial.top', top, ['top'], 'a top');
  wear('initial.bottom', bottom, ['bottom'], 'a bottom');
  if (!full && !top && !bottom) add('initial.top', 'Name at least one garment');
  const first = fabricOf(fabric);
  if (!first) add('initial.fabric', 'No fabric has this key');
  else if (!hasColour(first, colour)) add('initial.colour', 'This fabric has no colour with this key');

  const { pricing } = tab;
  if (pricing.gsmMax <= pricing.gsmMin) add('pricing.gsmMax', 'Must be more than the lowest GSM');
  const tiers = new Set();
  pricing.volume.forEach((t, i) => {
    if (tiers.has(t.from)) add(`pricing.volume[${i}].from`, 'Another tier starts at this quantity');
    tiers.add(t.from);
  });
  for (const [list, path] of [[tab.washes, 'washes'], [tab.sizeTypes, 'sizeTypes'], [pricing.shipping, 'pricing.shipping']]) {
    if (list.filter((x) => x.selected).length > 1) add(`${path}[${list.findLastIndex((x) => x.selected)}].selected`, 'Only one can be selected first');
  }

  const combos = new Set();
  tab.pictures.forEach((p, i) => {
    const path = `pictures[${i}]`;
    wear(`${path}.first`, p.first, ['top', 'full'], 'a top or a full outfit');
    wear(`${path}.second`, p.second, ['bottom'], 'a bottom');
    if (!p.first && !p.second) add(`${path}.first`, 'Name at least one garment');
    if (typeOf(p.first) === 'full' && p.second) add(`${path}.second`, 'A full outfit is worn alone');
    const pf = fabricOf(p.fabric);
    if (!pf) add(`${path}.fabric`, 'No fabric has this key');
    else {
      if (!hasColour(pf, p.colour)) add(`${path}.colour`, 'This fabric has no colour with this key');
      if (p.colour2 && !hasColour(pf, p.colour2)) add(`${path}.colour2`, 'This fabric has no colour with this key');
      if (p.colour2 && !(p.first && p.second)) add(`${path}.colour2`, 'Only for two garments');
    }
    const combo = [p.first, p.second, p.fabric, p.colour, p.colour2 || p.colour].join('|');
    if (combos.has(combo)) add(`${path}.first`, 'Another picture shows this combination');
    combos.add(combo);
  });
  return errors;
}
