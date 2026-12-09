// REST queries for this content type: explicit populate, nothing over-fetched (design D6).
// Single types use the singular API name, collections the plural.
import { path } from '../cms/strapi.js';

export const Q = {
  manufacturing: path('manufacturing-page', {
    populate: { seo: true, intro: true, mainImage: true, insetImage: true, locationLabel: true, qualityBadge: true, factoryFigures: { populate: '*' }, processIntro: true, partnersIntro: true, factoriesIntro: true, cta: true },
  }),
  steps: path('order-process-steps', { sort: 'order:asc', populate: { image: true, manufacturingImage: true, nodeImage: true } }, { collection: true }),
  partnerCountries: path('partner-countries', { sort: 'order:asc' }, { collection: true }),
  partners: path('partners', { sort: 'order:asc', populate: { logo: true, country: true } }, { collection: true }),
  factories: path('factories', { sort: 'order:asc', populate: { numbers: true, certLogos: { populate: '*' }, specs: true } }, { collection: true }),
};
