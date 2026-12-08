// Quote page content: one Strapi single type ("quote-page"). Copied from legacy/quote.html. The form
// fields and their order stay in the components; the lists a buyer picks from live here.
import 'server-only';

export const quotePage = {
  id: 1,
  head: {
    eyebrow: 'Reply within one business day',
    title: 'Request a quotation',
    lead: "Tell us what you'd like to make. We'll come back with a tailored price, sampling plan and lead time — no obligation.",
  },
  categories: ['Denim', 'Woven', 'Knit', 'Sweater', 'Lingerie'],
  shippingOptions: ['Sea freight', 'Air freight', 'Express courier', 'FOB Chattogram'],
  countries: [
    'Germany',
    'France',
    'Netherlands',
    'Belgium',
    'Spain',
    'Italy',
    'Portugal',
    'Denmark',
    'Sweden',
    'Poland',
    'Austria',
    'Ireland',
    'United Kingdom',
    'United States',
    'Canada',
    'Other',
  ],
  consent: 'I agree that Struggle Style may use these details to reply to my request.',
  submit: { label: 'Send request', note: 'Opens your email app with everything filled in.' },
  done: {
    title: 'Request ready to send',
    before:
      "Your email app has opened with the details. Send it and we'll reply within one business day. Nothing opened? Email us at ",
    back: { label: 'Back to products', href: '/products' },
  },
  selection: { title: 'Your selection', badge: 'From the builder' },
  nextSteps: {
    title: 'What happens next',
    steps: [
      { id: 1, title: 'We review your request', text: 'Within one business day, with any questions.' },
      { id: 2, title: 'Quotation & sampling plan', text: 'Price, MOQ and lead time for your style.' },
      { id: 3, title: 'Sample in 7–10 days', text: 'Approve fit and fabric before bulk production.' },
    ],
  },
  contactTitle: 'Prefer to talk?',
};
