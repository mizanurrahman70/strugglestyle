import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createRegistry, defineSection, f } from '@strugglestyle/sections';
import { migrateSections, validateSections } from '../src/services/content/sections.js';
import { collectMediaRefs } from '../src/services/content/media-refs.js';

const note = defineSection({
  type: 'note',
  label: 'Note',
  version: 2,
  pages: ['home'],
  fields: { body: f.text({ required: true }) },
  migrations: { 2: ({ text }) => ({ body: text }) },
});
const registry = createRegistry([note]);

describe('migrateSections', () => {
  test('upgrades older sections and leaves current, newer and unknown ones alone', () => {
    const sections = [
      { id: 'a', type: 'note', v: 1, props: { text: 'old' } },
      { id: 'b', type: 'note', v: 2, props: { body: 'current' } },
      { id: 'c', type: 'note', v: 3, props: { body: 'from newer code' } },
      { id: 'd', type: 'removedType', v: 1, props: {} },
    ];
    const result = migrateSections(registry, sections);
    assert.deepEqual(result[0], { id: 'a', type: 'note', v: 2, props: { body: 'old' } });
    assert.deepEqual(result.slice(1), sections.slice(1));
    assert.deepEqual(sections[0].props, { text: 'old' }, 'the input is not changed');
  });
});

describe('validateSections', () => {
  test('a valid list has no errors, and hidden may be omitted or boolean', () => {
    assert.deepEqual(validateSections(registry, [{ id: 'a', type: 'note', v: 2, props: { body: 'x' } }], 'home'), []);
    assert.deepEqual(validateSections(registry, [{ id: 'a', type: 'note', v: 2, hidden: true, props: { body: 'x' } }], 'home'), []);
    assert.deepEqual(validateSections(registry, [], 'home'), []);
  });

  test('entries that are not sections are reported by position', () => {
    assert.deepEqual(validateSections(registry, [null, 'x', []], 'home'), [
      { path: 'sections[0]', message: 'Must be a section' },
      { path: 'sections[1]', message: 'Must be a section' },
      { path: 'sections[2]', message: 'Must be a section' },
    ]);
  });

  test('too many sections', () => {
    const many = Array.from({ length: 101 }, (_, i) => ({ id: `s${i}`, type: 'note', v: 2, props: { body: 'x' } }));
    assert.deepEqual(validateSections(registry, many, 'home'), [{ path: 'sections', message: 'Use at most 100 sections' }]);
  });

  test('a root-level props error has no trailing dot', () => {
    const errors = validateSections(registry, [{ id: 'a', type: 'note', v: 2, props: 'x' }], 'home');
    assert.deepEqual(errors, [{ path: 'sections[0].props', message: 'Must be an object' }]);
  });
});

describe('collectMediaRefs', () => {
  test('finds uploaded images anywhere, once each, and skips site pictures', () => {
    const content = {
      a: { mediaId: 'm1', url: '/cms/uploads/a.webp', alt: '' },
      list: [{ image: { mediaId: 'm2', url: '/x', alt: '' } }, { image: { mediaId: 'm1', url: '/cms/uploads/a.webp', alt: '' } }],
      site: { url: '/images/a.webp', alt: '' },
      notAnImage: { mediaId: 'm3' },
    };
    assert.deepEqual(collectMediaRefs(content).sort(), ['m1', 'm2']);
    assert.deepEqual(collectMediaRefs(null), []);
    assert.deepEqual(collectMediaRefs('text'), []);
  });

  test('a very deep value does not overflow the stack', () => {
    let deep = { mediaId: 'deep', url: '/x' };
    for (let i = 0; i < 5000; i += 1) deep = { child: deep };
    assert.deepEqual(collectMediaRefs(deep), []);
  });
});
