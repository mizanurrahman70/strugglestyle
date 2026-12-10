import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// The About page's title band. The title is stored in parts so one word can be emphasised.
export default defineSection({
  type: 'pageTitle',
  label: 'Page title',
  version: 1,
  pages: ['about'],
  fields: {
    title: f.repeater({
      label: 'Title',
      help: 'The heading in pieces. Tick "Emphasised" on the word that should stand out.',
      required: true,
      min: 1,
      max: 6,
      itemLabel: 'text',
      defaultItem: () => ({ text: 'Title', em: false }),
      item: {
        text: f.text({ label: 'Text', required: true, max: 80 }),
        em: f.boolean({ label: 'Emphasised' }),
      },
    }),
  },
  defaults: () => ({ title: [{ text: 'About us', em: false }] }),
});
