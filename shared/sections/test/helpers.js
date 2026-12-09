import assert from 'node:assert/strict';
import { defineSection, validateProps } from '../index.js';

/** Defines a throwaway section with the given fields. */
export const section = (fields, extra = {}) =>
  defineSection({ type: 'demo', label: 'Demo', version: 1, pages: ['home'], fields, ...extra });

/** Asserts props are valid. */
export const ok = (def, props) => {
  const r = validateProps(def, props);
  assert.equal(r.success, true, r.success ? '' : JSON.stringify(r.errors));
};

/** Asserts props are invalid and returns `{ path: message }` for easy matching. */
export const bad = (def, props) => {
  const r = validateProps(def, props);
  assert.equal(r.success, false, 'expected validation to fail');
  return Object.fromEntries(r.errors.map((e) => [e.path, e.message]));
};
