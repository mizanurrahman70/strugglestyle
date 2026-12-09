import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

const newSlide = () => ({ label: 'New slide', titleLines: ['New title'], text: '', image: { ...PLACEHOLDER_IMAGE } });

// The home page slideshow. `slides` has the shape getHeroSlides() returns, minus the id (the site derives keys).
export default defineSection({
  type: 'hero',
  label: 'Hero',
  version: 1,
  pages: ['home'],
  fields: {
    slides: f.repeater({
      label: 'Slides',
      help: 'The slideshow at the top of the page. The first slide loads first.',
      required: true,
      min: 1,
      max: 8,
      itemLabel: 'label',
      defaultItem: newSlide,
      item: {
        label: f.text({ label: 'Label', help: 'A short name for the slide, used by screen readers.', required: true, max: 60 }),
        titleLines: f.lines({ label: 'Title', help: 'One entry per line of the heading.', required: true, max: 3, maxLength: 80 }),
        text: f.textarea({ label: 'Text', max: 500 }),
        image: f.image({ label: 'Image', required: true }),
        mobileImage: f.image({ label: 'Mobile image', help: 'Shown on phones. Optional.' }),
      },
    }),
  },
  defaults: () => ({ slides: [newSlide()] }),
});
