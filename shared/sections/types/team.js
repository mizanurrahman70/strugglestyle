import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';
import { PLACEHOLDER_IMAGE } from './_common.js';

// "The people behind Struggle Style": contact cards for the leadership team.
export default defineSection({
  type: 'team',
  label: 'Team',
  version: 1,
  pages: ['about'],
  fields: {
    title: f.text({ label: 'Heading', required: true, max: 120 }),
    lead: f.textarea({ label: 'Intro text', required: true, max: 600 }),
    link: f.link({ label: 'Button', required: true }),
    members: f.repeater({
      label: 'People',
      required: true,
      min: 1,
      max: 12,
      itemLabel: 'name',
      defaultItem: () => ({
        name: 'New person',
        initials: 'NP',
        role: 'Role',
        photo: { ...PLACEHOLDER_IMAGE },
        phone: { label: '+1 000 000 0000', href: 'tel:+10000000000' },
        email: 'name@example.com',
      }),
      item: {
        name: f.text({ label: 'Name', required: true, max: 80 }),
        initials: f.text({ label: 'Initials', required: true, max: 4 }),
        role: f.text({ label: 'Role', required: true, max: 160 }),
        photo: f.image({ label: 'Photo', required: true }),
        phone: f.link({ label: 'Phone', help: 'Label is what people read, link is "tel:+1...".', required: true }),
        email: f.text({ label: 'Email', required: true, max: 120 }),
      },
    }),
  },
  defaults: () => ({
    title: 'The people behind Struggle Style',
    lead: 'Talk to us directly.',
    link: { label: 'Work with our team', href: '/quote' },
    members: [
      {
        name: 'Name',
        initials: 'N',
        role: 'Role',
        photo: { ...PLACEHOLDER_IMAGE },
        phone: { label: '+1 000 000 0000', href: 'tel:+10000000000' },
        email: 'name@example.com',
      },
    ],
  }),
});
