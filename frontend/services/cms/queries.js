// Queries shared by more than one domain.
import { path } from './strapi.js';

// Offices feed both the footer (settings) and the About map (company).
export const OFFICES = path('offices', { sort: 'order:asc' }, { collection: true });
