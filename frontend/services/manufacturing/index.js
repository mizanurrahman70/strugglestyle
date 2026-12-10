// Manufacturing content service (also supplies the process section shown on Home). Reads data/manufacturing.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/manufacturing.js';

// Which page asks for the process matters for one thing: the step-8 photo (see data note).
export const getProcess = cache(async (which = 'home') => ({
  intro: local.processIntro,
  steps: local.processSteps.map((s) =>
    which === 'manufacturing' && local.manufacturingProcessImages[s.id]
      ? { ...s, image: { ...s.image, ...local.manufacturingProcessImages[s.id] } }
      : s,
  ),
}));

export const getMfgIntro = cache(async () => local.mfgIntro);
export const getFactories = cache(async () => ({ intro: local.glanceIntro, factories: local.factories }));
export const getPartners = cache(async () => ({ intro: local.partnersIntro, countries: local.partnerCountries, rows: local.partnerRows }));
export const getManufacturingCta = cache(async () => local.manufacturingCta);
