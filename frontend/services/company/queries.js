// REST queries for this content type: explicit populate, nothing over-fetched (design D6).
// Single types use the singular API name, collections the plural.
import { path } from '../cms/strapi.js';

export const Q = {
  about: path('about-page', {
    populate: { seo: true, title: true, ceoPhoto: true, ceoFacts: true, letter: true, journeyTitle: true, journeySteps: true, journeyPrimary: true, journeySecondary: true, journeyImage: true, journeyBadge: true, teamIntro: true, teamLink: true, locationsIntro: true, cta: true },
  }),
  team: path('team-members', { sort: 'order:asc', populate: { photo: true } }, { collection: true }),
};
