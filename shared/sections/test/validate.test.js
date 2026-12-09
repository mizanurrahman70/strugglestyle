import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { f, formatPath, toZod } from '../index.js';
import { bad, ok, section } from './helpers.js';

const IMG = { url: '/images/a.jpg', alt: 'A' };

describe('field kinds', () => {
  test('text: required, whitespace, limits and type', () => {
    const s = section({ t: f.text({ required: true, max: 5 }), o: f.text() });
    ok(s, { t: 'Hello' });
    assert.deepEqual(bad(s, { t: '' }), { t: 'Required' });
    assert.deepEqual(bad(s, { t: '   ' }), { t: 'Required' });
    assert.deepEqual(bad(s, {}), { t: 'Required' });
    assert.deepEqual(bad(s, { t: null }), { t: 'Required' });
    assert.deepEqual(bad(s, { t: 'Too long' }), { t: 'Must be at most 5 characters' });
    assert.deepEqual(bad(s, { t: 12 }), { t: 'Must be text' });
    assert.deepEqual(bad(s, { t: ['a', 'b', 'c', 'd', 'e', 'f'] }), { t: 'Must be text' }, 'one message per field');
    ok(s, { t: 'ok', o: '' });
    ok(s, { t: 'ok', o: null });
    assert.deepEqual(bad(section({ t: f.text({ min: 3 }) }), { t: 'ab' }), { t: 'Must be at least 3 characters' });
  });

  test('textarea and rich enforce their length limits', () => {
    const s = section({ a: f.textarea({ max: 3 }), r: f.rich({ max: 4 }) });
    ok(s, { a: 'abc', r: '<p>' });
    assert.deepEqual(bad(s, { a: 'abcd', r: '<p>x</p>' }), {
      a: 'Must be at most 3 characters',
      r: 'Must be at most 4 characters',
    });
  });

  test('number: type, bounds and whole numbers', () => {
    const s = section({ n: f.number({ required: true, min: 1, max: 10, int: true }) });
    ok(s, { n: 5 });
    assert.deepEqual(bad(s, { n: 0 }), { n: 'Must be at least 1' });
    assert.deepEqual(bad(s, { n: 11 }), { n: 'Must be at most 10' });
    assert.deepEqual(bad(s, { n: 2.5 }), { n: 'Must be a whole number' });
    assert.deepEqual(bad(s, { n: '5' }), { n: 'Must be a number' });
    assert.deepEqual(bad(s, { n: NaN }), { n: 'Must be a number' });
    assert.deepEqual(bad(s, {}), { n: 'Required' });
  });

  test('boolean accepts only true or false', () => {
    const s = section({ b: f.boolean({ required: true }) });
    ok(s, { b: false });
    assert.deepEqual(bad(s, { b: 'true' }), { b: 'Must be true or false' });
  });

  test('select accepts only its options', () => {
    const s = section({ s: f.select({ required: true, options: ['left', 'right'] }) });
    ok(s, { s: 'left' });
    assert.deepEqual(bad(s, { s: 'up' }), { s: 'Choose one of the options' });
    assert.deepEqual(bad(s, {}), { s: 'Required' });
  });

  test('link needs a label and a safe address', () => {
    const s = section({ l: f.link(), r: f.link({ required: true }) });
    const good = { label: 'Go', href: '/quote' };
    ok(s, { r: good });
    ok(s, { r: good, l: null });
    for (const href of ['#top', 'https://example.com/x', 'mailto:a@b.co', 'tel:+8801']) ok(s, { r: { label: 'x', href } });
    assert.deepEqual(bad(s, { r: { label: 'Go', href: 'javascript:alert(1)' } }), {
      'r.href': 'Use a page path (/about), an #anchor, an https:// address, mailto: or tel:',
    });
    assert.ok(bad(s, { r: { label: 'Go', href: '//evil.example' } })['r.href']);
    assert.ok(bad(s, { r: { label: 'Go', href: 'data:text/html,x' } })['r.href']);
    assert.deepEqual(bad(s, { r: { label: '', href: '' } }), { 'r.label': 'Required', 'r.href': 'Required' });
    assert.deepEqual(bad(s, {}), { r: 'Required' });
  });

  test('image needs a safe url and alt text, and optional ids and sizes', () => {
    const s = section({ i: f.image({ required: true }), o: f.image() });
    ok(s, { i: IMG });
    ok(s, { i: { ...IMG, mediaId: 'abc123', width: 800, height: 600 }, o: null });
    ok(s, { i: { url: 'https://cdn.example.com/a.webp', alt: '' } });
    assert.deepEqual(bad(s, { i: { url: '', alt: '' } }), { 'i.url': 'Required' });
    assert.ok(bad(s, { i: { url: 'javascript:x', alt: '' } })['i.url']);
    assert.deepEqual(bad(s, { i: { url: '/a.jpg' } }), { 'i.alt': 'Required' });
    assert.ok(bad(s, { i: { ...IMG, width: -1 } })['i.width']);
    assert.deepEqual(bad(s, {}), { i: 'Required' });
  });

  test('lines: count, line length and blank lines', () => {
    const s = section({ t: f.lines({ required: true, max: 2, maxLength: 5 }) });
    ok(s, { t: ['One', 'Two'] });
    assert.deepEqual(bad(s, { t: [] }), { t: 'Required' });
    assert.deepEqual(bad(s, { t: ['a', 'b', 'c'] }), { t: 'Use at most 2 lines' });
    assert.deepEqual(bad(s, { t: ['', 'b'] }), { 't[0]': 'Required' });
    assert.deepEqual(bad(s, { t: ['toolong'] }), { 't[0]': 'Must be at most 5 characters' });
    assert.deepEqual(bad(s, { t: 'One' }), { t: 'Must be a list of lines' });
  });

  test('group nests fields and reports their paths', () => {
    const s = section({ g: f.group({ fields: { a: f.text({ required: true }), n: f.number() } }) });
    ok(s, { g: { a: 'x' } });
    assert.deepEqual(bad(s, { g: { a: '' } }), { 'g.a': 'Required' });
    assert.deepEqual(bad(s, { g: { a: 'x', extra: 1 } }), { 'g.extra': 'Unknown field' });
  });
});

describe('strict unknown keys', () => {
  const s = section({ title: f.text(), items: f.repeater({ item: { t: f.text() } }) });

  test('an unknown top-level key is rejected by name', () => {
    assert.deepEqual(bad(s, { title: 'x', hero: 1 }), { hero: 'Unknown field' });
  });

  test('every unknown key is reported, including inside repeater items', () => {
    assert.deepEqual(bad(s, { a: 1, b: 2, items: [{ t: 'x', z: 1 }] }), {
      a: 'Unknown field',
      b: 'Unknown field',
      'items[0].z': 'Unknown field',
    });
  });

  test('operator-style keys are rejected, not stored', () => {
    assert.deepEqual(bad(s, { $set: { title: 'x' } }), { $set: 'Unknown field' });
  });

  test('a non-object is rejected', () => {
    assert.deepEqual(bad(s, 'text'), { '': 'Must be an object' });
    assert.deepEqual(bad(s, null), { '': 'Required' });
  });

  test('validation does not change its input', () => {
    const props = { title: 'x', items: [{ t: 'a' }] };
    const copy = structuredClone(props);
    ok(s, props);
    assert.deepEqual(props, copy);
  });
});

describe('repeater limits', () => {
  const s = section({
    slides: f.repeater({ min: 1, max: 3, item: { title: f.text({ required: true }), tags: f.lines({ max: 2 }) } }),
  });
  const slide = (n) => Array.from({ length: n }, (_, i) => ({ title: `S${i}` }));

  test('accepts counts from min to max', () => {
    for (const n of [1, 2, 3]) ok(s, { slides: slide(n) });
  });

  test('rejects fewer than min and more than max', () => {
    assert.deepEqual(bad(s, { slides: [] }), { slides: 'Add at least 1 item' });
    assert.deepEqual(bad(s, { slides: slide(4) }), { slides: 'Use at most 3 items' });
  });

  test('a missing list fails when min is above zero', () => {
    assert.deepEqual(bad(s, {}), { slides: 'Required' });
  });

  test('item errors carry the index and field', () => {
    const slides = [{ title: 'ok' }, { title: 'ok' }, { title: '', tags: ['a', 'b', 'c'] }];
    assert.deepEqual(bad(s, { slides }), {
      'slides[2].title': 'Required',
      'slides[2].tags': 'Use at most 2 lines',
    });
  });

  test('an optional repeater may be absent or empty', () => {
    const o = section({ list: f.repeater({ item: { t: f.text() } }) });
    ok(o, {});
    ok(o, { list: [] });
    ok(o, { list: null });
  });

  test('toZod is cached per definition', () => {
    assert.equal(toZod(s), toZod(s));
  });
});

test('formatPath joins keys and indexes', () => {
  assert.equal(formatPath(['sections', 0, 'props', 'slides', 2, 'titleLines']), 'sections[0].props.slides[2].titleLines');
  assert.equal(formatPath([0, 'a']), '[0].a');
  assert.equal(formatPath([]), '');
});
