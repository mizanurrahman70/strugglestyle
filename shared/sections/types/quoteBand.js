import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// "Ready to source?" band. The email, phone and WhatsApp address come from the site settings.
export default defineSection({
  type: 'quoteBand',
  label: 'Quote band',
  version: 1,
  pages: ['home'],
  fields: {
    title: heading({ max: 160 }),
    text: intro(),
    primary: f.link({ label: 'Main button', required: true }),
    secondary: f.group({
      label: 'WhatsApp button',
      help: 'The address comes from the site settings.',
      required: true,
      fields: { label: f.text({ label: 'Label', required: true, max: 40 }) },
    }),
    listTitle: f.text({ label: 'List heading', required: true, max: 80 }),
    list: f.lines({ label: 'What to send us', required: true, max: 8, maxLength: 120 }),
  },
  defaults: () => ({
    title: 'Ready to source? Get an instant price estimate.',
    text: 'Share a few details about your order and we reply within one business day.',
    primary: { label: 'Get a quote', href: '/quote' },
    secondary: { label: 'Chat on WhatsApp' },
    listTitle: 'What to send us',
    list: ['Product style and category', 'Order quantity'],
  }),
});
