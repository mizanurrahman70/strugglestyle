import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';
import { HEX, HEX_MESSAGE } from './_common.js';

const hex = (label, required) => f.text({ label, required, max: 7, pattern: HEX, patternMessage: HEX_MESSAGE });
const meter = (label) => f.number({ label, help: 'From 0 to 5.', required: true, int: true, min: 0, max: 5 });

// The swatch studio fabric library.
export default defineCollection({
  name: 'fabrics',
  label: 'Fabrics',
  itemLabel: 'name',
  fields: {
    code: f.text({ label: 'Code', help: 'For example SS-D01.', required: true, max: 20 }),
    name: f.text({ label: 'Name', required: true, max: 80 }),
    category: f.text({ label: 'Category', required: true, max: 40 }),
    composition: f.text({ label: 'Composition', required: true, max: 120 }),
    gsm: f.text({ label: 'Weight', required: true, max: 60 }),
    build: f.text({ label: 'Build', required: true, max: 80 }),
    stretch: meter('Stretch'),
    weight: meter('Weight feel'),
    hand: meter('Hand feel'),
    uses: f.lines({ label: 'Used for', required: true, max: 8, maxLength: 40 }),
    colours: f.repeater({
      label: 'Colours',
      required: true,
      max: 12,
      itemLabel: 'name',
      defaultItem: () => ({ name: 'New colour', colour: '#CCCCCC', backing: '' }),
      item: {
        name: f.text({ label: 'Name', required: true, max: 40 }),
        colour: hex('Colour', true),
        backing: hex('Backing colour (lace only)', false),
      },
    }),
  },
  defaults: () => ({ code: 'SS-NEW', category: 'Fabric', composition: 'Composition', gsm: 'Weight', build: 'Build', stretch: 0, weight: 0, hand: 0, uses: ['Use'], colours: [{ name: 'Natural', colour: '#EDE5D3', backing: '' }] }),
});
