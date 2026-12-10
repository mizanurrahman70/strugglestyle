// Site settings service (spec: content-data-layer). Strapi: Site Settings + Offices, per-page SEO from each page's
// single type. Products SEO keys stay local. Falls back to data/settings.js (see fromCms).
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/settings.js';
import { fetchStrapi, fromCms, path } from '../cms/strapi.js';
import { Q } from './queries.js';
import { loadPage } from '../cms/api.js';
import { applySiteContent } from './siteContent.js';
import { OFFICES } from '../cms/queries.js';
import { PAGE_SEO_SOURCES, normalizePageSeo, normalizeSettings } from './normalizer.js';

const getBaseSettings = cache(async () =>
  fromCms(
    async () => {
      const [site, offices] = await Promise.all([
        fetchStrapi(Q.site, { tags: ['site-setting'] }),
        fetchStrapi(OFFICES, { tags: ['offices'] }),
      ]);
      return normalizeSettings(site, offices, local);
    },
    () => local.siteSettings,
  ),
);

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
  const source = PAGE_SEO_SOURCES[key];
  const seo = source
    ? await fromCms(
        async () => normalizePageSeo(await fetchStrapi(path(source[0], { populate: { [source[1]]: true } }), { tags: [source[0]] }), source[1]),
        () => page,
      )
    : page;
  const { seo: defaults } = await getSiteSettings();
  return { title: seo.title, description: seo.description ?? defaults.defaultDescription };
});
