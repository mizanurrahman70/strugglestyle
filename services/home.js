// Home page content service. Strapi later: GET /api/home-page?populate=deep -> normalize.
import 'server-only';
import { cache } from 'react';
import { heroSlides, latestIntro, proofStats, quoteBand } from '../data/home.js';
import { toMedia } from '../utils/media.js';

export const getHeroSlides = cache(async () =>
  heroSlides.map((s) => ({ ...s, image: toMedia(s.image), mobileImage: toMedia(s.mobileImage) })),
);

export const getProofStats = cache(async () => proofStats);

export const getLatestIntro = cache(async () => latestIntro);

export const getQuoteBand = cache(async () => quoteBand);
