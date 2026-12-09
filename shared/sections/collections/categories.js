import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';

// Product categories. The slug is part of the site's URLs (/products/<slug>), so it is locked, and categories
// cannot be added or removed here.
export default defineCollection({
  name: 'categories',
  label: 'Product categories',
  itemLabel: 'name',
  slug: { locked: true },
  canCreate: false,
  canDelete: false,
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
});
