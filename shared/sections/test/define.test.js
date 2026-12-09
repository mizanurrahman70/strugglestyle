import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { defaultItem, defaultProps, defineSection, f, migrate, validateProps } from '../index.js';
import { bad, ok, section } from './helpers.js';

const base = { type: 'hero', label: 'Hero', version: 1, pages: ['home'], fields: { t: f.text() } };

describe('defineSection', () => {
  test('returns a frozen definition with defaults filled in', () => {
    const d = defineSection(base);
    assert.ok(Object.isFrozen(d) && Object.isFrozen(d.fields) && Object.isFrozen(d.pages));
    assert.equal(d.linkable, false);
    assert.deepEqual(d.defaults(), {});
    assert.deepEqual(d.migrations, {});
  });

  test('rejects a bad definition with a message naming the section', () => {
    const cases = [
      [{ type: 'Hero' }, /camelCase/],
      [{ type: 'pro-of' }, /camelCase/],
      [{ label: ' ' }, /label is required/],
      [{ version: 0 }, /version must be/],
      [{ pages: [] }, /at least one page/],
      [{ fields: {} }, /fields are required/],
      [{ fields: { t: 'x' } }, /not a field/],
      [{ fields: { 'a.b': f.text() } }, /not a valid field name/],
      [{ defaults: {} }, /defaults must be a function/],
      [{ linkable: 'yes' }, /linkable must be/],
      [{ colour: 'red' }, /unknown option colour/],
    ];
    for (const [change, message] of cases) {
      assert.throws(() => defineSection({ ...base, ...change }), (e) => message.test(e.message) && /defineSection\(/.test(e.message));
    }
  });

  test('a new version needs a migration for each step', () => {
    assert.throws(() => defineSection({ ...base, version: 2 }), /needs a migration for version 2/);
    assert.throws(() => defineSection({ ...base, version: 3, migrations: { 3: (p) => p } }), /migration for version 2/);
    assert.throws(() => defineSection({ ...base, migrations: { 2: (p) => p } }), /outside versions 2 to 1/);
    assert.ok(defineSection({ ...base, version: 2, migrations: { 2: (p) => p } }));
  });
});

describe('migrate', () => {
  const v1 = { type: 'about', label: 'About', pages: ['about'], version: 1, fields: { text: f.text() } };
  const v2 = defineSection({
    ...v1,
    version: 2,
    fields: { body: f.text({ required: true }) },
    migrations: { 2: ({ text, ...rest }) => ({ ...rest, body: text }) },
  });
  const v3 = defineSection({
    ...v1,
    version: 3,
    fields: { body: f.text({ required: true }), tone: f.select({ options: ['plain', 'bold'] }) },
    migrations: { 2: ({ text, ...rest }) => ({ ...rest, body: text }), 3: (p) => ({ ...p, tone: 'plain' }) },
  });

  test('v1 -> v2 renames a field and the result validates', () => {
    const r = migrate(v2, { text: 'Hello' }, 1);
    assert.deepEqual(r, { props: { body: 'Hello' }, version: 2, migrated: true });
    ok(v2, r.props);
  });

  test('old content fails the new schema until migrated', () => {
    assert.deepEqual(bad(v2, { text: 'Hello' }), { text: 'Unknown field', body: 'Required' });
  });

  test('steps run in order from the stored version', () => {
    assert.deepEqual(migrate(v3, { text: 'Hi' }, 1).props, { body: 'Hi', tone: 'plain' });
    assert.deepEqual(migrate(v3, { body: 'Hi' }, 2).props, { body: 'Hi', tone: 'plain' });
  });

  test('current content is returned unchanged', () => {
    const props = { body: 'Hi', tone: 'bold' };
    assert.deepEqual(migrate(v3, props, 3), { props, version: 3, migrated: false });
  });

  test('the stored props are not mutated by a migration', () => {
    const stored = { text: 'Hello' };
    migrate(v2, stored, 1);
    assert.deepEqual(stored, { text: 'Hello' });
  });

  test('content from a newer version or a bad version number is refused', () => {
    assert.throws(() => migrate(v2, {}, 3), /newer than this code/);
    assert.throws(() => migrate(v2, {}, 0), /whole number >= 1/);
    assert.throws(() => migrate(v2, {}, 1.5), /whole number >= 1/);
  });

  test('a migration that returns nothing is an error', () => {
    const broken = defineSection({ ...v1, version: 2, migrations: { 2: () => undefined } });
    assert.throws(() => migrate(broken, {}, 1), /must return the new props/);
  });
});

describe('defaults', () => {
  test('optional fields default to values that validate', () => {
    const s = section({
      t: f.text(), a: f.textarea(), r: f.rich(), n: f.number(), b: f.boolean(), s: f.select({ options: ['x'] }),
      l: f.link(), i: f.image(), ln: f.lines(), rep: f.repeater({ item: { t: f.text() } }),
      g: f.group({ fields: { t: f.text() } }),
    });
    const props = defaultProps(s);
    assert.deepEqual(props, {
      t: '', a: '', r: '', n: null, b: false, s: null, l: null, i: null, ln: [], rep: [], g: { t: '' },
    });
    ok(s, props);
  });

  test('required fields default to empty and fail with Required until filled', () => {
    const s = section({ t: f.text({ required: true }), i: f.image({ required: true }), s: f.select({ required: true, options: ['a', 'b'] }) });
    const r = validateProps(s, defaultProps(s));
    assert.deepEqual(r.errors.map((e) => e.path).sort(), ['i.url', 't']);
  });

  test('a repeater starts with its minimum number of default items', () => {
    const s = section({ slides: f.repeater({ min: 2, item: { t: f.text() } }) });
    assert.deepEqual(defaultProps(s), { slides: [{ t: '' }, { t: '' }] });
  });

  test('a section defaults() overrides generated values', () => {
    const s = section({ t: f.text({ required: true }) }, { defaults: () => ({ t: 'New title' }) });
    assert.deepEqual(defaultProps(s), { t: 'New title' });
    ok(s, defaultProps(s));
  });

  test('defaultItem prefers the repeater defaultItem() and gives a fresh object each time', () => {
    const slides = f.repeater({
      item: { label: f.text({ required: true }), titleLines: f.lines({ required: true }) },
      defaultItem: () => ({ label: 'New slide', titleLines: ['New title'] }),
    });
    const a = defaultItem(slides);
    assert.deepEqual(a, { label: 'New slide', titleLines: ['New title'] });
    assert.notEqual(a, defaultItem(slides));
    const s = section({ slides });
    ok(s, { slides: [a] });
  });
});

describe('display settings', () => {
  const withDisplay = defineSection({ ...base, type: 'flow', display: { mode: f.select({ options: ['home', 'page'] }) } });

  test('are frozen on the definition and default to none', () => {
    assert.deepEqual(defineSection(base).display, {});
    assert.ok(Object.isFrozen(withDisplay.display));
  });

  test('validate against the display fields, and a section without any accepts only nothing', async () => {
    const { validateDisplay } = await import('../index.js');
    assert.equal(validateDisplay(withDisplay, { mode: 'home' }).success, true);
    assert.equal(validateDisplay(withDisplay, undefined).success, true);
    assert.deepEqual(validateDisplay(withDisplay, { mode: 'wide' }).errors, [{ path: 'mode', message: 'Choose one of the options' }]);
    assert.deepEqual(validateDisplay(withDisplay, { other: 1 }).errors, [{ path: 'other', message: 'Unknown field' }]);
    const plain = defineSection(base);
    assert.equal(validateDisplay(plain, undefined).success, true);
    assert.equal(validateDisplay(plain, {}).success, true);
    assert.deepEqual(validateDisplay(plain, { mode: 'home' }).errors, [{ path: '', message: 'This section has no display settings' }]);
  });

  test('a bad display definition is refused', () => {
    assert.throws(() => defineSection({ ...base, display: { mode: 'x' } }), /display "mode" is not a field/);
    assert.throws(() => defineSection({ ...base, display: { mode: f.text({ required: true }) } }), /cannot be required/);
    assert.throws(() => defineSection({ ...base, display: { 'a.b': f.text() } }), /not a valid field name/);
    assert.throws(() => defineSection({ ...base, display: null }), /display must be an object/);
  });
});
