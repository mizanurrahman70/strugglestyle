import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// The site footer: only the wording can change. Links, logo, contact details and layout stay as designed.
const INFO = ['Terms & Conditions', 'Privacy Policy', 'Cookies', 'Contact'];

export default defineSection({
  type: 'siteFooter',
  label: 'Footer',
  version: 1,
  pages: ['settings'],
  fields: {
    tagline: f.textarea({ label: 'Tagline', help: 'The sentence under the logo.', required: true, max: 300 }),
    infoLinks: f.repeater({
      label: 'Information link names',
      help: 'The names in the Information column, in order. Only the names change.',
      required: true,
      min: INFO.length,
      max: INFO.length,
      itemLabel: 'label',
      defaultItem: () => ({ label: 'Link' }),
      item: { label: f.text({ label: 'Name', required: true, max: 40 }) },
    }),
    copyright: f.text({ label: 'Copyright line', required: true, max: 200 }),
  },
  defaults: () => ({
    tagline: 'Quality textiles and apparel, manufactured with efficiency and sustainability for brands worldwide.',
    infoLinks: INFO.map((label) => ({ label })),
    copyright: '© 2026 Struggle Style Inc. All rights reserved.',
  }),
});
