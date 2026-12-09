import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// "From purchase order to shipped cartons". The content belongs to the Manufacturing page; Home links to it
// (design D13). The eight steps come from the `processSteps` collection, so this section holds the text around them.
export default defineSection({
  type: 'processFlow',
  label: 'Order process',
  version: 1,
  pages: ['home', 'manufacturing'],
  linkable: true,
  // Home shows a shorter version of the flow than the Manufacturing page. The page's default applies when unset.
  display: { mode: f.select({ label: 'Layout', options: [{ value: 'home', label: 'Home page' }, { value: 'page', label: 'Full page' }] }) },
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: {
        title: heading(),
        lead: intro(),
        flowLabel: f.text({ label: 'Flow chart label', help: 'Read by screen readers.', required: true, max: 120 }),
        railLabel: f.text({ label: 'Stage list label', help: 'Read by screen readers.', required: true, max: 120 }),
        lanes: f.repeater({
          label: 'Lanes',
          help: 'The two bands of the flow chart.',
          required: true,
          min: 2,
          max: 2,
          itemLabel: 'title',
          defaultItem: () => ({ title: 'New lane', team: 'Team' }),
          item: {
            title: f.text({ label: 'Name', required: true, max: 60 }),
            team: f.text({ label: 'Team', required: true, max: 60 }),
          },
        }),
        gate: f.text({ label: 'Hand-off text', required: true, max: 120 }),
        prev: f.text({ label: 'Previous button', required: true, max: 30 }),
        next: f.text({ label: 'Next button', required: true, max: 30 }),
      },
    }),
  },
  defaults: () => ({
    intro: {
      title: 'From purchase order to shipped cartons',
      lead: 'Follow your garments through every stage of production.',
      flowLabel: 'Order procurement flow chart',
      railLabel: 'Order procurement stages',
      lanes: [
        { title: 'Pre-production', team: 'Merchandising team' },
        { title: 'Production', team: 'Production floor' },
      ],
      gate: 'Hand-off',
      prev: 'Previous',
      next: 'Next stage',
    },
  }),
});
