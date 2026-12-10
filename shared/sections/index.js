// @strugglestyle/sections: the shared section registry package (plain ESM, no React, no Node-only imports).
// The server validates drafts with it, the editor builds its forms from it, and the website maps types to components.
export { f, FIELD_KINDS, isField, fieldLabel, humanize } from './src/fields.js';
export { defineSection } from './src/define.js';
export { toZod, fieldSchema } from './src/zod.js';
export { validateProps, validateDisplay, formatPath } from './src/validate.js';
export { migrate } from './src/migrate.js';
export { defaultProps, defaultValue, defaultItem, defaultEntry } from './src/defaults.js';
export { isSafeHref, isSafeUrl } from './src/urls.js';
export { PAGES, PAGE_KEYS, isPageKey, editPathFor } from './src/pages.js';
export { createRegistry } from './src/registry.js';
export { registry, sectionTypes } from './types/index.js';
export { PLACEHOLDER_IMAGE } from './types/_common.js';
export { defineCollection, entryChangeErrors, isValidSlug, slugify, SLUG_MAX, SLUG_PATTERN } from './src/collection.js';
export { collections, collectionTypes } from './collections/index.js';
