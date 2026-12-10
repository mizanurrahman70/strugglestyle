// Home page content service. Reads data/home.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/home.js';
import { toMedia } from '../../utils/media.js';

export const getHeroSlides = cache(async () => local.heroSlides.map((s) => ({ ...s, image: toMedia(s.image), mobileImage: toMedia(s.mobileImage) })));
export const getProofStats = cache(async () => local.proofStats);
export const getLatestIntro = cache(async () => local.latestIntro);
export const getQuoteBand = cache(async () => local.quoteBand);
