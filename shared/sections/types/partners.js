import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

// "Our partners": two scrolling rows of logos (machine makers, then brands) with a country filter.
export default defineSection({
  type: 'partners',
  label: 'Partners',
  version: 1,
  pages: ['manufacturing'],
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: {
        title: f.text({ label: 'Heading', required: true, max: 120 }),
        lead: f.textarea({ label: 'Intro text', required: true, max: 600 }),
        ariaLabel: f.text({ label: 'Section label', help: 'Read by screen readers.', required: true, max: 80 }),
      },
    }),
    countries: f.repeater({
      label: 'Country filter',
      help: 'The first entry is the "all" button.',
      required: true,
      min: 1,
      max: 20,
      itemLabel: 'label',
      defaultItem: () => ({ id: 'xx', label: 'Country', flags: ['xx'] }),
      item: {
        id: f.text({ label: 'Code', help: 'Two letters, for example jp. "all" for the first entry.', required: true, max: 10 }),
        label: f.text({ label: 'Name', required: true, max: 60 }),
        flags: f.lines({ label: 'Flags', help: 'Country codes shown on the button.', max: 4, maxLength: 4 }),
      },
    }),
    rows: f.repeater({
      label: 'Logo rows',
      required: true,
      min: 1,
      max: 4,
      itemLabel: 'name',
      defaultItem: () => ({ name: 'New row', visibleRepeat: false, hiddenCopies: 1, items: [] }),
      item: {
        name: f.text({ label: 'Row name', required: true, max: 60 }),
        visibleRepeat: f.boolean({ label: 'Repeat the set on screen', help: 'Fills a wide screen when there are few logos.' }),
        hiddenCopies: f.number({ label: 'Copies for screen readers', min: 0, max: 4, int: true }),
        items: f.repeater({
          label: 'Logos',
          max: 40,
          itemLabel: 'alt',
          defaultItem: () => ({ country: 'xx', alt: 'Partner', logo: { ...PLACEHOLDER_IMAGE } }),
          item: {
            country: f.text({ label: 'Country code', required: true, max: 10 }),
            alt: f.text({ label: 'Name', required: true, max: 80 }),
            logo: f.image({ label: 'Logo', required: true }),
          },
        }),
      },
    }),
  },
  defaults: () => ({
    intro: { title: 'OUR PARTNERS', lead: 'Our partners.', ariaLabel: 'Our partners' },
    countries: [{ id: 'all', label: 'All countries', flags: [] }],
    rows: [{ name: 'Machine makers', visibleRepeat: false, hiddenCopies: 1, items: [] }],
  }),
});
