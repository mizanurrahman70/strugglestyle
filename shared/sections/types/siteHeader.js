import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// The site header: only the names can change. Links, logo and layout stay as designed (the nth name goes with the nth menu item).
const NAV = ['Home', 'Products', 'Manufacturing', 'Sustainability', 'About', 'News'];

export default defineSection({
  type: 'siteHeader',
  label: 'Header',
  version: 1,
  pages: ['settings'],
  fields: {
    nav: f.repeater({
      label: 'Menu names',
      help: 'The names in the top menu, in order. Only the names change; each one keeps its page.',
      required: true,
      min: NAV.length,
      max: NAV.length,
      itemLabel: 'label',
      defaultItem: () => ({ label: 'Menu' }),
      item: { label: f.text({ label: 'Name', required: true, max: 30 }) },
    }),
    ctaLabel: f.text({ label: 'Button name', help: 'The gold button at the right of the header.', required: true, max: 30 }),
  },
  defaults: () => ({ nav: NAV.map((label) => ({ label })), ctaLabel: 'Get a Quote' }),
});
