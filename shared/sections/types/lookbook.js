import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// The 360° lookbook ring under the category carousel. The looks come from the `looks` collection; this section
// holds the words around them: the heading read by screen readers, the ring controls and the side panel's labels.
export default defineSection({
  type: 'lookbook',
  label: 'Lookbook',
  version: 2,
  pages: ['products'],
  fields: {
    heading: f.text({ label: 'Hidden heading', help: 'Not shown on screen. Read by screen readers.', required: true, max: 80 }),
    ring: f.group({
      label: 'Ring',
      required: true,
      fields: {
        dragHint: f.text({ label: 'Drag hint', required: true, max: 40 }),
        prev: f.text({ label: 'Previous button label', help: 'Read by screen readers.', required: true, max: 40 }),
        next: f.text({ label: 'Next button label', help: 'Read by screen readers.', required: true, max: 40 }),
      },
    }),
    panel: f.group({
      label: 'Side panel',
      required: true,
      fields: {
        categoryLabel: f.text({ label: 'Category label', required: true, max: 30 }),
        piecesUnit: f.text({ label: 'Pieces count word', help: 'Shown after the number, for example "3 pieces".', required: true, max: 20 }),
        piecesTitle: f.text({ label: 'Pieces heading', required: true, max: 60 }),
        quoteButton: f.text({ label: 'Quote button', required: true, max: 60 }),
        moqLabel: f.text({ label: 'Piece MOQ label', required: true, max: 30 }),
        lowestMoqLabel: f.text({ label: 'Lowest MOQ label', help: 'The value is worked out from the look\'s pieces.', required: true, max: 30 }),
        styleCodeLabel: f.text({ label: 'Style code label', required: true, max: 30 }),
        facts: f.repeater({
          label: 'Facts',
          help: 'More rows under the lowest MOQ and the style code.',
          required: true,
          min: 1,
          max: 6,
          itemLabel: 'label',
          defaultItem: () => ({ label: 'New fact', value: 'Value' }),
          item: {
            label: f.text({ label: 'Label', required: true, max: 40 }),
            value: f.text({ label: 'Value', required: true, max: 80 }),
          },
        }),
      },
    }),
  },
  defaults: () => ({
    heading: 'Lookbook',
    ring: { dragHint: 'Drag to rotate', prev: 'Previous look', next: 'Next look' },
    panel: {
      categoryLabel: 'Category',
      piecesUnit: 'pieces',
      lowestMoqLabel: 'Lowest MOQ',
      styleCodeLabel: 'Style code',
      piecesTitle: 'Pieces in this look',
      quoteButton: 'Request a quote for this look',
      moqLabel: 'MOQ',
      facts: [
        { label: 'Quote reply', value: 'Within 1 business day' },
        { label: 'Shipping', value: 'FOB Chattogram or to your port' },
      ],
    },
  }),
  migrations: {
    2: (props) => ({
      ...props,
      ring: { dragHint: 'Drag to rotate', prev: 'Previous look', next: 'Next look' },
      panel: {
        categoryLabel: 'Category',
        piecesUnit: 'pieces',
        lowestMoqLabel: 'Lowest MOQ',
        styleCodeLabel: 'Style code',
        piecesTitle: 'Pieces in this look',
        quoteButton: 'Request a quote for this look',
        moqLabel: 'MOQ',
        facts: [
          { label: 'Quote reply', value: 'Within 1 business day' },
          { label: 'Shipping', value: 'FOB Chattogram or to your port' },
        ],
      },
    }),
  },
});
