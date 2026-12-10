import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';

// The looks on the Products page's 360° ring. The style code ("SS-L01") and the "Look 01 of 10" label are the
// client's to write; the ring turns as many looks as there are entries (at least three, so it still reads as a ring).
export default defineCollection({
  name: 'looks',
  label: 'Looks',
  itemLabel: 'name',
  min: 3,
  defaults: () => ({
    name: 'New look',
    category: 'Woven',
    code: 'SS-L00',
    image: { url: '/images/cat-woven.jpg', alt: '' },
    pieces: [{ swatch: { url: '/images/swatches/ss-s07-lilac-sm.webp', alt: '' }, name: 'New piece', detail: 'Fabric, weight', moq: '500 pcs' }],
  }),
  fields: {
    name: f.text({ label: 'Name', required: true, max: 60 }),
    category: f.text({ label: 'Category', help: 'Shown as the large outlined word behind the ring.', required: true, max: 30 }),
    code: f.text({ label: 'Style code', required: true, max: 20 }),
    image: f.image({ label: 'Look picture', required: true }),
    pieces: f.repeater({
      label: 'Pieces in this look',
      required: true,
      min: 1,
      max: 8,
      itemLabel: 'name',
      defaultItem: () => ({ swatch: { url: '/images/swatches/ss-s07-lilac-sm.webp', alt: '' }, name: 'New piece', detail: 'Fabric, weight', moq: '500 pcs' }),
      item: {
        swatch: f.image({ label: 'Swatch', required: true }),
        name: f.text({ label: 'Name', required: true, max: 60 }),
        detail: f.text({ label: 'Detail', required: true, max: 80 }),
        moq: f.text({ label: 'MOQ', help: 'For example 500 pcs, or Included.', required: true, max: 20 }),
      },
    }),
  },
});
