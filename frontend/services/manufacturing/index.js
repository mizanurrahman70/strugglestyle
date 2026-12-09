// Manufacturing content service (also supplies the process section shown on Home).
// Strapi: Manufacturing Page, Order Process Steps, Partners, Partner Countries, Factories. Falls back to data/manufacturing.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/manufacturing.js';
import { fetchStrapi, fromCms } from '../cms/strapi.js';
import { Q } from './queries.js';
import { homeFromCms } from '../home/index.js';
import {
  normalizeFactories,
  normalizeManufacturingPage,
  normalizePartnerCountries,
  normalizePartnerRows,
  normalizeSteps,
} from './normalizer.js';

const get = (query, tag) => fetchStrapi(query, { tags: [tag] });
const page = cache(async () => normalizeManufacturingPage(await get(Q.manufacturing, 'manufacturing-page'), local));

// Which page asks for the process matters for one thing: the step-8 photo (see data note).
export const getProcess = cache(async (which = 'home') =>
  fromCms(
    async () => {
      const [steps, intro] = await Promise.all([
        get(Q.steps, 'order-process-steps'),
        which === 'home' ? homeFromCms().then((h) => ({ ...local.processIntro, ...h.processIntro })) : page().then((p) => p.processIntro),
      ]);
      return { intro, steps: normalizeSteps(steps, which) };
    },
    () => ({
      intro: local.processIntro,
      steps: local.processSteps.map((s) =>
        which === 'manufacturing' && local.manufacturingProcessImages[s.id]
          ? { ...s, image: { ...s.image, ...local.manufacturingProcessImages[s.id] } }
          : s,
      ),
    }),
  ),
);

export const getMfgIntro = cache(async () => fromCms(async () => (await page()).mfgIntro, () => local.mfgIntro));
export const getFactories = cache(async () =>
  fromCms(
    async () => ({ intro: (await page()).glanceIntro, factories: normalizeFactories(await get(Q.factories, 'factories')) }),
    () => ({ intro: local.glanceIntro, factories: local.factories }),
  ),
);
export const getPartners = cache(async () =>
  fromCms(
    async () => {
      const [p, countries, partners] = await Promise.all([
        page(),
        get(Q.partnerCountries, 'partner-countries'),
        get(Q.partners, 'partners'),
      ]);
      return {
        intro: p.partnersIntro,
        countries: normalizePartnerCountries(countries, local.partnerCountries[0]),
        rows: normalizePartnerRows(partners, local.partnerRows),
      };
    },
    () => ({ intro: local.partnersIntro, countries: local.partnerCountries, rows: local.partnerRows }),
  ),
);
export const getManufacturingCta = cache(async () => fromCms(async () => (await page()).cta, () => local.manufacturingCta));
