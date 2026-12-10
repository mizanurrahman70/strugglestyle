// Site settings service. Reads data/settings.js, with the header and footer content from the CMS "settings" page laid over it.
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/settings.js';
import { loadPage } from '../cms/api.js';
import { applySiteContent } from './siteContent.js';

const getBaseSettings = cache(async () => local.siteSettings);

// The settings with the header and footer wording from the published "settings" page laid over them.
export const getSiteSettings = cache(async () => {
  const base = await getBaseSettings();
  const page = await loadPage('settings');
  return page ? applySiteContent(base, page.sections) : base;
});

// Title/description for a page key (home, products, about …). A null description falls back to the
// site default, as the legacy pages repeated it.
export const getPageSeo = cache(async (key) => {
  const page = local.pageSeo[key];
  if (!page) throw new Error(`Unknown page SEO key: ${key}`);
  const seo = page;
  const { seo: defaults } = await getSiteSettings();
  return { title: seo.title, description: seo.description ?? defaults.defaultDescription };
});
