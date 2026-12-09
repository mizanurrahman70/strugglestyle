import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// The certification logos. The logos come from the `certifications` collection.
export default defineSection({
  type: 'certifications',
  label: 'Certifications',
  version: 1,
  pages: ['home'],
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: {
        title: heading(),
        lead: intro({ max: 800 }),
        ariaLabel: f.text({ label: 'Screen reader label', required: true, max: 80 }),
      },
    }),
  },
  defaults: () => ({ intro: { title: 'Compliance you can verify', lead: 'We hold the certifications our buyers ask for.', ariaLabel: 'Certifications' } }),
});
