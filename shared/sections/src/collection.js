// Collections hold repeating content: news articles, certifications, brands, categories, ... (spec: page-content-store,
// "Collections as JSON entries"). Each entry has a slug and `data` described by fields, like a section's props.
// A collection definition can be passed anywhere a section definition is: validateProps(), toZod(), defaultProps().
import { isField } from './fields.js';

const NAME = /^[a-z][A-Za-z0-9]*$/;
const FIELD_KEY = /^[A-Za-z][A-Za-z0-9]*$/;

/** Lowercase words joined by single hyphens, for example `denim-finishing`. */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const SLUG_MAX = 80;

export const isValidSlug = (slug) => typeof slug === 'string' && slug.length <= SLUG_MAX && SLUG_PATTERN.test(slug);

/** Turns a title into a slug: `H&M Group` -> `h-m-group`. Returns '' when nothing usable is left. */
export const slugify = (text) =>
  String(text)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, SLUG_MAX)
    .replace(/-+$/, '');

/**
 * @param {object} def
 * @param {string} def.name camelCase id of the collection, for example `certifications`.
 * @param {string} def.label Plain-language name shown in the editor.
 * @param {string} def.itemLabel The text field that titles each entry in lists.
 * @param {Record<string, object>} def.fields Fields built with `f.*`.
 * @param {{ locked?: boolean }} [def.slug] `locked`: the slug is set when the entry is created and never changes,
 *   because the site's code depends on it (category slugs, market codes, process steps).
 * @param {boolean} [def.canCreate] False when entries are fixed, so the editor offers no add button.
 * @param {boolean} [def.canDelete] False when entries are fixed, so the editor offers no remove button.
 * @param {number} [def.min] The fewest entries the collection may keep: removing below it is refused.
 * @param {{ by: string, dir: 'asc' | 'desc' } | null} [def.sort] Order by a data field. Otherwise the manual order.
 * @param {() => object} [def.defaults] Data that overrides the generated defaults for a new entry.
 * @param {(data: object) => { path: string, message: string }[]} [def.check] Rules between fields, run by
 *   validateProps() once every field is valid on its own. Returns one error per broken rule (empty when all hold).
 */
export function defineCollection(def) {
  const { name, label, itemLabel, fields, slug = {}, canCreate = true, canDelete = true, min = 0, sort = null, defaults, check, ...rest } = def ?? {};
  const where = `defineCollection(${typeof name === 'string' ? name : '?'})`;
  const fail = (message) => {
    throw new TypeError(`${where}: ${message}`);
  };

  if (Object.keys(rest).length) fail(`unknown option ${Object.keys(rest).join(', ')}`);
  if (typeof name !== 'string' || !NAME.test(name)) fail('name must be camelCase, such as "productCollections"');
  if (typeof label !== 'string' || label.trim() === '') fail('label is required');
  if (typeof fields !== 'object' || fields === null || Object.keys(fields).length === 0) fail('fields are required');
  for (const [key, field] of Object.entries(fields)) {
    if (!FIELD_KEY.test(key)) fail(`"${key}" is not a valid field name (letters and digits only)`);
    if (!isField(field)) fail(`"${key}" is not a field (use f.text(), f.image(), ...)`);
  }
  if (fields[itemLabel]?.kind !== 'text') fail(`itemLabel "${itemLabel}" must name a text field`);
  if (typeof slug !== 'object' || slug === null || Object.keys(slug).some((k) => k !== 'locked')) fail('slug only takes { locked }');
  if (typeof canCreate !== 'boolean' || typeof canDelete !== 'boolean') fail('canCreate and canDelete must be true or false');
  if (!Number.isInteger(min) || min < 0) fail('min must be a whole number, 0 or more');
  if (sort !== null) {
    if (!sort || fields[sort.by] === undefined || !['asc', 'desc'].includes(sort.dir)) fail('sort must be { by: <field>, dir: "asc" | "desc" }');
  }
  if (defaults !== undefined && typeof defaults !== 'function') fail('defaults must be a function');
  if (check !== undefined && typeof check !== 'function') fail('check must be a function');

  return Object.freeze({
    name,
    label,
    itemLabel,
    fields: Object.freeze({ ...fields }),
    slug: Object.freeze({ locked: slug.locked === true }),
    canCreate,
    canDelete,
    min,
    sort: sort ? Object.freeze({ ...sort }) : null,
    defaults: defaults ?? (() => ({})),
    check: check ?? null,
  });
}

/**
 * Errors for changing an existing entry in a way the collection does not allow.
 * @returns {{ path: string, message: string }[]}
 */
export function entryChangeErrors(def, before, after) {
  const errors = [];
  if (def.slug.locked && before.slug !== after.slug) {
    errors.push({ path: 'slug', message: 'The slug cannot be changed' });
  }
  return errors;
}
