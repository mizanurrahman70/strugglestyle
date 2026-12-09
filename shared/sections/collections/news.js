import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';

// News stories. `body` is HTML; `dateLabel` is the date as printed on the card ("12 Oct 2026").
export default defineCollection({
  name: 'news',
  label: 'News stories',
  itemLabel: 'title',
  sort: { by: 'date', dir: 'desc' },
  fields: {
    title: f.text({ label: 'Title', required: true, max: 160 }),
    tag: f.text({ label: 'Tag', required: true, max: 40 }),
    date: f.text({
      label: 'Date',
      help: 'Year-month-day, for example 2026-10-12. Stories are listed newest first.',
      required: true,
      max: 10,
      pattern: /^\d{4}-\d{2}-\d{2}$/,
      patternMessage: 'Use the format YYYY-MM-DD',
    }),
    dateLabel: f.text({ label: 'Date as shown', help: 'For example "12 Oct 2026". Leave empty to format the date automatically.', max: 30 }),
    teaser: f.textarea({ label: 'Card text', required: true, max: 300 }),
    lead: f.textarea({ label: 'Opening paragraph', required: true, max: 600 }),
    cardImage: f.image({ label: 'Card image', required: true }),
    homeImage: f.image({ label: 'Home page image', help: 'Optional. Defaults to the card image.' }),
    figure: f.group({
      label: 'Picture inside the article',
      fields: {
        image: f.image({ label: 'Image', required: true }),
        caption: f.text({ label: 'Caption', required: true, max: 200 }),
      },
    }),
    body: f.rich({ label: 'Article', required: true }),
  },
  defaults: () => ({ tag: 'News', date: '2026-01-01' }),
});
