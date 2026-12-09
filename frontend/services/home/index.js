// Home page content service. Strapi: Home Page single type. Falls back to data/home.js (see fromCms).
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/home.js';
import { toMedia } from '../../utils/media.js';
import { fetchStrapi, fromCms } from '../cms/strapi.js';
import { Q } from './queries.js';
import { normalizeHome } from './normalizer.js';

export const homeFromCms = cache(async () => normalizeHome(await fetchStrapi(Q.home, { tags: ['home-page'] })));
const pick = (field, localFn) => fromCms(async () => (await homeFromCms())[field], localFn);

export const getHeroSlides = cache(async () =>
  pick('heroSlides', () => local.heroSlides.map((s) => ({ ...s, image: toMedia(s.image), mobileImage: toMedia(s.mobileImage) }))),
);
export const getProofStats = cache(async () => pick('proofStats', () => local.proofStats));
export const getLatestIntro = cache(async () => pick('latestIntro', () => local.latestIntro));
export const getQuoteBand = cache(async () => pick('quoteBand', () => local.quoteBand));
