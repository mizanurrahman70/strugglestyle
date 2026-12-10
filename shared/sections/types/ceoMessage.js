import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

// "A message from the CEO": portrait, key dates and the letter. The first paragraph shows at once; the rest
// reveal one at a time as the visitor scrolls.
export default defineSection({
  type: 'ceoMessage',
  label: 'CEO message',
  version: 1,
  pages: ['about'],
  fields: {
    name: f.text({ label: 'Name', required: true, max: 80 }),
    initials: f.text({ label: 'Initials', help: 'Shown when there is no photo.', required: true, max: 4 }),
    role: f.text({ label: 'Role', required: true, max: 80 }),
    photo: f.image({ label: 'Photo', required: true }),
    facts: f.repeater({
      label: 'Key dates',
      max: 6,
      itemLabel: 'year',
      defaultItem: () => ({ year: '2026', text: 'What happened' }),
      item: { year: f.text({ label: 'Year', required: true, max: 10 }), text: f.text({ label: 'Text', required: true, max: 120 }) },
    }),
    title: f.text({ label: 'Letter heading', required: true, max: 160 }),
    first: f.textarea({ label: 'Opening line', required: true, max: 400 }),
    letter: f.repeater({
      label: 'Letter',
      help: 'Paragraphs and pull-quotes, in reading order.',
      required: true,
      min: 1,
      max: 12,
      itemLabel: 'text',
      defaultItem: () => ({ kind: 'paragraph', text: 'New paragraph', emphasis: '' }),
      item: {
        kind: f.select({ label: 'Type', options: [{ value: 'paragraph', label: 'Paragraph' }, { value: 'quote', label: 'Pull-quote' }] }),
        text: f.textarea({ label: 'Text', required: true, max: 2000 }),
        emphasis: f.text({ label: 'Emphasised ending', help: 'Pull-quotes only: the last line, shown in colour.', max: 120 }),
      },
    }),
    signature: f.group({
      label: 'Signature',
      required: true,
      fields: { name: f.text({ label: 'Name', required: true, max: 80 }), role: f.text({ label: 'Role', required: true, max: 120 }) },
    }),
  },
  defaults: () => ({
    name: 'Name',
    initials: 'N',
    role: 'Chief Executive Officer',
    photo: { ...PLACEHOLDER_IMAGE },
    facts: [],
    title: 'A message from our CEO',
    first: 'Opening line.',
    letter: [{ kind: 'paragraph', text: 'New paragraph', emphasis: '' }],
    signature: { name: 'Name', role: 'CEO' },
  }),
});
