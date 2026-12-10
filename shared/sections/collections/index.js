// Every registered collection. Add a collection here and in backend/scripts/seed (the data mapper).
import { createRegistry } from '../src/registry.js';
import brands from './brands.js';
import categories from './categories.js';
import certifications from './certifications.js';
import fabrics from './fabrics.js';
import looks from './looks.js';
import markets from './markets.js';
import news from './news.js';
import processSteps from './processSteps.js';

// Collections used by the home page.
export const collectionTypes = [news, categories, certifications, brands, markets, fabrics, processSteps, looks];

export const collections = createRegistry(collectionTypes, 'name');
