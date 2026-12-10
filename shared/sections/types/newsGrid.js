import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// The News page: title band and a grid of every story, newest first. The stories are the `news` collection.
export default defineSection({
  type: 'newsGrid',
  label: 'News list',
  version: 1,
  pages: ['news'],
  fields: {
    title: heading(),
    lead: intro(),
    ariaLabel: f.text({ label: 'Section label', help: 'Read by screen readers.', required: true, max: 80 }),
    readMore: f.text({ label: 'Card link label', required: true, max: 40 }),
  },
  defaults: () => ({ title: 'Latest from Struggle Style', lead: 'Fresh updates.', ariaLabel: 'News and insights', readMore: 'Read article' }),
});
