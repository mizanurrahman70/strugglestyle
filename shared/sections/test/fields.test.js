import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { f, FIELD_KINDS, fieldLabel, isField } from '../index.js';

describe('field builders', () => {
  test('every field kind has a builder that returns a frozen descriptor', () => {
    const samples = {
      text: f.text(),
      textarea: f.textarea(),
      rich: f.rich(),
      number: f.number(),
      boolean: f.boolean(),
      select: f.select({ options: ['a'] }),
      link: f.link(),
      image: f.image(),
      lines: f.lines(),
      repeater: f.repeater({ item: { t: f.text() } }),
      group: f.group({ fields: { t: f.text() } }),
    };
    assert.deepEqual(Object.keys(samples).sort(), [...FIELD_KINDS].sort());
    for (const [kind, field] of Object.entries(samples)) {
      assert.equal(field.kind, kind);
      assert.ok(isField(field));
      assert.ok(Object.isFrozen(field));
    }
  });

  test('plain objects are not fields', () => {
    assert.equal(isField({ kind: 'text' }), false);
    assert.equal(isField(null), false);
  });

  test('a typo in an option throws and names the option', () => {
    assert.throws(() => f.text({ requried: true }), /unknown option requried/);
  });

  test('labels fall back to a readable form of the key', () => {
    assert.equal(fieldLabel('titleLines', f.lines()), 'Title lines');
    assert.equal(fieldLabel('x', f.text({ label: 'Heading' })), 'Heading');
  });

  test('select needs options that are unique non-empty strings', () => {
    assert.throws(() => f.select({}), /non-empty array/);
    assert.throws(() => f.select({ options: ['a', 'a'] }), /duplicate/);
    assert.throws(() => f.select({ options: [{ value: '', label: 'x' }] }), /non-empty/);
    assert.deepEqual(f.select({ options: ['a', { value: 'b', label: 'Bee' }] }).options, [
      { value: 'a', label: 'a' },
      { value: 'b', label: 'Bee' },
    ]);
  });

  test('repeater checks its item, bounds and label field', () => {
    assert.throws(() => f.repeater({}), /at least one field/);
    assert.throws(() => f.repeater({ item: { t: 'nope' } }), /not a field/);
    assert.throws(() => f.repeater({ item: { 'a.b': f.text() } }), /not a valid field name/);
    assert.throws(() => f.repeater({ item: { $set: f.text() } }), /not a valid field name/);
    assert.throws(() => f.repeater({ item: { t: f.text() }, min: 3, max: 2 }), /min cannot be greater/);
    assert.throws(() => f.repeater({ item: { n: f.number() }, itemLabel: 'n' }), /must name a text field/);
    assert.throws(() => f.repeater({ item: { t: f.text() }, defaultItem: {} }), /defaultItem must be a function/);
    assert.equal(f.repeater({ item: { t: f.text() }, required: true }).min, 1);
  });

  test('bounds must be whole numbers', () => {
    assert.throws(() => f.text({ max: -1 }), /max must be a whole number/);
    assert.throws(() => f.lines({ max: 1.5 }), /max must be a whole number/);
  });
});
