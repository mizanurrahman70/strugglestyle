import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from '../types/_common.js';

// Product categories. Each one is a product: its card on the Home and Products carousels and its page at
// /products/<slug>, which is created with the example builder (Denim's collections) when the category is added.
// The slug is part of that URL, so it is set from the name when the category is added and then locked.
export default defineCollection({
  name: 'categories',
  label: 'Product categories',
  itemLabel: 'name',
  slug: { locked: true },
  min: 1,
  fields: {
    name: f.text({ label: 'Name', required: true, max: 60 }),
    summary: f.text({ label: 'Short description', required: true, max: 120 }),
    image: f.image({ label: 'Card image', required: true }),
    productImage: f.image({ label: 'Products page image', help: 'Optional. Replaces the card image on the Products page.' }),
    gallery: f.repeater({
      label: 'Gallery',
      max: 12,
      item: { image: f.image({ label: 'Image', required: true }) },
      defaultItem: () => ({ image: { url: '/images/cat-woven.jpg', alt: '' } }),
    }),
    clip: f.group({
      label: '3D clip',
      fields: {
        url: f.text({ label: 'Video address', help: 'Path of the clip, for example /media/clips/woven.mp4.', required: true, max: 300 }),
        placeholder: f.boolean({ label: 'Placeholder clip', help: 'Tick while the real clip is not ready.' }),
      },
    }),
    holdIntro: f.boolean({ label: 'Hold intro', help: 'Keep the card still on first view.' }),
  },
  // A new category starts as a complete card; its 3D clip is optional, so it starts without one.
  defaults: () => ({ name: 'New product', summary: 'A short description of the product', image: { ...PLACEHOLDER_IMAGE }, clip: null }),
});
