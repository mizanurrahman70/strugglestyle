import { defineCollection } from '../src/collection.js';
import { f } from '../src/fields.js';

// Brands shown in the logo marquee. `market` is the code of a market (see the markets collection).
export default defineCollection({
  name: 'brands',
  label: 'Brands',
  itemLabel: 'name',
  fields: {
    name: f.text({ label: 'Name', required: true, max: 80 }),
    logo: f.image({ label: 'Logo', required: true }),
    market: f.text({
      label: 'Market code',
      help: 'The code of the market the brand belongs to, for example us, ca, eu.',
      required: true,
      max: 8,
      pattern: /^[a-z]{2,8}$/,
      patternMessage: 'Use the market code in lowercase, for example eu',
    }),
  },
  defaults: () => ({ market: 'eu' }),
});
