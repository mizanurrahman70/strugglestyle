import { defineSection } from '../src/define.js';
import { f } from '../src/fields.js';

const step = () => ({ title: 'New step', text: 'What happens' });

// The Quote page: heading, the lists a buyer picks from, and the text around the form. The form's fields stay in
// the site. Contact details come from the site settings.
export default defineSection({
  type: 'quoteRequest',
  label: 'Quote form',
  version: 1,
  pages: ['quote'],
  fields: {
    head: f.group({
      label: 'Heading',
      required: true,
      fields: {
        eyebrow: f.text({ label: 'Small line above', required: true, max: 80 }),
        title: f.text({ label: 'Title', required: true, max: 120 }),
        lead: f.textarea({ label: 'Intro text', required: true, max: 400 }),
      },
    }),
    categories: f.lines({ label: 'Product categories', required: true, max: 12, maxLength: 40 }),
    shippingOptions: f.lines({ label: 'Shipping options', required: true, max: 12, maxLength: 40 }),
    countries: f.lines({ label: 'Countries', required: true, max: 60, maxLength: 40 }),
    consent: f.text({ label: 'Consent text', required: true, max: 240 }),
    submit: f.group({
      label: 'Send button',
      required: true,
      fields: { label: f.text({ label: 'Label', required: true, max: 40 }), note: f.text({ label: 'Note under the button', required: true, max: 160 }) },
    }),
    done: f.group({
      label: 'After sending',
      required: true,
      fields: {
        title: f.text({ label: 'Title', required: true, max: 80 }),
        before: f.textarea({ label: 'Text before the email address', required: true, max: 400 }),
        back: f.link({ label: 'Back link', required: true }),
      },
    }),
    selection: f.group({
      label: 'Selection card',
      required: true,
      fields: { title: f.text({ label: 'Title', required: true, max: 60 }), badge: f.text({ label: 'Badge', required: true, max: 40 }) },
    }),
    nextSteps: f.group({
      label: 'What happens next',
      required: true,
      fields: {
        title: f.text({ label: 'Title', required: true, max: 80 }),
        steps: f.repeater({
          label: 'Steps',
          required: true,
          min: 1,
          max: 6,
          itemLabel: 'title',
          defaultItem: step,
          item: { title: f.text({ label: 'Title', required: true, max: 80 }), text: f.text({ label: 'Text', required: true, max: 160 }) },
        }),
      },
    }),
    contactTitle: f.text({ label: 'Contact heading', required: true, max: 80 }),
  },
  defaults: () => ({
    head: { eyebrow: 'Reply within one business day', title: 'Request a quotation', lead: 'Tell us what you would like to make.' },
    categories: ['Denim', 'Woven'],
    shippingOptions: ['Sea freight', 'Air freight'],
    countries: ['United States', 'Other'],
    consent: 'I agree that Struggle Style may use these details to reply to my request.',
    submit: { label: 'Send request', note: 'Opens your email app with everything filled in.' },
    done: { title: 'Request ready to send', before: 'Your email app has opened with the details. Email us at ', back: { label: 'Back to products', href: '/products' } },
    selection: { title: 'Your selection', badge: 'From the builder' },
    nextSteps: { title: 'What happens next', steps: [step()] },
    contactTitle: 'Prefer to talk?',
  }),
});
