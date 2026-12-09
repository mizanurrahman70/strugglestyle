'use strict';
const { media, seo, UID, single, entry } = require('../lib/markers');

// Strapi's Blocks validator wants every text node to carry type: 'text'. The site's local data
// leaves it out, so add it here (the normalizer drops it again).
const toBlocks = (blocks) =>
  blocks.map((b) => ({ ...b, children: b.children.map((c) => ({ type: 'text', ...c })) }));

function mapNews({ news, settings }) {
  const out = news.stories.map((s) =>
    entry(UID.article, 'slug', {
      title: s.title,
      slug: s.slug,
      tag: s.tag,
      date: s.date,
      dateLabel: s.dateLabel,
      teaser: s.teaser,
      lead: s.lead,
      cardImage: media(s.cardImage.url, s.cardImage.alt),
      homeImage: media(s.homeImage?.url, s.homeImage?.alt),
      figureImage: media(s.figure.image.url, s.figure.image.alt),
      figureCaption: s.figure.caption,
      body: toBlocks(s.body),
    }),
  );
  const i = news.newsIntro;
  out.push(
    single(UID.newsPage, {
      seo: seo(settings.pageSeo.news),
      articleSeo: seo(settings.pageSeo.article),
      notFoundSeo: seo(settings.pageSeo.notFound),
      intro: { title: i.title, lead: i.lead },
      readMoreLabel: i.readMore,
      backLabel: i.backLabel,
      notFoundTitle: i.notFound.title,
      notFoundText: i.notFound.text,
    }),
  );
  return out;
}

module.exports = { mapNews };
