import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// The 360° lookbook ring under the category carousel. Its looks are product data kept in the site, so only the
// heading read by screen readers is editable here.
export default defineSection({
  type: 'lookbook',
  label: 'Lookbook',
  version: 1,
  pages: ['products'],
  fields: {
    heading: f.text({ label: 'Hidden heading', help: 'Not shown on screen. Read by screen readers.', required: true, max: 80 }),
  },
  defaults: () => ({ heading: 'Lookbook' }),
});
