// News service. Reads data/news.js (the live News page and its stories come from the CMS API through sections).
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/news.js';
import { toMedia } from '../../utils/media.js';

const normalize = (s) => ({
  ...s,
  cardImage: toMedia(s.cardImage),
  homeImage: toMedia(s.homeImage),
  figure: { ...s.figure, image: toMedia(s.figure.image) },
});

// Newest first, as the legacy lists are ordered.
export const getStories = cache(async () => [...local.stories].sort((a, b) => b.date.localeCompare(a.date)).map(normalize));

// null for an unknown slug (the route then responds 404).
export const getStory = cache(async (slug) => {
  const story = local.stories.find((s) => s.slug === slug);
  return story ? normalize(story) : null;
});

export const getNewsIntro = cache(async () => local.newsIntro);
