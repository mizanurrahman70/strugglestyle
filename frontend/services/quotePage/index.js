// Quote page content service. Strapi: Quote Page. Falls back to data/quote.js.
// (The submission itself is services/quote.js, which the client form imports.)
import 'server-only';
import { cache } from 'react';
import { quotePage } from '../../data/quote.js';
import { fetchStrapi, fromCms } from '../cms/strapi.js';
import { Q } from './queries.js';
import { normalizeQuotePage } from './normalizer.js';

export const getQuotePage = cache(async () =>
  fromCms(async () => normalizeQuotePage(await fetchStrapi(Q.quote, { tags: ['quote-page'] })), () => quotePage),
);
