import { media, one, rows } from '../cms/normalize.js';

// Strapi's Blocks validator wants type:'text' on text nodes; the site's local shape omits it.
const blocks = (body) =>
  (body ?? []).map((b) => ({
    ...b,
    children: (b.children ?? []).map(({ type, ...c }) => (type === 'text' ? c : { type, ...c })),
  }));

export const normalizeArticle = (s) => ({
  id: s.id,
  slug: s.slug,
  tag: s.tag,
  date: s.date,
  dateLabel: s.dateLabel,
  title: s.title,
  teaser: s.teaser,
  lead: s.lead,
  cardImage: media(s.cardImage),
  homeImage: s.homeImage ? media(s.homeImage, '') : null,
  figure: { image: media(s.figureImage), caption: s.figureCaption },
  body: blocks(s.body),
});

export const normalizeArticles = (res) => rows(res).map(normalizeArticle);

// Filtered by slug: null when there is no published match.
export const normalizeSingleArticle = (res) => (rows(res)[0] ? normalizeArticle(rows(res)[0]) : null);

export function normalizeNewsIntro(res, local) {
  const p = one(res);
  return {
    ...local.newsIntro,
    title: p.intro.title,
    lead: p.intro.lead,
    readMore: p.readMoreLabel,
    backLabel: p.backLabel,
    notFound: { title: p.notFoundTitle, text: p.notFoundText },
  };
}
