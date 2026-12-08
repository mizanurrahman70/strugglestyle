import test from 'node:test';
import assert from 'node:assert/strict';
import { revealAction } from './utils.js';

const base = {
  down: true,
  scrollY: 500,
  viewH: 1000,
  hasHidden: true,
  hasShown: false,
  nextBottom: 300,
  lastBottom: 0,
};

test('scrolling down past the visible text shows the next paragraph', () => {
  assert.equal(revealAction(base), 'show');
});

test('does nothing near the top or while the text is still low on screen', () => {
  assert.equal(revealAction({ ...base, scrollY: 150 }), null);
  assert.equal(revealAction({ ...base, nextBottom: 400 }), null);
});

test('nothing to show once every paragraph is revealed', () => {
  assert.equal(revealAction({ ...base, hasHidden: false }), null);
});

test('scrolling up hides the last shown paragraph', () => {
  const up = { ...base, down: false, hasShown: true, lastBottom: 700 };
  assert.equal(revealAction(up), 'hide');
  assert.equal(revealAction({ ...up, lastBottom: 500 }), null);
  assert.equal(revealAction({ ...up, hasShown: false }), null);
});
