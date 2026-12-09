import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canZoomIn, canZoomOut, clampPan, clampZoom, wheelFactor, zoomLabel } from './zoom.js';

test('zoom stays between 100% and 300%', () => {
  assert.equal(clampZoom(0.4), 1);
  assert.equal(clampZoom(5), 3);
  assert.equal(zoomLabel(1.5), '150%');
  assert.equal(canZoomOut(1), false);
  assert.equal(canZoomIn(3), false);
  assert.equal(canZoomIn(2) && canZoomOut(2), true);
});

test('at 100% the pan resets to the centre', () => {
  assert.deepEqual(clampPan({ zoom: 1, panX: 80, panY: -40, figWidth: 400, figHeight: 600, view: 'look' }), {
    zoom: 1,
    panX: 0,
    panY: 0,
  });
});

test('a zoomed look cannot be dragged out of the frame', () => {
  const far = clampPan({ zoom: 2, panX: 9999, panY: -9999, figWidth: 400, figHeight: 600, view: 'look' });
  assert.equal(far.panX, 200); // 400 * (2 - 1) / 2
  assert.equal(far.panY, -300);
  const inside = clampPan({ zoom: 2, panX: 50, panY: 20, figWidth: 400, figHeight: 600, view: 'look' });
  assert.deepEqual([inside.panX, inside.panY], [50, 20]);
});

test('the upper-body view allows a wider pan because it starts at 1.75x', () => {
  const detail = clampPan({ zoom: 2, panX: 9999, panY: 0, figWidth: 400, figHeight: 600, view: 'detail' });
  assert.equal(detail.panX, 500); // 400 * (1.75 * 2 - 1) / 2
});

test('the wheel factor is capped at 1.4 either way', () => {
  assert.equal(wheelFactor(-100000), 1.4);
  assert.ok(Math.abs(wheelFactor(100000) - 1 / 1.4) < 1e-12);
  assert.ok(wheelFactor(-100) > 1 && wheelFactor(100) < 1);
});
