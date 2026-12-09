import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { heading, intro } from './_common.js';

// The newest stories as cards. The stories come from the `news` collection.
export default defineSection({
  type: 'latestNews',
  label: 'Latest news',
  version: 1,
  pages: ['home'],
  fields: {
    intro: f.group({
      label: 'Text',
      required: true,
      fields: { title: heading(), lead: intro() },
    }),
    count: f.number({ label: 'Stories shown', help: 'How many of the newest stories to show.', required: true, int: true, min: 1, max: 8 }),
  },
  defaults: () => ({ intro: { title: 'Latest from Struggle Style', lead: 'Fresh updates from our factory floor.' }, count: 4 }),
});
