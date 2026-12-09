// REST queries for this content type: explicit populate, nothing over-fetched (design D6).
// Single types use the singular API name, collections the plural.
import { path } from '../cms/strapi.js';

export const Q = {
  home: path('home-page', {
    populate: { seo: true, heroSlides: { populate: '*' }, proofStats: true, categoriesIntro: true, swatchesIntro: true, brandsIntro: true, certificationsIntro: true, processIntro: true, latestIntro: true, quoteBand: true },
  }),
};
