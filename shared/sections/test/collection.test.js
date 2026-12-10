import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { collections, createRegistry, defaultProps, defineCollection, entryChangeErrors, f, isValidSlug, slugify, validateProps } from '../index.js';
import { bad, ok } from './helpers.js';

const base = { name: 'things', label: 'Things', itemLabel: 'title', fields: { title: f.text({ required: true }) } };

describe('defineCollection', () => {
  test('returns a frozen definition with defaults', () => {
    const d = defineCollection(base);
    assert.ok(Object.isFrozen(d) && Object.isFrozen(d.fields) && Object.isFrozen(d.slug));
    assert.deepEqual([d.canCreate, d.canDelete, d.slug.locked, d.sort], [true, true, false, null]);
    assert.deepEqual(d.defaults(), {});
  });

  test('works with the section validators', () => {
    const d = defineCollection(base);
    ok(d, { title: 'x' });
    assert.deepEqual(bad(d, { title: '' }), { title: 'Required' });
    assert.deepEqual(defaultProps(d), { title: '' });
  });

  test('rejects a bad definition', () => {
    const cases = [
      [{ name: 'Things' }, /camelCase/],
      [{ label: '' }, /label is required/],
      [{ fields: {} }, /fields are required/],
      [{ fields: { title: 'x' } }, /not a field/],
      [{ itemLabel: 'missing' }, /itemLabel "missing" must name a text field/],
      [{ itemLabel: 'n', fields: { n: f.number() } }, /must name a text field/],
      [{ slug: { lock: true } }, /slug only takes/],
      [{ canCreate: 'no' }, /canCreate and canDelete/],
      [{ sort: { by: 'nope', dir: 'asc' } }, /sort must be/],
      [{ sort: { by: 'title', dir: 'up' } }, /sort must be/],
      [{ defaults: {} }, /defaults must be a function/],
      [{ colour: 'red' }, /unknown option colour/],
    ];
    for (const [change, message] of cases) {
      assert.throws(() => defineCollection({ ...base, ...change }), (e) => message.test(e.message) && /defineCollection\(/.test(e.message));
    }
  });

  test('a registry keyed by name refuses duplicates', () => {
    const r = createRegistry([defineCollection(base), defineCollection({ ...base, name: 'others' })], 'name');
    assert.deepEqual(r.keys(), ['things', 'others']);
    assert.throws(() => createRegistry([defineCollection(base), defineCollection(base)], 'name'), /Duplicate collection "things"/);
  });
});

describe('slugs', () => {
  test('isValidSlug', () => {
    for (const slug of ['a', 'denim-finishing', 'step-8', 'ss-d01']) assert.equal(isValidSlug(slug), true, slug);
    for (const slug of ['', 'A', 'a b', 'a--b', '-a', 'a-', 'a_b', 'a/b', '..', 'x'.repeat(81), null, 5]) assert.equal(isValidSlug(slug), false, String(slug));
  });

  test('slugify makes valid slugs from names', () => {
    assert.equal(slugify('H&M Group'), 'h-m-group');
    assert.equal(slugify("Women'secret"), 'women-secret');
    assert.equal(slugify('Gémo'), 'gemo');
    assert.equal(slugify('  OEKO-TEX® Standard 100 '), 'oeko-tex-standard-100');
    assert.equal(slugify('SS-D01'), 'ss-d01');
    assert.equal(slugify('!!!'), '');
    assert.equal(isValidSlug(slugify('x'.repeat(200))), true);
    assert.equal(slugify('a'.repeat(79) + ' b').endsWith('-'), false);
  });
});

describe('entryChangeErrors', () => {
  test('only a locked slug is protected', () => {
    const locked = defineCollection({ ...base, slug: { locked: true } });
    const open = defineCollection(base);
    assert.equal(entryChangeErrors(locked, { slug: 'a' }, { slug: 'b' }).length, 1);
    assert.equal(entryChangeErrors(locked, { slug: 'a' }, { slug: 'a' }).length, 0);
    assert.equal(entryChangeErrors(open, { slug: 'a' }, { slug: 'b' }).length, 0);
  });
});

describe('text and lines patterns', () => {
  const s = defineCollection({
    ...base,
    fields: {
      title: f.text({ required: true }),
      colour: f.text({ pattern: /^#[0-9a-f]{6}$/i, patternMessage: 'Use a hex colour' }),
      tags: f.lines({ pattern: /^[a-z]+$/, patternMessage: 'Lowercase letters only' }),
    },
  });

  test('a value must match the pattern', () => {
    ok(s, { title: 'x', colour: '#A1b2C3', tags: ['ab', 'cd'] });
    assert.deepEqual(bad(s, { title: 'x', colour: 'red' }), { colour: 'Use a hex colour' });
    assert.deepEqual(bad(s, { title: 'x', colour: 'expression(alert(1))' }), { colour: 'Use a hex colour' });
    assert.deepEqual(bad(s, { title: 'x', tags: ['ok', 'No'] }), { 'tags[1]': 'Lowercase letters only' });
  });

  test('an optional text may be empty or missing', () => {
    ok(s, { title: 'x', colour: '' });
    ok(s, { title: 'x', colour: null });
    ok(s, { title: 'x' });
  });

  test('a pattern needs a message and no g or y flag', () => {
    assert.throws(() => f.text({ pattern: /a/ }), /patternMessage is required/);
    assert.throws(() => f.text({ pattern: /a/g, patternMessage: 'x' }), /without the g or y flag/);
    assert.throws(() => f.lines({ pattern: 'a', patternMessage: 'x' }), /must be a RegExp/);
  });

  test('a matching value stays valid when checked repeatedly (no regex state)', () => {
    for (let i = 0; i < 5; i += 1) ok(s, { title: 'x', colour: '#112233' });
  });
});

describe('the home collections', () => {
  test('are registered', () => {
    assert.deepEqual(collections.keys(), ['news', 'categories', 'certifications', 'brands', 'markets', 'fabrics', 'processSteps', 'looks']);
  });

  test('colours and codes only accept safe values', () => {
    const cert = collections.get('certifications');
    const valid = { name: 'N', shortName: 'N', logo: { url: '/a.png', alt: '' }, issuer: 'I', category: 'C', validUntil: 'V', colorMain: '#112233', colorAccent: '#445566' };
    ok(cert, valid);
    assert.deepEqual(bad(cert, { ...valid, colorMain: 'red; background:url(x)' }), { colorMain: 'Use a colour like #1E8C45' });
    assert.deepEqual(bad(cert, { ...valid, colorMain: '' }), { colorMain: 'Required' });
    assert.deepEqual(bad(cert, { ...valid, colorAccent: '#12345' }), { colorAccent: 'Use a colour like #1E8C45' });
    const brand = collections.get('brands');
    assert.deepEqual(bad(brand, { name: 'x', logo: { url: '/a.png', alt: '' }, market: 'EU' }), { market: 'Use the market code in lowercase, for example eu' });
  });

  test('news dates must look like YYYY-MM-DD', () => {
    const news = collections.get('news');
    const props = { title: 't', tag: 'x', date: '12 Oct 2026', teaser: 't', lead: 'l', cardImage: { url: '/a.jpg', alt: '' }, body: '<p>x</p>' };
    assert.deepEqual(bad(news, props), { date: 'Use the format YYYY-MM-DD' });
    ok(news, { ...props, date: '2026-10-12' });
  });

  test('a fabric meter is a whole number from 0 to 5', () => {
    const fabric = collections.get('fabrics');
    const errors = bad(fabric, { stretch: 6, weight: 2.5, hand: -1 });
    assert.equal(errors.stretch, 'Must be at most 5');
    assert.equal(errors.weight, 'Must be a whole number');
    assert.equal(errors.hand, 'Must be at least 0');
  });
});
