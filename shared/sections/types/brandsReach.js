import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// The brand logo marquee with its market filter. Logos and markets come from the `brands` and `markets` collections.
export default defineSection({
  type: 'brandsReach',
  label: 'Brands and markets',
  version: 1,
  pages: ['home'],
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: {
        title: heading(),
        lead: intro(),
        empty: f.text({ label: 'Empty market message', help: 'Shown when a market has no logos.', required: true, max: 120 }),
        ariaLabel: f.text({ label: 'Screen reader label', required: true, max: 80 }),
      },
    }),
  },
  defaults: () => ({
    intro: {
      title: 'Trusted by brands worldwide',
      lead: 'We produce for brands and retailers around the world.',
      empty: 'No logos listed for this market yet.',
      ariaLabel: 'Brands and licenses',
    },
  }),
});
