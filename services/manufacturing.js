// Manufacturing content service (also supplies the process section shown on Home).
// Strapi later: /api/manufacturing-page?populate=deep, /api/process-steps, /api/partners.
import 'server-only';
import { cache } from 'react';
import {
  factories,
  glanceIntro,
  manufacturingCta,
  manufacturingProcessImages,
  mfgIntro,
  partnerCountries,
  partnerRows,
  partnersIntro,
  processIntro,
  processSteps,
} from '../data/manufacturing.js';

// Which page asks for the process matters for one thing: the step-8 photo (see data note).
export const getProcess = cache(async (page = 'home') => ({
  intro: processIntro,
  steps: processSteps.map((s) =>
    page === 'manufacturing' && manufacturingProcessImages[s.id]
      ? { ...s, image: { ...s.image, ...manufacturingProcessImages[s.id] } }
      : s,
  ),
}));

export const getMfgIntro = cache(async () => mfgIntro);
export const getFactories = cache(async () => ({ intro: glanceIntro, factories }));
export const getPartners = cache(async () => ({
  intro: partnersIntro,
  countries: partnerCountries,
  rows: partnerRows,
}));
export const getManufacturingCta = cache(async () => manufacturingCta);
