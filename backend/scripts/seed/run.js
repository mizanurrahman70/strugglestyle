// Seeds every page and everything it shows from the site's current content (frontend/data).
// Safe to run again: pages and entries that already exist are left alone (the client may have edited them),
// unless `reset` is set, which writes the seed content over them. Everything goes through the content service,
// so what is stored has passed registry validation and has a version record.
import { collections, registry, validateProps } from '@strugglestyle/sections';
import { Entry } from '#modules/collections/entry.model.js';
import { Page } from '#modules/pages/page.model.js';
import { createContentService } from '#modules/content/content.service.js';
import { createMediaStore } from '../../src/services/media/store.js';
import { createMediaLinker } from './lib/link-media.js';
import { collectionEntries, COLLECTION_DATA_FILES } from './mappers/collections.js';
import { HOME_DATA_FILES } from './mappers/home.js';
import { OTHER_DATA_FILES } from './mappers/others.js';
import { pageSections, SEED_PAGE_ORDER } from './mappers/pages.js';

export const SEED_DATA_FILES = [...new Set([...HOME_DATA_FILES, ...OTHER_DATA_FILES, ...COLLECTION_DATA_FILES])];

const validationFailure = (err) => err.status === 422 && err.details?.errors;

/**
 * @param {object} options
 * @param {Record<string, object>} options.data Result of loadData(SEED_DATA_FILES).
 * @param {{ put: Function, urlFor: Function }} options.storage
 * @param {(path: string) => Promise<Buffer>} options.read Reads a file of frontend/public.
 * @param {boolean} [options.reset] Overwrite content that already exists.
 */
export async function runSeed({ data, storage, read, reset = false, log = () => {} }) {
  const content = createContentService({ now: () => new Date() });
  const linker = createMediaLinker({ store: createMediaStore({ storage }), read });
  const report = {
    entries: { created: 0, reset: 0, kept: 0 },
    pages: { created: [], reset: [], kept: [] },
    failed: [],
    media: linker.report,
  };
  const fail = (where, errors) => {
    report.failed.push({ where, errors });
    log(`  ! ${where} has invalid content and was not published: ${errors.map((e) => `${e.path}: ${e.message}`).join('; ')}`);
  };

  // 1. Collection entries.
  const entries = collectionEntries(data);
  for (const def of collections.all()) {
    for (const entry of entries[def.name]) {
      const where = `${def.name}/${entry.slug}`;
      const existing = await Entry.findOne({ collection: def.name, slug: entry.slug }, { draft: 1, published: 1 }).lean();
      if (existing?.published && !reset) {
        report.entries.kept += 1;
        continue;
      }
      const linked = await linker.linkAll(def.fields, entry.data, where);
      const checked = validateProps(def, linked);
      if (!checked.success) {
        fail(where, checked.errors);
        continue;
      }
      if (!existing) {
        await Entry.create({ collection: def.name, slug: entry.slug, order: entry.order, draft: { data: linked, updatedAt: new Date() } });
      } else {
        await content.entries.saveDraft(def.name, entry.slug, { data: linked, baseRev: existing.draft.rev });
        await Entry.updateOne({ collection: def.name, slug: entry.slug }, { $set: { order: entry.order } });
      }
      await content.entries.publish(def.name, entry.slug);
      report.entries[existing ? 'reset' : 'created'] += 1;
    }
  }

  // 2. Pages: the pages that own linked content first, because a page can only go live once what it links to is live.
  const pages = pageSections(data);
  for (const key of SEED_PAGE_ORDER) {
    const existing = await Page.findOne({ key, published: { $ne: null } }, { _id: 1 }).lean();
    if (existing && !reset) {
      report.pages.kept.push(key);
      continue;
    }
    try {
      const sections = [];
      for (const section of pages[key]) {
        const def = registry.get(section.type);
        sections.push(
          section.link ? section : { ...section, props: await linker.linkAll(def.fields, section.props, `${key}/${section.id}`) },
        );
      }
      const draft = await content.pages.getDraft(key);
      await content.pages.saveDraft(key, { sections, baseRev: draft.rev });
      await content.pages.publish(key);
      report.pages[existing ? 'reset' : 'created'].push(key);
    } catch (err) {
      const errors = validationFailure(err);
      if (!errors) throw err;
      fail(`page ${key}`, errors);
    }
  }
  return report;
}

/** A few readable lines for the CLI. */
export function summarize(report) {
  const { entries, pages, media, failed } = report;
  return [
    `Entries: ${entries.created} created, ${entries.reset} reset, ${entries.kept} kept`,
    `Pages: ${pages.created.length} created (${pages.created.join(', ') || '-'}), ${pages.reset.length} reset, ${pages.kept.length} kept`,
    `Media: ${media.uploaded} uploaded, ${media.reused} already in the library`,
    ...media.missing.map((m) => `  missing file frontend/public/${m.path} (used by ${m.where}), field left empty`),
    ...(failed.length ? [`${failed.length} document(s) not published, see above`] : []),
  ].join('\n');
}
