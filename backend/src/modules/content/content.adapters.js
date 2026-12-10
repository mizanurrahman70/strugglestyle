// How pages and collection entries plug into the shared draft and publish core.
import {
  collections as defaultCollections,
  entryChangeErrors,
  isPageKey,
  isValidSlug,
  productPageSections,
  productSlugOf,
  registry as defaultRegistry,
  validateProps,
} from '@strugglestyle/sections';
import { HttpError } from '#common/errors/http-error.js';
import { Entry } from '#modules/collections/entry.model.js';
import { Page } from '#modules/pages/page.model.js';
import { assertLinkedSectionsKept, loadLinkSources, pagesShowing, resolveLinks } from './links.js';
import { migrateSections, validateSections } from './sections.js';

/** Adapter for a page: ref is `{ key }`, the payload is its list of sections. */
export function pageAdapter({ registry = defaultRegistry, now = () => new Date() } = {}) {
  return {
    docType: 'page',
    Model: Page,
    label: 'Page',
    payloadKey: 'sections',
    filter: ({ key }) => ({ key }),
    shape: (doc) => ({ key: doc.key }),
    async validate(sections, { key }, { session, forPublish = false } = {}) {
      const sources = Array.isArray(sections) ? await loadLinkSources(sections, { session }) : undefined;
      return validateSections(registry, sections, key, { sources, requirePublished: forPublish });
    },
    read: (sections) => migrateSections(registry, sections),
    /** Sections sent by an editor that was opened before a type was upgraded are migrated before they are checked. */
    upgrade: (sections) => (Array.isArray(sections) ? migrateSections(registry, sections) : sections),
    /** Extra fields for the editor's draft read: the sections with linked content filled in from the source drafts. */
    async draftView(sections) {
      return { resolvedSections: await resolveLinks(registry, sections, { copy: 'draft' }) };
    },
    /** Sections other pages link to must stay, and stay original (not become links themselves). */
    beforeWrite: (sections, { key }) => assertLinkedSectionsKept(key, sections),
    /** The page itself, and every page that currently shows content from it. */
    tags: async ({ key }) => [`page:${key}`, ...(await pagesShowing(key)).map((page) => `page:${page}`)],
    /**
     * A page that has never been touched is created on first use (and only for known page keys): empty, or for a
     * product page, which exists for every product category, with the example builder (Denim's collections).
     */
    async ensure({ key }) {
      if (!isPageKey(key)) throw new HttpError(404, 'not_found', 'Page not found');
      const product = productSlugOf(key);
      if (product && !(await Entry.exists({ collection: 'categories', slug: product })))
        throw new HttpError(404, 'not_found', 'Page not found');
      const sections = product ? productPageSections(product) : [];
      try {
        await Page.collection.updateOne(
          { key },
          {
            $setOnInsert: {
              key,
              draft: { sections, rev: 1, updatedAt: now(), updatedBy: null },
              published: null,
              draftRefs: [],
              publishedRefs: [],
              mediaRefs: [],
            },
          },
          { upsert: true },
        );
      } catch (err) {
        if (err.code !== 11000) throw err; // another request created it at the same moment
      }
    },
  };
}

/** Adapter for a collection entry: ref is `{ collection, slug }`, the payload is its data. */
export function entryAdapter({ collections = defaultCollections } = {}) {
  const defOf = (name) => {
    const def = collections.get(name);
    if (!def) throw new HttpError(404, 'not_found', 'Collection not found');
    return def;
  };
  return {
    docType: 'entry',
    Model: Entry,
    label: 'Entry',
    payloadKey: 'data',
    defOf,
    filter: ({ collection, slug }) => ({ collection: defOf(collection).name, slug }),
    shape: (doc) => ({ collection: doc.collection, slug: doc.slug, order: doc.order }),
    validate(data, { collection, slug }) {
      const errors = [];
      if (!isValidSlug(slug)) errors.push({ path: 'slug', message: 'Use lowercase letters, digits and single hyphens' });
      const result = validateProps(defOf(collection), data);
      if (!result.success) errors.push(...result.errors);
      return errors;
    },
    read: (data) => data,
    tags: ({ collection, slug }) => [`collection:${collection}`, `entry:${collection}:${slug}`],
    entryChangeErrors,
  };
}
