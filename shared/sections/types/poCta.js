import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// The closing call-to-action panel ("Ready to place an order?"). The hover colour and padding differ per page,
// so they are layout settings of the page, not content.
export default defineSection({
  type: 'poCta',
  label: 'Call to action',
  version: 1,
  pages: ['about', 'manufacturing', 'sustainability'],
  display: {
    hover: f.select({ label: 'Button hover', options: [{ value: 'white', label: 'White' }, { value: 'green', label: 'Green' }] }),
    motion: f.select({ label: 'Button motion', options: [{ value: 'basic', label: 'Basic' }, { value: 'full', label: 'Full' }] }),
    compactAt: f.select({ label: 'Compact below', options: [{ value: 'phone', label: 'Phone' }, { value: 'lt-760', label: '760px' }] }),
  },
  fields: {
    title: f.text({ label: 'Heading', required: true, max: 120 }),
    text: f.textarea({ label: 'Text', required: true, max: 400 }),
    button: f.text({ label: 'Button label', required: true, max: 40 }),
    href: f.text({ label: 'Button link', required: true, max: 200 }),
  },
  defaults: () => ({ title: 'Let’s build something together', text: 'Tell us about your next order.', button: 'Contact us', href: '/quote' }),
});
