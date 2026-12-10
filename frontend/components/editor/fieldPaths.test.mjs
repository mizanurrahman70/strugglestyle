// Which page elements a focused panel field outlines: its own path, or another field of the same list item.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { elementsFor, itemOf } from './fieldPathMatch.js';

test('itemOf: the list item a path belongs to', () => {
  assert.equal(itemOf('collections[0].garments[1].moq'), 'collections[0].garments[1]');
  assert.equal(itemOf('collections[2].label'), 'collections[2]');
  assert.equal(itemOf('text.orderTitle'), '');
});

test('elementsFor: the exact field, or the same item at the same depth (not the whole tab)', () => {
  const els = ['collections[0].label', 'collections[0].garments[1].label', 'collections[0].garments[2].label', 'collections[0].fabrics[0].colours[1].label', 'text.orderTitle'].map((field) => ({
    dataset: { field },
  }));
  const root = { querySelectorAll: () => els };
  const fields = (path) => elementsFor(path, root).map((el) => el.dataset.field);
  assert.deepEqual(fields('collections[0].garments[1].moq'), ['collections[0].garments[1].label']);
  assert.deepEqual(fields('collections[0].label'), ['collections[0].label']);
  assert.deepEqual(fields('collections[0].fabrics[0].colours[1].hex'), ['collections[0].fabrics[0].colours[1].label']);
  assert.deepEqual(fields('text.orderTitle'), ['text.orderTitle']);
  assert.deepEqual(fields('text.gsm'), []);
});
