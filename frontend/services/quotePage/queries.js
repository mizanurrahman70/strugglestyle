// REST queries for this content type: explicit populate, nothing over-fetched (design D6).
// Single types use the singular API name, collections the plural.
import { path } from '../cms/strapi.js';

export const Q = {
  quote: path('quote-page', { populate: { seo: true, doneBack: true, nextSteps: true } }),
};
