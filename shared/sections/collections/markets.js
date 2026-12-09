import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';

// The market filter pills. The code (slug) is used by brands and by the filter, so it is locked. The "All markets"
// pill is built by the site and is not an entry.
export default defineCollection({
  name: 'markets',
  label: 'Markets',
  itemLabel: 'label',
  slug: { locked: true },
  canCreate: false,
  canDelete: false,
  fields: {
    label: f.text({ label: 'Name', required: true, max: 60 }),
    flags: f.lines({
      label: 'Flags',
      help: 'Two-letter country codes, one per line.',
      required: true,
      max: 4,
      maxLength: 2,
      pattern: /^[a-z]{2}$/,
      patternMessage: 'Use a two-letter country code, for example us',
    }),
    flagsTitle: f.text({ label: 'Flags tooltip', help: 'Optional. For example "Chile, Brazil".', max: 80 }),
  },
});
