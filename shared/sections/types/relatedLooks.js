import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PRODUCT_PAGE_KEYS } from '../src/pages.js';

// "You may also like": cards for other products under the look builder. Each product page has its own list.
export default defineSection({
  type: 'relatedLooks',
  label: 'You may also like',
  version: 1,
  pages: [...PRODUCT_PAGE_KEYS],
  fields: {
    eyebrow: f.text({ label: 'Small heading', required: true, max: 40 }),
    title: f.text({ label: 'Heading', required: true, max: 80 }),
    all: f.link({ label: 'Link beside the heading', required: true }),
    items: f.repeater({
      label: 'Cards',
      required: true,
      min: 1,
      max: 8,
      itemLabel: 'label',
      defaultItem: () => ({ label: 'New product', cat: 'Woven', moq: '300', photo: { url: '/images/look-chunkyknit.jpg', alt: '' }, hover: { url: '/images/swatches/ss-w06-white.webp', alt: '' }, link: { label: 'View', href: '/products/woven' } }),
      item: {
        label: f.text({ label: 'Name', required: true, max: 60 }),
        cat: f.text({ label: 'Category tag', required: true, max: 30 }),
        moq: f.text({ label: 'MOQ', help: 'For example 1,000.', required: true, max: 20 }),
        photo: f.image({ label: 'Photo', required: true }),
        hover: f.image({ label: 'Photo on hover', help: 'Usually a fabric swatch.', required: true }),
        link: f.link({ label: 'Opens', help: 'Only the address is used.', required: true }),
      },
    }),
  },
  defaults: () => ({
    eyebrow: 'Keep exploring',
    title: 'You may also like',
    all: { label: 'All products →', href: '/products' },
    items: [{ label: 'Cropped denim jacket', cat: 'Denim', moq: '1,000', photo: { url: '/images/look-denimjacket.jpg', alt: '' }, hover: { url: '/images/swatches/ss-d01-mid-wash.webp', alt: '' }, link: { label: 'View', href: '/products/denim' } }],
  }),
});
