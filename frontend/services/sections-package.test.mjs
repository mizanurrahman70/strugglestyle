// The shared section registry (shared/sections) must resolve from the frontend through the file: link.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defineSection, f, validateProps } from '@strugglestyle/sections';

test('the shared sections package imports and validates', () => {
  const demo = defineSection({
    type: 'demo',
    label: 'Demo',
    version: 1,
    pages: ['home'],
    fields: { title: f.text({ required: true }) },
  });
  assert.deepEqual(validateProps(demo, {}).errors, [{ path: 'title', message: 'Required' }]);
  assert.equal(validateProps(demo, { title: 'Hi' }).success, true);
});
