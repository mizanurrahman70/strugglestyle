// Site settings service (spec: content-data-layer, "Single place for site settings").
// Strapi later: GET /api/site-setting?populate=* -> normalize to this shape.
import 'server-only';
import { cache } from 'react';
import { pageSeo, siteSettings } from '../data/settings.js';

export const getSiteSettings = cache(async () => siteSettings);

// Title/description for a page key (home, products, about …). A null description falls back to the
// site default, as the legacy pages repeated it.
export const getPageSeo = cache(async (key) => {
  const page = pageSeo[key];
  if (!page) throw new Error(`Unknown page SEO key: ${key}`);
  return { title: page.title, description: page.description ?? siteSettings.seo.defaultDescription };
});
