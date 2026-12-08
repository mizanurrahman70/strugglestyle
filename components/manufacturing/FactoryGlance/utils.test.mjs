import test from 'node:test';
import assert from 'node:assert/strict';
import { keyStep, slideDirection, wrapIndex } from './utils.js';

test('wrapIndex loops both ways', () => {
  assert.equal(wrapIndex(-1, 2), 1);
  assert.equal(wrapIndex(2, 2), 0);
  assert.equal(wrapIndex(1, 2), 1);
});

test('slideDirection: forward, back and the wrap-around cases', () => {
  assert.equal(slideDirection(0, 1, 3), 1);
  assert.equal(slideDirection(1, 0, 3), -1);
  assert.equal(slideDirection(2, 0, 3), 1);
  assert.equal(slideDirection(0, 2, 3), -1);
  // Two slides: 0 -> 1 is forward, 1 -> 0 is the wrap and also forward.
  assert.equal(slideDirection(1, 0, 2), 1);
  assert.equal(slideDirection(0, 1, 2), -1);
});

test('keyStep maps the arrow keys', () => {
  assert.equal(keyStep('ArrowLeft'), -1);
  assert.equal(keyStep('ArrowRight'), 1);
  assert.equal(keyStep('Enter'), 0);
});
