// Validation results with field paths, e.g. `slides[2].titleLines`. The server returns these paths on a failed
// save or publish, and the editor maps each one to the input it belongs to (design D6).
import { toZod } from './zod.js';

/** `['slides', 2, 'titleLines']` -> `slides[2].titleLines`. */
export function formatPath(path) {
  let out = '';
  for (const part of path) {
    if (typeof part === 'number') out += `[${part}]`;
    else out += out ? `.${String(part)}` : String(part);
  }
  return out;
}

// One message per field path: Zod's length checks also run on a value of the wrong type (a string has a length),
// so the first issue, which is the type error, is the one worth showing.
function toErrors(issues) {
  const byPath = new Map();
  const add = (path, message) => {
    if (!byPath.has(path)) byPath.set(path, message);
  };
  for (const issue of issues) {
    if (issue.code === 'unrecognized_keys') {
      // One error per unexpected key, so the path points at the key itself.
      for (const key of issue.keys) add(formatPath([...issue.path, key]), 'Unknown field');
    } else {
      add(formatPath(issue.path), issue.message);
    }
  }
  return [...byPath].map(([path, message]) => ({ path, message }));
}

/**
 * Checks `props` against a section definition. Never mutates or coerces the input.
 * @returns {{ success: true, data: object } | { success: false, errors: { path: string, message: string }[] }}
 */
export function validateProps(def, props) {
  const result = toZod(def).safeParse(props);
  if (!result.success) return { success: false, errors: toErrors(result.error.issues) };
  // Rules between fields (a colour must belong to its fabric, ids must be unique, ...) run once every field is
  // valid on its own, so they can rely on the shape.
  const errors = def.check ? def.check(result.data) : [];
  return errors.length ? { success: false, errors } : { success: true, data: result.data };
}

const displayShapes = new WeakMap();

/**
 * Checks a section's `display` settings. A definition without display fields accepts only an empty object.
 * Same result shape as validateProps().
 */
export function validateDisplay(def, display) {
  let shape = displayShapes.get(def.display);
  if (!shape) {
    shape = Object.freeze({ fields: def.display });
    displayShapes.set(def.display, shape);
  }
  if (Object.keys(def.display).length === 0) {
    const empty = display === undefined || (typeof display === 'object' && display !== null && Object.keys(display).length === 0);
    return empty ? { success: true, data: {} } : { success: false, errors: [{ path: '', message: 'This section has no display settings' }] };
  }
  return validateProps(shape, display ?? {});
}
