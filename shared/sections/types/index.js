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
import ceoMessage from './ceoMessage.js';
import contentRow from './contentRow.js';
import factoryGlance from './factoryGlance.js';
import journey from './journey.js';
import locations from './locations.js';
import lookbook from './lookbook.js';
import mfgIntro from './mfgIntro.js';
import newsGrid from './newsGrid.js';
import pageTitle from './pageTitle.js';
import partners from './partners.js';
import poCta from './poCta.js';
import productBuilder from './productBuilder.js';
import quoteRequest from './quoteRequest.js';
import relatedLooks from './relatedLooks.js';
import sustainabilityIntro from './sustainabilityIntro.js';
import team from './team.js';
import siteHeader from './siteHeader.js';
import siteFooter from './siteFooter.js';

// Section types, home first and then the other pages.
export const sectionTypes = [
  hero, proofStats, swatchStudio, processFlow, categories, certifications, brandsReach, latestNews, quoteBand,
  ceoMessage, contentRow, factoryGlance, journey, locations, lookbook, mfgIntro, newsGrid, pageTitle, partners, poCta, quoteRequest, sustainabilityIntro, team,
  productBuilder, relatedLooks,
  siteHeader, siteFooter,
];

export const registry = createRegistry(sectionTypes);
