// Every registered section type. To add one: create types/<name>.js, list it here, and add the website component
// (frontend/components/sections/registry.js). No server or editor code changes (design D3).
import { createRegistry } from '../src/registry.js';
import brandsReach from './brandsReach.js';
import categories from './categories.js';
import certifications from './certifications.js';
import hero from './hero.js';
import latestNews from './latestNews.js';
import processFlow from './processFlow.js';
import proofStats from './proofStats.js';
import quoteBand from './quoteBand.js';
import swatchStudio from './swatchStudio.js';

// Home page sections, in page order.
export const sectionTypes = [hero, proofStats, swatchStudio, processFlow, categories, certifications, brandsReach, latestNews, quoteBand];

export const registry = createRegistry(sectionTypes);
