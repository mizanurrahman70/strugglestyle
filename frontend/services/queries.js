// REST queries for each content type (design D6): explicit populate, nothing over-fetched.
// Single types use the singular API name, collections the plural. Tags drive revalidation (design D7).
import { path } from './strapi.js';

const seo = { seo: true };

export const Q = {
  site: path('site-setting', { populate: { logoOnDark: true, logoOnLight: true, social: true, nav: true, headerCta: true, infoLinks: true } }),
  offices: path('offices', { sort: 'order:asc' }, { collection: true }),
  home: path('home-page', {
    populate: { ...seo, heroSlides: { populate: '*' }, proofStats: true, categoriesIntro: true, swatchesIntro: true, brandsIntro: true, certificationsIntro: true, processIntro: true, latestIntro: true, quoteBand: true },
  }),
  manufacturing: path('manufacturing-page', {
    populate: { ...seo, intro: true, mainImage: true, insetImage: true, locationLabel: true, qualityBadge: true, factoryFigures: { populate: '*' }, processIntro: true, partnersIntro: true, factoriesIntro: true, cta: true },
  }),
  sustainability: path('sustainability-page', { populate: { ...seo, focusLinks: true, sections: { populate: '*' }, cta: true } }),
  about: path('about-page', {
    populate: { ...seo, title: true, ceoPhoto: true, ceoFacts: true, letter: true, journeyTitle: true, journeySteps: true, journeyPrimary: true, journeySecondary: true, journeyImage: true, journeyBadge: true, teamIntro: true, teamLink: true, locationsIntro: true, cta: true },
  }),
  newsPage: path('news-page', { populate: { ...seo, articleSeo: true, notFoundSeo: true, intro: true } }),
  quote: path('quote-page', { populate: { ...seo, doneBack: true, nextSteps: true } }),
  markets: path('markets', { sort: 'order:asc' }, { collection: true }),
  brands: path('brands', { sort: 'order:asc', populate: { logo: true, market: true } }, { collection: true }),
  categories: path('categories', { sort: 'order:asc', populate: { image: true, gallery: true, clip: true } }, { collection: true }),
  certifications: path('certifications', { sort: 'order:asc', populate: { logo: true } }, { collection: true }),
  fabrics: path('fabrics', { sort: 'order:asc', populate: { colours: true } }, { collection: true }),
  steps: path('order-process-steps', { sort: 'order:asc', populate: { image: true, manufacturingImage: true, nodeImage: true } }, { collection: true }),
  partnerCountries: path('partner-countries', { sort: 'order:asc' }, { collection: true }),
  partners: path('partners', { sort: 'order:asc', populate: { logo: true, country: true } }, { collection: true }),
  factories: path('factories', { sort: 'order:asc', populate: { numbers: true, certLogos: { populate: '*' }, specs: true } }, { collection: true }),
  team: path('team-members', { sort: 'order:asc', populate: { photo: true } }, { collection: true }),
  articles: path('articles', { sort: 'date:desc', populate: { cardImage: true, homeImage: true, figureImage: true } }, { collection: true }),
  article: (slug) => path('articles', { filters: { slug: { $eq: slug } }, populate: { cardImage: true, homeImage: true, figureImage: true } }),
};
