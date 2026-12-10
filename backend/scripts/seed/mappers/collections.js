// Turns the site's current content (frontend/data) into collection entries: `{ slug, order, data }`, where `data`
// is exactly what the collection's registry definition accepts (fields are picked one by one, as in home.js).
import { slugify } from '@strugglestyle/sections';
import { blocksToHtml } from '../lib/html.js';
import { image } from '../lib/images.js';

export const COLLECTION_DATA_FILES = ['news', 'categories', 'certifications', 'brands', 'swatches', 'manufacturing', 'lookbook'];

const PHASES = { 1: 'preProduction', 2: 'production', 3: 'delivery' };

/** Entries get their position in the source list as `order`, starting at 1. */
const numbered = (items, toEntry) => items.map((item, i) => ({ ...toEntry(item), order: i + 1 }));

/** Slugs come from a name, so two names that slugify alike would collide: refuse instead of overwriting. */
function uniqueSlugs(collection, entries) {
  const seen = new Set();
  for (const { slug } of entries) {
    if (!slug) throw new Error(`[seed] ${collection}: an entry has no usable slug`);
    if (seen.has(slug)) throw new Error(`[seed] ${collection}: two entries have the slug "${slug}"`);
    seen.add(slug);
  }
  return entries;
}

const omitNull = (object) => Object.fromEntries(Object.entries(object).filter(([, value]) => value != null));

/** @param {Record<string, object>} data Result of loadData(COLLECTION_DATA_FILES + 'brands' markets). */
export function collectionEntries({ news, categories, certifications, brands, swatches, manufacturing, lookbook }) {
  const manufacturingImages = manufacturing.manufacturingProcessImages ?? {};
  return {
    news: uniqueSlugs(
      'news',
      numbered(news.stories, (s) => ({
        slug: s.slug,
        data: omitNull({
          title: s.title,
          tag: s.tag,
          date: s.date,
          dateLabel: s.dateLabel,
          teaser: s.teaser,
          lead: s.lead,
          cardImage: image(s.cardImage),
          figure: s.figure && { image: image(s.figure.image), caption: s.figure.caption },
          body: blocksToHtml(s.body),
        }),
      })),
    ),

    categories: uniqueSlugs(
      'categories',
      numbered(categories.categories, (c) => ({
        slug: c.slug,
        data: omitNull({
          name: c.name,
          summary: c.summary,
          image: image(c.image),
          productImage: image(c.productImage),
          gallery: (c.gallery ?? []).map((url) => ({ image: image({ url, alt: '' }) })),
          clip: c.clip && { url: image({ url: c.clip.url }).url, placeholder: Boolean(c.clip.placeholder) },
          holdIntro: Boolean(c.holdIntro),
        }),
      })),
    ),

    certifications: uniqueSlugs(
      'certifications',
      numbered(certifications.certifications, (c) => ({
        slug: slugify(c.name),
        data: {
          name: c.name,
          shortName: c.short,
          logo: image(c.logo),
          issuer: c.issuer,
          category: c.category,
          validUntil: c.validUntil,
          renewing: Boolean(c.renewing),
          colorMain: c.colors[0],
          colorAccent: c.colors[1],
        },
      })),
    ),

    brands: uniqueSlugs(
      'brands',
      numbered(brands.brands, (b) => ({ slug: slugify(b.name), data: { name: b.name, logo: image(b.logo), market: b.market } })),
    ),

    // "All markets" is a pill the site builds itself, not an entry the client edits.
    markets: uniqueSlugs(
      'markets',
      numbered(
        brands.markets.filter((m) => m.id !== 'all'),
        (m) => ({ slug: m.id, data: omitNull({ label: m.label, flags: [...m.flags], flagsTitle: m.flagsTitle }) }),
      ),
    ),

    fabrics: uniqueSlugs(
      'fabrics',
      numbered(swatches.swatches, (f) => ({
        slug: slugify(f.code),
        data: {
          code: f.code,
          name: f.name,
          category: f.category,
          composition: f.composition,
          gsm: f.gsm,
          build: f.build,
          stretch: f.stretch,
          weight: f.weight,
          hand: f.hand,
          uses: [...f.uses],
          colours: f.colors.map(([name, colour, backing]) => ({ name, colour, backing: backing ?? '' })),
        },
      })),
    ),

    looks: uniqueSlugs(
      'looks',
      numbered(lookbook.looks, (l) => ({
        slug: slugify(l.name),
        data: {
          name: l.name,
          category: l.category,
          code: l.code,
          image: image(l.image),
          pieces: l.pieces.map((p) => ({ swatch: image({ url: p.swatch, alt: '' }), name: p.name, detail: p.detail, moq: p.moq })),
        },
      })),
    ),

    processSteps: uniqueSlugs(
      'processSteps',
      manufacturing.processSteps.map((s) => ({
        slug: `step-${s.id}`,
        order: s.id,
        data: omitNull({
          phase: PHASES[s.phase],
          title: s.title,
          rail: s.rail,
          text: s.text,
          caption: s.caption,
          image: image(s.image),
          // Home shows `image`; the Manufacturing page shows this one when there is one (step 8 only).
          manufacturingImage: image(manufacturingImages[s.id] && { alt: s.image.alt, ...manufacturingImages[s.id] }),
          does: [...s.does],
          you: { label: s.you.label, text: s.you.text },
          node: {
            terminal: Boolean(s.node.terminal),
            image: s.node.image ? image({ url: s.node.image }) : undefined,
            number: s.node.number,
            title: s.node.title,
            subtitle: s.node.subtitle,
          },
        }),
      })),
    ),
  };
}
