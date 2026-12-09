// About page service. Strapi: About Page, Team Members, Offices. Falls back to data/company.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../data/company.js';
import { fetchStrapi, fromCms } from './strapi.js';
import { Q } from './queries.js';
import { normalizeAbout } from './normalizers/company.js';

export const getAbout = cache(async () =>
  fromCms(
    async () => {
      const [page, team, offices] = await Promise.all([
        fetchStrapi(Q.about, { tags: ['about-page'] }),
        fetchStrapi(Q.team, { tags: ['team-members'] }),
        fetchStrapi(Q.offices, { tags: ['offices'] }),
      ]);
      return normalizeAbout(page, team, offices, local);
    },
    () => ({ title: local.aboutTitle, ceo: local.ceo, journey: local.journey, team: local.team, locations: local.locations, cta: local.aboutCta }),
  ),
);
