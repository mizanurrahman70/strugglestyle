import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';
import { HEX, HEX_MESSAGE } from './_common.js';

export default defineCollection({
  name: 'certifications',
  label: 'Certifications',
  itemLabel: 'name',
  fields: {
    name: f.text({ label: 'Name', required: true, max: 80 }),
    shortName: f.text({ label: 'Short name', required: true, max: 30 }),
    logo: f.image({ label: 'Logo', required: true }),
    issuer: f.text({ label: 'Issued by', required: true, max: 120 }),
    category: f.text({ label: 'Category', required: true, max: 60 }),
    validUntil: f.text({ label: 'Valid until', help: 'For example "30 Jun 2028".', required: true, max: 30 }),
    renewing: f.boolean({ label: 'Renewal in progress' }),
    colorMain: f.text({ label: 'Main colour', required: true, max: 7, pattern: HEX, patternMessage: HEX_MESSAGE }),
    colorAccent: f.text({ label: 'Accent colour', required: true, max: 7, pattern: HEX, patternMessage: HEX_MESSAGE }),
  },
  defaults: () => ({ shortName: 'New', issuer: 'Issuer', category: 'Category', validUntil: '1 Jan 2030', colorMain: '#1E8C45', colorAccent: '#8FD0A6' }),
});
