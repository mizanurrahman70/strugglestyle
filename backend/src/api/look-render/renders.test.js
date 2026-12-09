'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { renderKey, requiredKeys } = require('./renders');

const keys = (list) => list.map((key) => ({ key }));
const builder = {
  garments: [{ key: 'shirt', type: 'top' }, { key: 'blazer', type: 'top' }, { key: 'pants', type: 'bottom' }, { key: 'skirt', type: 'bottom' }, { key: 'dress', type: 'full' }],
  fabrics: [{ key: 'ss-w06', colours: keys(['white', 'sky', 'sage', 'black']) }],
};

test('an empty slot is written none and carries no colour', () => {
  assert.equal(renderKey({ first: 'shirt', fabric: 'ss-w06', colourFirst: 'white' }), 'shirt|none|ss-w06|white|');
  assert.equal(renderKey({ first: 'none', second: 'pants', fabric: 'ss-w06', colourSecond: 'sky' }), 'none|pants|ss-w06||sky');
  assert.equal(renderKey({ first: 'shirt', second: 'pants', fabric: 'f', colourFirst: 'a', colourSecond: 'a' }), 'shirt|pants|f|a|a');
});

test('the required set is 84 per fabric for the shipped builder', () => {
  const k = requiredKeys(builder);
  assert.equal(k.length, 84); // 5 single slots x 4 colours + 4 pairs x 16 colour pairs
  assert.equal(new Set(k).size, 84);
  assert.ok(k.includes('dress|none|ss-w06|sky|'));
  assert.ok(k.includes('blazer|skirt|ss-w06|black|white'));
});

test('a fabric without colours, or no garments, needs nothing', () => {
  assert.deepEqual(requiredKeys({ garments: builder.garments, fabrics: [{ key: 'x', colours: [] }] }), []);
  assert.deepEqual(requiredKeys({ garments: [], fabrics: builder.fabrics }), []);
  assert.deepEqual(requiredKeys({}), []);
});
