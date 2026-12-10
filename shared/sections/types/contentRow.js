import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

// One alternating text-and-picture row of the Sustainability page.
export default defineSection({
  type: 'contentRow',
  label: 'Text and picture row',
  version: 1,
  pages: ['sustainability'],
  display: {
    fullHeight: f.boolean({ label: 'Fill the screen', help: 'Used for the first row on desktop.' }),
  },
  fields: {
    anchor: f.text({ label: 'Link anchor', help: 'Lets the title band jump here, for example "waste". Letters and digits only.', max: 40, pattern: /^[a-z0-9-]*$/, patternMessage: 'Lowercase letters, digits and dashes only' }),
    soft: f.boolean({ label: 'Tinted background' }),
    flip: f.boolean({ label: 'Picture on the left' }),
    title: f.text({ label: 'Heading', required: true, max: 120 }),
    intro: f.textarea({ label: 'Opening text', required: true, max: 800 }),
    more: f.lines({ label: 'More paragraphs', help: 'Revealed by "Read more".', max: 6, maxLength: 1200 }),
    checks: f.repeater({
      label: 'Checklist',
      max: 8,
      itemLabel: 'lead',
      defaultItem: () => ({ lead: 'Bold words', rest: ' and the rest of the line' }),
      item: {
        lead: f.text({ label: 'Bold words', required: true, max: 80 }),
        rest: f.text({ label: 'Rest of the line', max: 120 }),
      },
    }),
    image: f.image({ label: 'Picture', required: true }),
  },
  defaults: () => ({ anchor: '', soft: false, flip: false, title: 'New topic', intro: 'Text.', more: [], checks: [], image: { ...PLACEHOLDER_IMAGE } }),
});
