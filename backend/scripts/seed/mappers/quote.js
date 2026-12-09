'use strict';
const { seo, lines, link, single, UID } = require('../lib/markers');

function mapQuote({ quote: { quotePage: q }, settings }) {
  return [
    single(UID.quotePage, {
      seo: seo(settings.pageSeo.quote),
      eyebrow: q.head.eyebrow,
      title: q.head.title,
      lead: q.head.lead,
      categories: lines(q.categories),
      shippingOptions: lines(q.shippingOptions),
      countries: lines(q.countries),
      consent: q.consent,
      submitLabel: q.submit.label,
      submitNote: q.submit.note,
      doneTitle: q.done.title,
      // `before` ends with "...Email us at " and the site appends the address.
      doneText: q.done.before,
      doneBack: link(q.done.back),
      selectionTitle: q.selection.title,
      selectionBadge: q.selection.badge,
      nextStepsTitle: q.nextSteps.title,
      nextSteps: q.nextSteps.steps.map(({ title, text }) => ({ title, text })),
      contactTitle: q.contactTitle,
    }),
  ];
}

module.exports = { mapQuote };
