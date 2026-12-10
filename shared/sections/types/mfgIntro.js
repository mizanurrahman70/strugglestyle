import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

// "Production capacity": mission text, two photos and counting figures for each factory.
export default defineSection({
  type: 'mfgIntro',
  label: 'Production capacity',
  version: 1,
  pages: ['manufacturing'],
  fields: {
    title: f.text({ label: 'Heading', required: true, max: 120 }),
    text: f.textarea({ label: 'Text', required: true, max: 2000 }),
    images: f.group({
      label: 'Photos',
      required: true,
      fields: { main: f.image({ label: 'Main photo', required: true }), inset: f.image({ label: 'Small photo', required: true }) },
    }),
    label: f.group({
      label: 'Location label',
      required: true,
      fields: { title: f.text({ label: 'Title', required: true, max: 80 }), text: f.text({ label: 'Text', required: true, max: 120 }) },
    }),
    badge: f.group({
      label: 'Badge',
      required: true,
      fields: { title: f.text({ label: 'Title', required: true, max: 80 }), text: f.text({ label: 'Text', required: true, max: 120 }) },
    }),
    factories: f.repeater({
      label: 'Factory figures',
      required: true,
      min: 1,
      max: 4,
      itemLabel: 'name',
      defaultItem: () => ({ name: 'New factory', kind: 'Products', figures: [{ value: 0, label: 'Pieces per month' }] }),
      item: {
        name: f.text({ label: 'Name', required: true, max: 80 }),
        kind: f.text({ label: 'Makes', required: true, max: 80 }),
        figures: f.repeater({
          label: 'Figures',
          help: 'Numbers count up as they scroll into view. For a year or other text, leave Number empty and fill Text.',
          required: true,
          min: 1,
          max: 6,
          itemLabel: 'label',
          defaultItem: () => ({ value: 0, label: 'Figure' }),
          item: {
            value: f.number({ label: 'Number', min: 0 }),
            prefix: f.text({ label: 'Before', max: 8 }),
            suffix: f.text({ label: 'After', help: 'For example K or +.', max: 8 }),
            text: f.text({ label: 'Text instead of number', max: 20 }),
            label: f.text({ label: 'Label', required: true, max: 60 }),
          },
        }),
      },
    }),
    total: f.group({
      label: 'Total',
      required: true,
      fields: { value: f.text({ label: 'Value', required: true, max: 20 }), text: f.text({ label: 'Text', required: true, max: 120 }) },
    }),
  },
  defaults: () => ({
    title: 'Production Capacity',
    text: 'Text.',
    images: { main: { ...PLACEHOLDER_IMAGE }, inset: { ...PLACEHOLDER_IMAGE } },
    label: { title: 'Location', text: 'Factories' },
    badge: { title: 'One quality system', text: 'Inline & final AQL checks' },
    factories: [{ name: 'Factory', kind: 'Products', figures: [{ value: 0, label: 'Pieces per month' }] }],
    total: { value: '0', text: 'pieces a month' },
  }),
});
