import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

// The site footer: its wording and the social icons (which network, label and address) can change. Logo, contact details and layout stay as designed.
const NETWORKS = [
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'x', label: 'X' },
];
const SOCIAL = [
  { network: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/struggle-style-wear-952125307' },
  { network: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/strugglestylewear' },
  { network: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/share/zWskqrghouEvd4Uw' },
  { network: 'x', label: 'X', url: 'https://x.com/struggl86081532' },
];
const INFO = ['Terms & Conditions', 'Privacy Policy', 'Cookies', 'Contact'];

export default defineSection({
  type: 'siteFooter',
  label: 'Footer',
  version: 1,
  pages: ['settings'],
  fields: {
    tagline: f.textarea({ label: 'Tagline', help: 'The sentence under the logo.', required: true, max: 300 }),
    infoLinks: f.repeater({
      label: 'Information link names',
      help: 'The names in the Information column, in order. Only the names change.',
      required: true,
      min: INFO.length,
      max: INFO.length,
      itemLabel: 'label',
      defaultItem: () => ({ label: 'Link' }),
      item: { label: f.text({ label: 'Name', required: true, max: 40 }) },
    }),
    contact: f.group({
      label: 'Contact',
      required: true,
      fields: {
        email: f.text({ label: 'Email', required: true, max: 120 }),
        phone: f.text({ label: 'Phone', required: true, max: 40 }),
        address1: f.text({ label: 'Address line 1', required: true, max: 120 }),
        address2: f.text({ label: 'Address line 2', required: true, max: 120 }),
      },
    }),
    offices: f.repeater({
      label: 'Locations',
      help: 'The offices listed in the Locations column. Add, remove or reorder them.',
      required: true,
      min: 0,
      max: 8,
      itemLabel: 'name',
      defaultItem: () => ({ name: 'New office', address: '' }),
      item: {
        name: f.text({ label: 'Office name', required: true, max: 60 }),
        address: f.text({ label: 'Address', required: true, max: 240 }),
      },
    }),
    social: f.repeater({
      label: 'Social icons',
      help: 'The round icons under the tagline. Pick the icon, then paste the profile address. Add or remove as needed.',
      required: true,
      min: 0,
      max: 8,
      itemLabel: 'label',
      defaultItem: () => ({ network: 'linkedin', label: 'LinkedIn', url: 'https://' }),
      item: {
        network: f.select({ label: 'Icon', required: true, options: NETWORKS }),
        label: f.text({ label: 'Name (for screen readers)', required: true, max: 40 }),
        url: f.text({ label: 'Link address', required: true, max: 300 }),
      },
    }),
    copyright: f.text({ label: 'Copyright line', required: true, max: 200 }),
  },
  defaults: () => ({
    tagline: 'Quality textiles and apparel, manufactured with efficiency and sustainability for brands worldwide.',
    infoLinks: INFO.map((label) => ({ label })),
    contact: { email: 'info@strugglestyle.net', phone: '+1 (267) 536-8321', address1: '2221 Powel Avenue, 1st Floor,', address2: 'Bronx, NY 10462' },
    offices: [
      { name: 'Head office', address: '2221 Powel Avenue, 1st Floor, Bronx, NY 10462' },
      { name: 'Hong Kong office', address: 'Kwong Yuen Building 2/F, Flat-P, 4 Kam Lam Street, Kowloon, Hong Kong' },
      { name: 'Bangladesh office', address: 'Azhar Comfort Complex, Level 9, GA-130/A, Progati Sharani, Gulshan-1, Dhaka 1212' },
    ],
    social: SOCIAL.map((s) => ({ ...s })),
    copyright: '© 2026 Struggle Style Inc. All rights reserved.',
  }),
});
