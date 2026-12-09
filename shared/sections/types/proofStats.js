import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

const newStat = () => ({ icon: 'sprout', value: '100', label: 'New figure' });

// The band of headline figures under the hero.
export default defineSection({
  type: 'proofStats',
  label: 'Proof stats',
  version: 1,
  pages: ['home'],
  fields: {
    stats: f.repeater({
      label: 'Figures',
      required: true,
      min: 1,
      max: 6,
      itemLabel: 'label',
      defaultItem: newStat,
      item: {
        icon: f.select({
          label: 'Icon',
          required: true,
          options: [
            { value: 'sprout', label: 'Sprout' },
            { value: 'globe', label: 'Globe' },
            { value: 'heart', label: 'Heart' },
          ],
        }),
        value: f.text({ label: 'Figure', help: 'For example "100,000" or "3+ markets".', required: true, max: 40 }),
        label: f.text({ label: 'Caption', required: true, max: 80 }),
      },
    }),
  },
  defaults: () => ({ stats: [newStat()] }),
});
