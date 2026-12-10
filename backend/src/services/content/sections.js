// Validation and migration of a page's list of sections against the section registry (spec: page-content-store,
// "Content validated against the section registry" and "Linked sections"; section-registry, "Schema version and
// migration"). Errors are `{ path, message }` with paths like `sections[0].props.slides[2].titleLines`.
import { allowsPage, isPageKey, migrate, pageOf, validateDisplay, validateProps } from '@strugglestyle/sections';

export const MAX_SECTIONS = 100;
const ID = /^[A-Za-z0-9_-]{1,64}$/;
const OWN_KEYS = ['id', 'type', 'v', 'hidden', 'props', 'display'];
const LINKED_KEYS = ['id', 'type', 'hidden', 'link', 'display'];

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
/** True for a section that shows another page's content instead of holding props of its own. */
export const isLinked = (section) => isObject(section) && 'link' in section;
const pageLabel = (key) => pageOf(key)?.label ?? key;
const joinPath = (base, sub) => `${base}${sub ? (sub.startsWith('[') ? '' : '.') + sub : ''}`;

const NO_SOURCES = { draft: new Map(), published: new Map() };

/**
 * @param {ReturnType<import('@strugglestyle/sections').createRegistry>} registry
 * @param {unknown} sections
 * @param {string} pageKey The page the sections belong to; a type must be allowed on it.
 * @param {object} [options]
 * @param {{ draft: Map<string, object>, published: Map<string, object> }} [options.sources] The sections that links
 *   point to, keyed `<page>#<sectionId>`, as loaded by loadLinkSources().
 * @param {boolean} [options.requirePublished] Publishing: a link must point at a section that is live on its page.
 * @returns {{ path: string, message: string }[]} Empty when the sections are valid.
 */
export function validateSections(registry, sections, pageKey, { sources = NO_SOURCES, requirePublished = false } = {}) {
  if (!Array.isArray(sections)) return [{ path: 'sections', message: 'Must be a list of sections' }];
  const errors = [];
  const add = (path, message) => errors.push({ path, message });
  if (sections.length > MAX_SECTIONS) add('sections', `Use at most ${MAX_SECTIONS} sections`);

  const seen = new Set();
  sections.forEach((section, i) => {
    const at = `sections[${i}]`;
    if (!isObject(section)) return add(at, 'Must be a section');

    const linked = isLinked(section);
    const allowed = linked ? LINKED_KEYS : OWN_KEYS;
    for (const key of Object.keys(section)) {
      if (!allowed.includes(key))
        add(`${at}.${key}`, key === 'props' || key === 'v' ? 'A linked section has no content of its own' : 'Unknown field');
    }
    if (typeof section.id !== 'string' || !ID.test(section.id)) add(`${at}.id`, 'Must be an id of letters, digits, - and _');
    else if (seen.has(section.id)) add(`${at}.id`, `Duplicate section id "${section.id}"`);
    else seen.add(section.id);
    if (section.hidden !== undefined && typeof section.hidden !== 'boolean') add(`${at}.hidden`, 'Must be true or false');

    const def = typeof section.type === 'string' ? registry.get(section.type) : null;
    if (!def) return add(`${at}.type`, `Section "${section.id}" has an unknown type "${section.type}"`);
    if (!allowsPage(def, pageKey)) add(`${at}.type`, `${def.label} cannot be used on the ${pageKey} page`);

    const display = validateDisplay(def, section.display);
    if (!display.success) for (const error of display.errors) add(joinPath(`${at}.display`, error.path), error.message);

    if (linked) return validateLink(section, def, at, { add, pageKey, sources, requirePublished });

    if (section.v !== def.version)
      add(`${at}.v`, `Out of date: this is version ${section.v} and ${def.label} is now version ${def.version}`);
    const result = validateProps(def, section.props);
    if (!result.success) for (const error of result.errors) add(joinPath(`${at}.props`, error.path), error.message);
  });
  return errors;
}

function validateLink(section, def, at, { add, pageKey, sources, requirePublished }) {
  const { link } = section;
  if (!isObject(link)) return add(`${at}.link`, 'Must say which page and section to show');
  for (const key of Object.keys(link)) if (key !== 'page' && key !== 'sectionId') add(`${at}.link.${key}`, 'Unknown field');
  if (!isPageKey(link.page)) return add(`${at}.link.page`, 'Must be a page');
  if (typeof link.sectionId !== 'string' || !ID.test(link.sectionId)) return add(`${at}.link.sectionId`, 'Must be a section id');
  if (link.page === pageKey) return add(`${at}.link.page`, 'A page cannot link to its own sections');
  if (!def.linkable) return add(`${at}.type`, `${def.label} sections cannot be linked`);

  const where = `${pageLabel(link.page)} page`;
  const source = sources.draft.get(`${link.page}#${link.sectionId}`);
  if (!source) return add(`${at}.link`, `Section "${link.sectionId}" was not found on the ${where}`);
  if (isLinked(source)) return add(`${at}.link`, 'That section is itself a link. Link to the original instead');
  if (source.type !== section.type) return add(`${at}.type`, `That section is a ${source.type}, not a ${section.type}`);
  if (requirePublished && !sources.published.get(`${link.page}#${link.sectionId}`)) {
    add(`${at}.link`, `Publish the ${where} first: this section is not live there yet`);
  }
}

/**
 * Upgrades stored sections to the current version of their type (run whenever sections are read).
 * Linked sections, sections of an unknown type and sections saved by newer code are returned untouched.
 */
export function migrateSections(registry, sections) {
  return sections.map((section) => {
    const def = registry.get(section?.type);
    if (!def || isLinked(section) || !Number.isInteger(section.v) || section.v >= def.version) return section;
    const { props, version } = migrate(def, section.props, section.v);
    return { ...section, v: version, props };
  });
}
