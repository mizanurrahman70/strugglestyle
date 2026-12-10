// defineSection: the one definition per section type (spec: section-registry). It checks the definition itself
// when it is written, so a mistake fails at import time and not when an admin edits a page.
import { isField } from './fields.js';
import { isPageKey, PRODUCT_PAGES } from './pages.js';

const TYPE = /^[a-z][A-Za-z0-9]*$/;
const FIELD_KEY = /^[A-Za-z][A-Za-z0-9]*$/;

/**
 * @param {object} def
 * @param {string} def.type camelCase id stored on each section, for example `proofStats`.
 * @param {string} def.label Plain-language name shown in the editor.
 * @param {number} def.version Schema version. Raise it when the shape changes and add a migration.
 * @param {string[]} def.pages Page keys where the section may be added; PRODUCT_PAGES ('product') means every product page.
 * @param {Record<string, object>} def.fields Fields built with `f.*`.
 * @param {() => object} [def.defaults] Props that override the generated defaults for a new section.
 * @param {Record<number, (props: object) => object>} [def.migrations] `n: props => props` upgrades version n-1 to n.
 * @param {boolean} [def.linkable] True when other pages may link to this section (design D13).
 * @param {Record<string, object>} [def.display] Layout settings that belong to the page showing the section, not to
 *   its content (for example the process flow's `mode`). A linked section keeps these locally (design D13).
 * @param {(props: object) => { path: string, message: string }[]} [def.check] Rules between fields, run by
 *   validateProps() once every field is valid on its own (for example: a picture must name a garment the tab has).
 */
export function defineSection(def) {
  const { type, label, version, pages, fields, defaults, migrations = {}, linkable = false, display = {}, check, ...rest } = def ?? {};
  const where = `defineSection(${typeof type === 'string' ? type : '?'})`;
  const fail = (message) => {
    throw new TypeError(`${where}: ${message}`);
  };

  if (Object.keys(rest).length) fail(`unknown option ${Object.keys(rest).join(', ')}`);
  if (typeof type !== 'string' || !TYPE.test(type)) fail('type must be camelCase, such as "proofStats"');
  if (typeof label !== 'string' || label.trim() === '') fail('label is required');
  if (!Number.isInteger(version) || version < 1) fail('version must be a whole number >= 1');
  if (!Array.isArray(pages) || pages.length === 0 || pages.some((p) => typeof p !== 'string' || p === '')) {
    fail('pages must list at least one page key');
  }
  const unknownPage = Array.isArray(pages) ? pages.find((p) => p !== PRODUCT_PAGES && !isPageKey(p)) : undefined;
  if (unknownPage !== undefined) fail(`"${unknownPage}" is not a page key`);
  if (typeof fields !== 'object' || fields === null || Object.keys(fields).length === 0) fail('fields are required');
  for (const [key, field] of Object.entries(fields)) {
    if (!FIELD_KEY.test(key)) fail(`"${key}" is not a valid field name (letters and digits only)`);
    if (!isField(field)) fail(`"${key}" is not a field (use f.text(), f.image(), ...)`);
  }
  if (typeof display !== 'object' || display === null) fail('display must be an object of fields');
  for (const [key, field] of Object.entries(display)) {
    if (!FIELD_KEY.test(key)) fail(`display "${key}" is not a valid field name (letters and digits only)`);
    if (!isField(field)) fail(`display "${key}" is not a field (use f.select(), f.boolean(), ...)`);
    if (field.required) fail(`display "${key}" cannot be required: a section without it uses the page's default`);
  }
  if (defaults !== undefined && typeof defaults !== 'function') fail('defaults must be a function');
  if (typeof linkable !== 'boolean') fail('linkable must be true or false');
  if (check !== undefined && typeof check !== 'function') fail('check must be a function');

  // A change of shape needs a migration for every version after 1, and none beyond the current version.
  for (let v = 2; v <= version; v += 1) {
    if (typeof migrations[v] !== 'function') fail(`version ${version} needs a migration for version ${v}`);
  }
  for (const key of Object.keys(migrations)) {
    const v = Number(key);
    if (!Number.isInteger(v) || v < 2 || v > version) fail(`migration "${key}" is outside versions 2 to ${version}`);
  }

  return Object.freeze({
    type,
    label,
    version,
    pages: Object.freeze([...pages]),
    fields: Object.freeze({ ...fields }),
    defaults: defaults ?? (() => ({})),
    migrations: Object.freeze({ ...migrations }),
    linkable,
    display: Object.freeze({ ...display }),
    check: check ?? null,
  });
}
