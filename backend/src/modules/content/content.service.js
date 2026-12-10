// The content service the HTTP routes call (mounted in task 3.6 behind admin authentication).
// It validates against the registries, keeps drafts and published copies apart, and refreshes the website on publish.
import {
  collections as defaultCollections,
  defaultEntry,
  isValidSlug,
  productPageKey,
  registry as defaultRegistry,
} from '@strugglestyle/sections';
import { HttpError } from '#common/errors/http-error.js';
import { Entry } from '#modules/collections/entry.model.js';
import { Page } from '#modules/pages/page.model.js';
import { Version } from './version.model.js';
import { entryAdapter, pageAdapter } from './content.adapters.js';
import { createCore, validationFailed } from './content.core.js';

/**
 * @param {object} [options]
 * @param {(tags: string[]) => Promise<boolean>} [options.revalidate] Tells the website to refresh these cache tags.
 */
export function createContentService({
  registry = defaultRegistry,
  collections = defaultCollections,
  revalidate,
  now = () => new Date(),
} = {}) {
  const core = createCore({ revalidate, now });
  const pages = pageAdapter({ registry, now });
  const entries = entryAdapter({ collections });

  return {
    pages: {
      getDraft: (key) => core.getDraft(pages, { key }),
      saveDraft: (key, { sections, baseRev }, { userId } = {}) => core.saveDraft(pages, { key }, sections, { baseRev, userId }),
      publish: (key, { userId } = {}) => core.publish(pages, { key }, { userId }),
      discard: (key, { userId } = {}) => core.discard(pages, { key }, { userId }),
      versions: (key) => core.versions(pages, { key }),
      restore: (key, versionId, { userId } = {}) => core.restore(pages, { key }, versionId, { userId }),
    },

    entries: {
      /** Drafts of every entry in a collection, for the editor's "Manage items" list. */
      async list(collection) {
        const def = entries.defOf(collection);
        const docs = await Entry.find({ collection: def.name }, { slug: 1, order: 1, draft: 1, published: 1 })
          .sort({ order: 1, slug: 1 })
          .lean();
        return docs.map((doc) => ({
          slug: doc.slug,
          order: doc.order,
          title: doc.draft.data?.[def.itemLabel] ?? doc.slug,
          ...core.summary(entries, doc),
        }));
      },
      getDraft: (collection, slug) => core.getDraft(entries, { collection, slug }),

      /** Adds an entry with a draft only. Refused for collections whose entries are fixed. */
      async create(collection, { slug, data }, { userId } = {}) {
        const def = entries.defOf(collection);
        if (!def.canCreate) throw new HttpError(405, 'not_allowed', `${def.label} cannot be added to`);
        data ??= defaultEntry(def);
        if (!slug) {
          // Next free "<title>" slug: new-step, new-step-2, ...
          const base =
            String(data[def.itemLabel] ?? def.name)
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-+|-+$/g, '')
              .slice(0, 40) || def.name;
          const taken = new Set((await Entry.find({ collection: def.name }, { slug: 1 }).lean()).map((d) => d.slug));
          slug = base;
          for (let n = 2; taken.has(slug); n += 1) slug = `${base}-${n}`;
        }
        const errors = entries.validate(data, { collection: def.name, slug });
        if (errors.length) throw validationFailed(errors);
        const last = await Entry.findOne({ collection: def.name }, { order: 1 }).sort({ order: -1 }).lean();
        try {
          await Entry.create({
            collection: def.name,
            slug,
            order: (last?.order ?? 0) + 1,
            draft: { data, updatedAt: now(), updatedBy: userId ?? null },
          });
        } catch (err) {
          if (err.code === 11000) throw new HttpError(409, 'slug_taken', `The slug "${slug}" is already used in ${def.label}`, { slug });
          throw err;
        }
        // A product category comes with its product page, starting from the example builder.
        if (def.name === 'categories') await pages.ensure({ key: productPageKey(slug) });
        return core.getDraft(entries, { collection: def.name, slug });
      },

      /**
       * Saves an entry's draft. `newSlug` renames it, which collections with a locked slug refuse (the site's code
       * depends on those slugs) and which is refused when another entry already has that slug.
       */
      async saveDraft(collection, slug, { data, baseRev, newSlug }, { userId } = {}) {
        const def = entries.defOf(collection);
        const renaming = newSlug !== undefined && newSlug !== slug;
        if (renaming) {
          const errors = entries.entryChangeErrors(def, { slug }, { slug: newSlug });
          if (!errors.length && !isValidSlug(newSlug))
            errors.push({ path: 'slug', message: 'Use lowercase letters, digits and single hyphens' });
          if (errors.length) throw validationFailed(errors);
        }
        try {
          return await core.saveDraft(entries, { collection, slug }, data, { baseRev, userId, extra: renaming ? { slug: newSlug } : {} });
        } catch (err) {
          if (err.code === 11000)
            throw new HttpError(409, 'slug_taken', `The slug "${newSlug}" is already used in ${def.label}`, { slug: newSlug });
          throw err;
        }
      },
      publish: (collection, slug, { userId } = {}) => core.publish(entries, { collection, slug }, { userId }),
      discard: (collection, slug, { userId } = {}) => core.discard(entries, { collection, slug }, { userId }),
      versions: (collection, slug) => core.versions(entries, { collection, slug }),
      restore: (collection, slug, versionId, { userId } = {}) => core.restore(entries, { collection, slug }, versionId, { userId }),

      /** Removes an entry and its history, then refreshes the website if it was live. */
      async delete(collection, slug) {
        const def = entries.defOf(collection);
        if (!def.canDelete) throw new HttpError(405, 'not_allowed', `${def.label} cannot be removed`);
        if (def.min > 0 && (await Entry.countDocuments({ collection: def.name })) <= def.min) {
          throw new HttpError(409, 'too_few', `${def.label} needs at least ${def.min} items`);
        }
        const doc = await core.findDoc(entries, { collection, slug });
        await Version.deleteMany({ docType: 'entry', docId: doc._id });
        await Entry.deleteOne({ _id: doc._id });
        // A product category takes its product page with it.
        const page =
          def.name === 'categories' ? await Page.findOneAndDelete({ key: productPageKey(slug) }, { projection: { _id: 1 } }).lean() : null;
        if (page) await Version.deleteMany({ docType: 'page', docId: page._id });
        const tags = [...entries.tags({ collection: def.name, slug }), ...(page ? [`page:${productPageKey(slug)}`] : [])];
        const revalidated = doc.published || page ? await (revalidate?.(tags) ?? true) : true;
        return { deleted: true, revalidated };
      },
    },
  };
}
