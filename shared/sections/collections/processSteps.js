import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';

// The eight stages of "From purchase order to shipped cartons". The site's flow chart depends on there being
// eight, in this order, so steps are locked: the text and pictures can change, the steps cannot be added or removed.
export default defineCollection({
  name: 'processSteps',
  label: 'Order process steps',
  itemLabel: 'title',
  slug: { locked: true },
  canCreate: false,
  canDelete: false,
  fields: {
    phase: f.select({
      label: 'Phase',
      required: true,
      options: [
        { value: 'preProduction', label: 'Pre-production' },
        { value: 'production', label: 'Production' },
        { value: 'delivery', label: 'Delivery' },
      ],
    }),
    title: f.text({ label: 'Title', required: true, max: 80 }),
    rail: f.text({ label: 'Chip label', help: 'The short name on the stage list.', required: true, max: 60 }),
    text: f.textarea({ label: 'Description', required: true, max: 600 }),
    caption: f.text({ label: 'Caption', required: true, max: 100 }),
    image: f.image({ label: 'Picture', required: true }),
    manufacturingImage: f.image({ label: 'Manufacturing page picture', help: 'Optional. Replaces the picture on the Manufacturing page.' }),
    does: f.lines({ label: 'What we do', required: true, max: 6, maxLength: 160 }),
    you: f.group({
      label: 'Your part',
      required: true,
      fields: {
        label: f.text({ label: 'Label', required: true, max: 40 }),
        text: f.text({ label: 'Text', required: true, max: 200 }),
      },
    }),
    node: f.group({
      label: 'Flow chart box',
      required: true,
      fields: {
        terminal: f.boolean({ label: 'Start or end box' }),
        image: f.image({ label: 'Thumbnail' }),
        number: f.text({ label: 'Number', required: true, max: 20 }),
        title: f.text({ label: 'Title', required: true, max: 60 }),
        subtitle: f.text({ label: 'Subtitle', required: true, max: 80 }),
      },
    }),
  },
});
