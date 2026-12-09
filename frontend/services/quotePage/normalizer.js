import { lines, link, one } from '../cms/normalize.js';

export function normalizeQuotePage(res) {
  const q = one(res);
  return {
    id: 1,
    head: { eyebrow: q.eyebrow, title: q.title, lead: q.lead },
    categories: lines(q.categories),
    shippingOptions: lines(q.shippingOptions),
    countries: lines(q.countries),
    consent: q.consent,
    submit: { label: q.submitLabel, note: q.submitNote },
    done: { title: q.doneTitle, before: q.doneText, back: link(q.doneBack) },
    selection: { title: q.selectionTitle, badge: q.selectionBadge },
    nextSteps: {
      title: q.nextStepsTitle,
      steps: (q.nextSteps ?? []).map(({ id, title, text }) => ({ id, title, text })),
    },
    contactTitle: q.contactTitle,
  };
}
