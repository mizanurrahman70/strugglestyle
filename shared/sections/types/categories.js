import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// The product category carousel, shared by Home and Products. The categories come from the `categories`
// collection; the content belongs to the Products page and Home links to it (design D13).
export default defineSection({
  type: 'categories',
  label: 'Product categories',
  version: 1,
  pages: ['home', 'products'],
  linkable: true,
  display: { variant: f.select({ label: 'Layout', options: [{ value: 'home', label: 'Home page' }, { value: 'products', label: 'Products page' }] }) },
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: {
        title: heading(),
        lead: intro(),
        clipTag: f.text({ label: 'Clip tag', help: 'The small label on categories that have a 3D clip.', required: true, max: 40 }),
      },
    }),
  },
  defaults: () => ({ intro: { title: 'Our products', lead: 'A range of garments made to your specification.', clipTag: '3D avatar clip' } }),
});
