import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

// "Let's begin the journey": three steps, two buttons and a picture that links to Manufacturing.
export default defineSection({
  type: 'journey',
  label: 'Journey band',
  version: 1,
  pages: ['about'],
  fields: {
    title: f.repeater({
      label: 'Title',
      help: 'The heading in pieces. Tick "Emphasised" on the word that should stand out.',
      required: true,
      min: 1,
      max: 6,
      itemLabel: 'text',
      defaultItem: () => ({ text: 'Title', em: false }),
      item: { text: f.text({ label: 'Text', required: true, max: 80 }), em: f.boolean({ label: 'Emphasised' }) },
    }),
    text: f.textarea({ label: 'Text', required: true, max: 600 }),
    steps: f.repeater({
      label: 'Steps',
      required: true,
      min: 1,
      max: 6,
      itemLabel: 'title',
      defaultItem: () => ({ number: '04', title: 'New step', text: 'What happens' }),
      item: {
        number: f.text({ label: 'Number', required: true, max: 4 }),
        title: f.text({ label: 'Title', required: true, max: 60 }),
        text: f.text({ label: 'Text', required: true, max: 160 }),
      },
    }),
    primary: f.link({ label: 'Main button', required: true }),
    secondary: f.link({ label: 'Second button', required: true }),
    media: f.group({
      label: 'Picture',
      required: true,
      fields: {
        href: f.text({ label: 'Links to', required: true, max: 200 }),
        ariaLabel: f.text({ label: 'Link description', help: 'Read by screen readers.', required: true, max: 120 }),
        image: f.image({ label: 'Image', required: true }),
        tagline: f.text({ label: 'Caption', required: true, max: 120 }),
        badge: f.group({
          label: 'Badge',
          required: true,
          fields: { title: f.text({ label: 'Title', required: true, max: 60 }), text: f.text({ label: 'Text', required: true, max: 120 }) },
        }),
      },
    }),
  },
  defaults: () => ({
    title: [{ text: 'Let’s begin the ', em: false }, { text: 'journey', em: true }],
    text: 'Text.',
    steps: [{ number: '01', title: 'Sampling', text: 'First step' }],
    primary: { label: 'Explore', href: '/manufacturing' },
    secondary: { label: 'Request a quote', href: '/quote' },
    media: { href: '/manufacturing', ariaLabel: 'See how we manufacture', image: { ...PLACEHOLDER_IMAGE }, tagline: 'Caption', badge: { title: 'Title', text: 'Text' } },
  }),
});
