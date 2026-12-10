import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// "Find our offices": a list of offices and a map of the selected one.
export default defineSection({
  type: 'locations',
  label: 'Offices',
  version: 1,
  pages: ['about'],
  fields: {
    title: f.text({ label: 'Heading', required: true, max: 120 }),
    lead: f.textarea({ label: 'Intro text', required: true, max: 400 }),
    mapTitle: f.text({ label: 'Map label', help: 'Read by screen readers.', required: true, max: 80 }),
    openLabel: f.text({ label: 'Map link label', required: true, max: 60 }),
    offices: f.repeater({
      label: 'Offices',
      required: true,
      min: 1,
      max: 10,
      itemLabel: 'name',
      defaultItem: () => ({ name: 'New office', place: 'City, Country', address: 'Street address', query: 'Street address, City' }),
      item: {
        name: f.text({ label: 'Name', required: true, max: 80 }),
        place: f.text({ label: 'City and country', required: true, max: 80 }),
        address: f.text({ label: 'Address', required: true, max: 240 }),
        query: f.text({ label: 'Map search', help: 'What Google Maps searches for to place the pin.', required: true, max: 240 }),
      },
    }),
  },
  defaults: () => ({
    title: 'Find our offices',
    lead: 'Select an office to see it on the map.',
    mapTitle: 'Office location map',
    openLabel: 'Open in Google Maps',
    offices: [{ name: 'Head office', place: 'City, Country', address: 'Street address', query: 'Street address, City' }],
  }),
});
