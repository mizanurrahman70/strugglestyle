// About page service. Strapi later: GET /api/about-page?populate=deep, /api/team-members, /api/offices.
import 'server-only';
import { cache } from 'react';
import { aboutCta, aboutTitle, ceo, journey, locations, team } from '../data/company.js';

export const getAbout = cache(async () => ({ title: aboutTitle, ceo, journey, team, locations, cta: aboutCta }));
