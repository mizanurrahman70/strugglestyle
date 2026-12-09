// Every section type in the shared registry has a component, and every component has a type (task 6.6).
// registry.jsx holds JSX, which plain Node cannot import, so its keys are read from the source text.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { registry } from '@strugglestyle/sections';

const source = readFileSync(new URL('./registry.jsx', import.meta.url), 'utf8');
const body = source.slice(source.indexOf('export const SECTION_VIEWS'));
const components = [...body.matchAll(/^ {2}(\w+): \{/gm)].map((m) => m[1]).sort();

test('every registry type has a component, and every component has a registry type', () => {
  const types = [...registry.types()].sort();
  assert.deepEqual(components.filter((c) => !types.includes(c)), [], 'components without a registry type');
  assert.deepEqual(types.filter((t) => !components.includes(t)), [], 'registry types without a component');
  assert.ok(components.length >= 9);
});
