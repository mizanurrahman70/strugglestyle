// Quote page content service. Strapi later: GET /api/quote-page -> normalize to this shape.
// (The submission itself is services/quote.js, which the client form imports.)
import 'server-only';
import { cache } from 'react';
import { quotePage } from '../data/quote.js';

export const getQuotePage = cache(async () => quotePage);
