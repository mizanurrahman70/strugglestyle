// Sustainability page service. Strapi: Sustainability Page. Falls back to data/sustainability.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../data/sustainability.js';
import { fetchStrapi, fromCms } from './strapi.js';
import { Q } from './queries.js';
import { normalizeSustainability } from './normalizers/sustainability.js';

export const getSustainability = cache(async () =>
  fromCms(
    async () => normalizeSustainability(await fetchStrapi(Q.sustainability, { tags: ['sustainability-page'] }), local),
    () => ({ intro: local.sustainabilityIntro, sections: local.sustainabilitySections, cta: local.sustainabilityCta }),
  ),
);
