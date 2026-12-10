// Reads of published content for the website (spec: page-content-store, "Public read API returns published
// content only"). These functions never return a draft, an id or who published, and they answer with the same
// 404 whether a page does not exist or has never been published, so a visitor cannot tell the two apart.
import { collections, isPageKey, isValidSlug, registry } from '@strugglestyle/sections';
import { HttpError } from '#common/errors/http-error.js';
import { Entry } from '#modules/collections/entry.model.js';
import { Page } from '#modules/pages/page.model.js';
import { resolveLinks } from './links.js';
import { migrateSections } from './sections.js';

const notFound = (what) => new HttpError(404, 'not_found', `${what} not found`);

/** The most entries one collection read returns. Collections hold dozens of entries, so this is a safety net. */
export const MAX_ENTRIES = 500;

/** @returns {Promise<{ key: string, sections: object[], publishedAt: Date }>} */
export async function getPublishedPage(key) {
  if (!isPageKey(key)) throw notFound('Page');
  const page = await Page.findOne({ key, published: { $ne: null } }, { key: 1, published: 1 }).lean();
  if (!page) throw notFound('Page');
  // Content saved under an older version of a section type is upgraded as it is read (spec: section-registry), and
  // sections that link to another page get that page's published content (spec: page-content-store).
  const sections = await resolveLinks(registry, migrateSections(registry, page.published.sections), { copy: 'published' });
  return { key: page.key, sections, publishedAt: page.published.publishedAt };
}

const publicEntry = (entry) => ({
  slug: entry.slug,
  order: entry.order,
  data: entry.published.data,
  publishedAt: entry.published.publishedAt,
});

/** The sort a collection read uses: by a data field when the collection says so, otherwise the manual order. */
function sortFor(def) {
  if (!def.sort) return { order: 1, slug: 1 };
  return { [`published.data.${def.sort.by}`]: def.sort.dir === 'desc' ? -1 : 1, order: 1, slug: 1 };
}

/** @returns {Promise<{ collection: string, entries: object[] }>} */
export async function listPublishedEntries(name) {
  const def = collections.get(name);
  if (!def) throw notFound('Collection');
  const entries = await Entry.find({ collection: def.name, published: { $ne: null } }, { slug: 1, order: 1, published: 1 })
    .sort(sortFor(def))
    .limit(MAX_ENTRIES)
    .lean();
  return { collection: def.name, entries: entries.map(publicEntry) };
}

/** @returns {Promise<{ collection: string } & ReturnType<typeof publicEntry>>} */
export async function getPublishedEntry(name, slug) {
  const def = collections.get(name);
  if (!def) throw notFound('Collection');
  if (!isValidSlug(slug)) throw notFound('Entry');
  const entry = await Entry.findOne({ collection: def.name, slug, published: { $ne: null } }, { slug: 1, order: 1, published: 1 }).lean();
  if (!entry) throw notFound('Entry');
  return { collection: def.name, ...publicEntry(entry) };
}
