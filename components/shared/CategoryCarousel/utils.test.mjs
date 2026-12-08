import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cardWidth, slotOf, stepIndex, swipeStep, usedHeight, visibleCount } from './utils.js';

test('slotOf keeps the centre card at 0 with equal cards each side (15 cards)', () => {
  assert.equal(slotOf(2, 2, 15), 0);
  assert.equal(slotOf(3, 2, 15), 1);
  assert.equal(slotOf(0, 2, 15), -2);
  // wraps: a card far behind reappears on the other side
  assert.equal(slotOf(14, 2, 15), -3);
  assert.equal(slotOf(9, 2, 15), 7);
  assert.equal(slotOf(10, 2, 15), -7);
  const slots = Array.from({ length: 15 }, (_, i) => slotOf(i, 6, 15));
  assert.deepEqual(
    [...slots].sort((a, b) => a - b),
    [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7],
  );
});

test('visibleCount breaks at 860 and 520 px', () => {
  assert.deepEqual([1280, 860, 859, 520, 519, 375].map(visibleCount), [5, 5, 3, 3, 1, 1]);
});

test('cardWidth: full share of the track, shrunk only on short multi-card screens', () => {
  assert.equal(cardWidth({ width: 1280, gap: 16, count: 5, innerHeight: 2000, used: 500 }), (1280 - 64) / 5);
  assert.equal(cardWidth({ width: 1280, gap: 16, count: 5, innerHeight: 700, used: 500 }), 200 / 1.66);
  assert.equal(cardWidth({ width: 1280, gap: 16, count: 5, innerHeight: 400, used: 500 }), 110); // floor
  assert.equal(cardWidth({ width: 375, gap: 12, count: 1, innerHeight: 300, used: 500 }), 375); // phones never shrink
});

test('usedHeight adds the legacy constants', () => {
  assert.equal(
    usedHeight({ headHeight: 100, navHeight: 50, headMargin: 64, navMargin: 28 }),
    100 + 50 + 130 + 90 + 84 + 40 + 64 + 28,
  );
});

test('stepIndex wraps both ways; swipeStep needs more than 40px', () => {
  assert.equal(stepIndex(14, 1, 15), 0);
  assert.equal(stepIndex(0, -1, 15), 14);
  assert.deepEqual([-41, -40, 0, 40, 41].map(swipeStep), [1, 0, 0, 0, -1]);
});
