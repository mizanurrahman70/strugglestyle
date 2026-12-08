import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  arrowTarget,
  counterParts,
  frontIndex,
  lookLabel,
  lookPose,
  lowestMoq,
  pieceMoq,
  ringRadius,
  snapTarget,
  stepAngle,
  targetForLook,
} from './utils.js';

test('ten looks sit 36 degrees apart and the first one starts in front', () => {
  assert.equal(stepAngle(10), 36);
  assert.equal(frontIndex(10, 0), 0);
  assert.equal(frontIndex(10, -36), 1);
  assert.equal(frontIndex(10, -72), 2);
  assert.equal(frontIndex(10, 36), 9);
});

test('ringRadius is 44% of the stage, capped at 640', () => {
  assert.equal(ringRadius(1000), 440);
  assert.equal(ringRadius(2000), 640);
});

test('the front look is centred, full size and sharp; the back is small and blurred', () => {
  const front = lookPose({ index: 0, count: 10, rot: 0, radius: 500, height: 600 });
  assert.ok(front.x === 0);
  assert.ok(front.y === 0);
  assert.ok(Math.abs(front.scale - 1.32) < 1e-9);
  assert.equal(front.zIndex, 200);
  assert.equal(front.filter, 'none');
  const back = lookPose({ index: 5, count: 10, rot: 0, radius: 500, height: 600 });
  assert.ok(back.scale < 0.5 && back.zIndex === 0 && back.filter.startsWith('blur('));
});

test('arrow steps move one look; snapping rests on a look', () => {
  assert.equal(arrowTarget(0, 36, -1), -36);
  assert.equal(arrowTarget(-10, 36, 1), 36);
  assert.equal(snapTarget(50, 36), 36);
  assert.equal(snapTarget(-20, 36), -36);
});

test('clicking a look turns the ring the short way round', () => {
  assert.equal(targetForLook(0, 36, 10, 1), -36);
  assert.equal(targetForLook(0, 36, 10, 9), 36);
  assert.equal(targetForLook(0, 36, 10, 5), -180);
});

test('labels: counter, look number, MOQ', () => {
  assert.deepEqual(counterParts(0, 10), ['01', '10']);
  assert.equal(lookLabel(9, 10), 'Look 10 of 10');
  assert.equal(pieceMoq('1,000 pcs'), '1,000');
  assert.equal(pieceMoq('Included'), 'Included');
  // legacy parseInt behaviour, kept for parity
  assert.equal(lowestMoq([{ moq: '500 pcs' }, { moq: '500 pcs' }, { moq: 'Included' }]), '500 pcs');
  assert.equal(lowestMoq([{ moq: '1,000 pcs' }, { moq: 'Included' }]), '1 pcs');
});
