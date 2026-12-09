// News service. Strapi: News Articles (newest first) and the News Page. Falls back to data/news.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/news.js';
import { toMedia } from '../../utils/media.js';
import { fetchStrapi, fromCms } from '../cms/strapi.js';
import { Q } from './queries.js';
import { normalizeArticles, normalizeNewsIntro, normalizeSingleArticle } from './normalizer.js';

const normalize = (s) => ({
  ...s,
  cardImage: toMedia(s.cardImage),
  homeImage: toMedia(s.homeImage),
  figure: { ...s.figure, image: toMedia(s.figure.image) },
});

// Newest first, as the legacy lists are ordered.
export const getStories = cache(async () =>
  fromCms(
    async () => normalizeArticles(await fetchStrapi(Q.articles, { tags: ['articles'] })),
    () => [...local.stories].sort((a, b) => b.date.localeCompare(a.date)).map(normalize),
  ),
);

// null for an unknown or unpublished slug (the route then responds 404).
export const getStory = cache(async (slug) =>
  fromCms(
    async () => normalizeSingleArticle(await fetchStrapi(Q.article(slug), { tags: ['articles'] })),
    () => {
      const story = local.stories.find((s) => s.slug === slug);
      return story ? normalize(story) : null;
    },
  ),
);

export const getNewsIntro = cache(async () =>
  fromCms(async () => normalizeNewsIntro(await fetchStrapi(Q.newsPage, { tags: ['news-page'] }), local), () => local.newsIntro),
);
