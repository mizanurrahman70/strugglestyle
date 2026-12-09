// REST queries for this content type: explicit populate, nothing over-fetched (design D6).
// Single types use the singular API name, collections the plural.
import { path } from '../cms/strapi.js';

const IMAGES = { cardImage: true, homeImage: true, figureImage: true };

export const Q = {
  newsPage: path('news-page', { populate: { seo: true, articleSeo: true, notFoundSeo: true, intro: true } }),
  articles: path('articles', { sort: 'date:desc', populate: IMAGES }, { collection: true }),
  article: (slug) => path('articles', { filters: { slug: { $eq: slug } }, populate: IMAGES }),
};
