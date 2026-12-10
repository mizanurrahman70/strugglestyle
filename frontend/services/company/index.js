// About page service. Reads data/company.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/company.js';

export const getAbout = cache(async () => ({
  title: local.aboutTitle,
  ceo: local.ceo,
  journey: local.journey,
  team: local.team,
  locations: local.locations,
  cta: local.aboutCta,
}));
