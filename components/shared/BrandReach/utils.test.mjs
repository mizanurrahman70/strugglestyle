import { test } from 'node:test';
import assert from 'node:assert/strict';
import { homeRows, nextFilter, partnerRows } from './utils.js';

test('nextFilter selects a market and toggles it off again', () => {
  assert.equal(nextFilter('all', 'eu'), 'eu');
  assert.equal(nextFilter('eu', 'eu'), 'all');
  assert.equal(nextFilter('eu', 'us'), 'us');
  assert.equal(nextFilter('all', 'all'), 'all');
});

test('homeRows: full list, then the reversed list, one hidden copy each', () => {
  const brands = [1, 2, 3].map((id) => ({ id, market: 'eu', logo: { url: `${id}.png`, alt: `b${id}` } }));
  const [a, b] = homeRows(brands);
  assert.deepEqual(
    a.items.map((i) => i.key),
    [1, 2, 3],
  );
  assert.deepEqual(
    b.items.map((i) => i.key),
    [3, 2, 1],
  );
  assert.equal(b.reversed, true);
  assert.equal(a.hiddenCopies, 1);
});

test('partnerRows keeps the two lists apart and marks the second as reversed', () => {
  const rows = partnerRows([
    { visibleRepeat: true, hiddenCopies: 2, items: [{ country: 'jp', logo: { url: 'a.png', alt: 'A' } }] },
    { visibleRepeat: false, hiddenCopies: 1, items: [{ country: 'it', logo: { url: 'b.png', alt: 'B' } }] },
  ]);
  assert.equal(rows[0].items[0].market, 'jp');
  assert.deepEqual(
    rows.map((r) => r.reversed),
    [false, true],
  );
  assert.deepEqual(
    rows.map((r) => r.hiddenCopies),
    [2, 1],
  );
});
