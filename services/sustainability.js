// Sustainability page service. Strapi later: GET /api/sustainability-page?populate=deep.
import 'server-only';
import { cache } from 'react';
import { sustainabilityCta, sustainabilityIntro, sustainabilitySections } from '../data/sustainability.js';

export const getSustainability = cache(async () => ({
  intro: sustainabilityIntro,
  sections: sustainabilitySections,
  cta: sustainabilityCta,
}));
