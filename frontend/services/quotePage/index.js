// Quote page content service. Reads data/quote.js.
// (The submission itself is services/quote.js, which the client form imports.)
import 'server-only';
import { cache } from 'react';
import { quotePage } from '../../data/quote.js';

export const getQuotePage = cache(async () => quotePage);
