// Linked sections (design D13): a section on one page that shows a section owned by another page, so the content
// is edited in one place. "Which pages link to this page?" is an indexed lookup over the sections themselves.
import { isPageKey, pageOf } from '@strugglestyle/sections';
import { HttpError } from '#common/errors/http-error.js';
import { Page } from '#modules/pages/page.model.js';
import { isLinked, migrateSections } from './sections.js';

const keyOf = (page, sectionId) => `${page}#${sectionId}`;

/** The sections that `sections` link to, in both copies of their pages: `{ draft, published }` maps keyed `<page>#<id>`. */
export async function loadLinkSources(sections, { session } = {}) {
  const draft = new Map();
  const published = new Map();
  const pageKeys = [
    ...new Set(
      sections
        .filter(isLinked)
        .map((s) => s.link?.page)
        .filter(isPageKey),
    ),
  ];
  if (!pageKeys.length) return { draft, published };
  const pages = await Page.find({ key: { $in: pageKeys } }, { key: 1, 'draft.sections': 1, 'published.sections': 1 })
    .session(session ?? null)
    .lean();
  for (const page of pages) {
    for (const s of page.draft?.sections ?? []) if (s?.id) draft.set(keyOf(page.key, s.id), s);
    for (const s of page.published?.sections ?? []) if (s?.id) published.set(keyOf(page.key, s.id), s);
  }
  return { draft, published };
}

/**
 * Fills in the content of linked sections from their source: the source's published copy for visitors, its draft
 * for the editor. A link whose source is gone is dropped from public pages; in the editor it stays, marked broken.
 * @param {'draft' | 'published'} options.copy
 */
export async function resolveLinks(registry, sections, { copy }) {
  if (!sections.some(isLinked)) return sections;
  const sources = (await loadLinkSources(sections))[copy];
  return sections.flatMap((section) => {
    if (!isLinked(section)) return [section];
    const source = sources.get(keyOf(section.link?.page, section.link?.sectionId));
    if (!source || isLinked(source)) return copy === 'published' ? [] : [{ ...section, props: null, linkBroken: true }];
    const [current] = migrateSections(registry, [source]);
    return [{ ...section, v: current.v, props: current.props }];
  });
}

/** Every section of another page that links into `pageKey`: `{ page, sectionId, targetId, copy }`. */
export async function findLinkers(pageKey, { session } = {}) {
  const pages = await Page.find(
    { key: { $ne: pageKey }, $or: [{ 'draft.sections.link.page': pageKey }, { 'published.sections.link.page': pageKey }] },
    { key: 1, 'draft.sections': 1, 'published.sections': 1 },
  )
    .session(session ?? null)
    .lean();
  const found = [];
  for (const page of pages) {
    for (const copy of ['draft', 'published']) {
      for (const s of page[copy]?.sections ?? []) {
        if (isLinked(s) && s.link?.page === pageKey) found.push({ page: page.key, sectionId: s.id, targetId: s.link.sectionId, copy });
      }
    }
  }
  return found;
}

/** The pages whose live copy shows content from `pageKey`: they need refreshing when it is published. */
export async function pagesShowing(pageKey) {
  return [...new Set((await findLinkers(pageKey)).filter((l) => l.copy === 'published').map((l) => l.page))];
}

/**
 * Refuses a write that would take away a section other pages link to, or turn it into a link itself.
 * Checks both copies of the linking pages, so nothing live can lose its source.
 */
export async function assertLinkedSectionsKept(pageKey, sections) {
  const linkers = await findLinkers(pageKey);
  if (!linkers.length) return;
  const byId = new Map(sections.map((s) => [s?.id, s]));
  const broken = linkers.filter((l) => !byId.has(l.targetId) || isLinked(byId.get(l.targetId)));
  if (!broken.length) return;
  const names = [...new Set(broken.map((l) => pageOf(l.page)?.label ?? l.page))];
  throw new HttpError(
    409,
    'section_linked',
    `This section is used by the ${names.join(' and ')} page${names.length > 1 ? 's' : ''}. Remove the link there first, and publish it, before changing it here.`,
    { links: broken },
  );
}
