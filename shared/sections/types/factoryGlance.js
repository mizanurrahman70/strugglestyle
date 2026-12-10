import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

// "Our factories at a glance": a spec sheet for each partner factory.
export default defineSection({
  type: 'factoryGlance',
  label: 'Factories at a glance',
  version: 1,
  pages: ['manufacturing'],
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: {
        title: f.text({ label: 'Heading', required: true, max: 120 }),
        lead: f.textarea({ label: 'Intro text', required: true, max: 400 }),
        ariaLabel: f.text({ label: 'Section label', help: 'Read by screen readers.', required: true, max: 80 }),
      },
    }),
    factories: f.repeater({
      label: 'Factories',
      required: true,
      min: 1,
      max: 6,
      itemLabel: 'name',
      defaultItem: () => ({
        name: 'New factory',
        title: 'New factory',
        text: 'About the factory.',
        numbers: [{ value: '0', label: 'Pieces per month' }],
        certsLabel: 'Certifications',
        certsPending: '',
        certLogos: [],
        specs: [{ label: 'Established', value: '2026' }],
      }),
      item: {
        name: f.text({ label: 'Short name', required: true, max: 80 }),
        title: f.text({ label: 'Full name', required: true, max: 120 }),
        text: f.textarea({ label: 'Description', required: true, max: 600 }),
        numbers: f.repeater({
          label: 'Key numbers',
          required: true,
          min: 1,
          max: 4,
          itemLabel: 'label',
          defaultItem: () => ({ value: '0', label: 'Figure' }),
          item: { value: f.text({ label: 'Value', required: true, max: 20 }), label: f.text({ label: 'Label', required: true, max: 60 }) },
        }),
        certsLabel: f.text({ label: 'Certifications heading', required: true, max: 60 }),
        certsPending: f.text({ label: 'Shown when there are no logos', help: 'For example "In process".', max: 60 }),
        certLogos: f.repeater({
          label: 'Certification logos',
          max: 12,
          itemLabel: 'alt',
          defaultItem: () => ({ image: { ...PLACEHOLDER_IMAGE }, alt: 'Certification', size: 'normal' }),
          item: {
            image: f.image({ label: 'Logo', required: true }),
            alt: f.text({ label: 'Name', required: true, max: 120 }),
            size: f.select({ label: 'Width', options: [{ value: 'normal', label: 'Normal' }, { value: 'w', label: 'Wide' }, { value: 'xw', label: 'Extra wide' }] }),
          },
        }),
        specs: f.repeater({
          label: 'Spec sheet',
          required: true,
          min: 1,
          max: 16,
          itemLabel: 'label',
          defaultItem: () => ({ label: 'Spec', value: 'Value' }),
          item: { label: f.text({ label: 'Label', required: true, max: 60 }), value: f.text({ label: 'Value', required: true, max: 240 }) },
        }),
      },
    }),
  },
  defaults: () => ({
    intro: { title: 'Our factories at a glance', lead: 'Our partner factories.', ariaLabel: 'Our factories' },
    factories: [
      {
        name: 'Factory',
        title: 'Factory',
        text: 'About the factory.',
        numbers: [{ value: '0', label: 'Pieces per month' }],
        certsLabel: 'Certifications',
        certsPending: '',
        certLogos: [],
        specs: [{ label: 'Established', value: '2026' }],
      },
    ],
  }),
});
