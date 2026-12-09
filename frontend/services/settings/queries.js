// REST queries for this content type: explicit populate, nothing over-fetched (design D6).
// Single types use the singular API name, collections the plural.
import { path } from '../cms/strapi.js';

export const Q = {
  site: path('site-setting', { populate: { logoOnDark: true, logoOnLight: true, social: true, nav: true, headerCta: true, infoLinks: true } }),
};
