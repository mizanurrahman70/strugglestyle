import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// The fabric swatch picker. The swatches come from the `fabrics` collection; this section holds only its text.
export default defineSection({
  type: 'swatchStudio',
  label: 'Swatch studio',
  version: 1,
  pages: ['home'],
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: {
        title: heading(),
        lead: intro(),
        note: f.textarea({ label: 'Note', help: 'Small print under the picker.', max: 300 }),
      },
    }),
  },
  defaults: () => ({ intro: { title: 'Feel the fabric', lead: 'Browse our fabric library.', note: '' } }),
});
