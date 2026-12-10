import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// The Sustainability title band with four links that jump to the topic rows below.
export default defineSection({
  type: 'sustainabilityIntro',
  label: 'Sustainability title',
  version: 1,
  pages: ['sustainability'],
  fields: {
    title: heading(),
    lead: intro(),
    focus: f.repeater({
      label: 'Topic links',
      required: true,
      min: 1,
      max: 6,
      itemLabel: 'title',
      defaultItem: () => ({ href: '#topic', icon: 'leaf', title: 'New topic', text: 'Short description' }),
      item: {
        href: f.text({ label: 'Jumps to', help: 'The anchor of a topic row, for example #waste.', required: true, max: 60 }),
        icon: f.select({
          label: 'Icon',
          options: [{ value: 'leaf', label: 'Leaf' }, { value: 'cloud', label: 'Cloud' }, { value: 'recycle', label: 'Recycle' }, { value: 'gauge', label: 'Gauge' }],
        }),
        title: f.text({ label: 'Title', required: true, max: 60 }),
        text: f.text({ label: 'Text', required: true, max: 120 }),
      },
    }),
  },
  defaults: () => ({ title: 'Sustainability', lead: 'Intro.', focus: [{ href: '#topic', icon: 'leaf', title: 'Topic', text: 'Short description' }] }),
});
