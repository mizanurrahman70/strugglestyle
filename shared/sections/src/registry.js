// The registry is the set of all section definitions. The server validates a section by looking up its type here,
// the editor lists the types allowed on a page, and the website checks every type has a component (design D3).
import { allowsPage } from './pages.js';

/**
 * @param {ReadonlyArray<object>} definitions Results of defineSection() (keyed by `type`) or defineCollection() (by `name`).
 * @param {'type' | 'name'} [key] The property that identifies a definition.
 */
export function createRegistry(definitions, key = 'type') {
  const byType = new Map();
  for (const def of definitions) {
    if (byType.has(def[key])) throw new TypeError(`Duplicate ${key === 'type' ? 'section type' : 'collection'} "${def[key]}"`);
    byType.set(def[key], def);
  }
  const all = Object.freeze([...byType.values()]);

  return Object.freeze({
    /** The definition for `type`, or null when it is not registered. */
    get: (type) => byType.get(type) ?? null,
    has: (type) => byType.has(type),
    /** Every registered type name, in registration order. */
    types: () => all.map((def) => def[key]),
    keys: () => all.map((def) => def[key]),
    all: () => all,
    /** The definitions that may be added to `page`. */
    forPage: (page) => all.filter((def) => Array.isArray(def.pages) && allowsPage(def, page)),
  });
}
