import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildEdges, centreScroll, clamp, edgeState, elbow, keyTarget, laneSplit, progress } from './utils.js';

test('elbow draws a straight drop when aligned and a rounded turn otherwise', () => {
  assert.equal(elbow(100, 0, 100, 80, 40), 'M100 0V80');
  assert.equal(elbow(100, 0, 200, 80, 40, 14), 'M100 0V26Q100 40 114 40H186Q200 40 200 54V80');
  assert.equal(elbow(200, 0, 100, 80, 40, 14), 'M200 0V26Q200 40 186 40H114Q100 40 100 54V80');
  // radius shrinks when the turn is tight
  assert.equal(elbow(100, 0, 110, 80, 40, 14), 'M100 0V35Q100 40 105 40H105Q110 40 110 45V80');
});

test('buildEdges makes the nine legacy connectors in legacy order', () => {
  const box = (cx, t, b) => ({ cx, cy: (t + b) / 2, l: cx - 50, r: cx + 50, t, b });
  const rects = {
    nodes: [
      box(300, 0, 60),
      box(120, 140, 200),
      box(120, 230, 290),
      box(120, 320, 380),
      box(480, 140, 200),
      box(480, 230, 290),
      box(480, 320, 380),
      box(300, 480, 540),
    ],
    lane1: { cx: 120, cy: 260, l: 20, r: 220, t: 120, b: 400 },
    lane2: { cx: 480, cy: 260, l: 380, r: 580, t: 120, b: 400 },
    gate: { cx: 300, cy: 260, l: 252, r: 348, t: 230, b: 290 },
  };
  const edges = buildEdges(rects);
  assert.equal(edges.length, 9);
  assert.deepEqual(
    edges.map(([to]) => to),
    [4, 1, 2, 3, 4, 5, 6, 7, 7],
  );
  assert.equal(edges[2][1], 'M120 200V227'); // node 2 -> node 3, 3px short for the arrowhead
  assert.equal(edges[4][1], 'M220 260H377'); // lane 1 -> lane 2 through the gate
});

test('edgeState: done before the current stage, live into it, arrow on up to it', () => {
  assert.deepEqual(edgeState(2, 4), { done: true, live: false, arrow: 'on' });
  assert.deepEqual(edgeState(4, 4), { done: false, live: true, arrow: 'on' });
  assert.deepEqual(edgeState(5, 4), { done: false, live: false, arrow: 'off' });
});

test('keyTarget mirrors the legacy tab keyboard model', () => {
  assert.equal(keyTarget('ArrowRight', 2, 8), 3);
  assert.equal(keyTarget('ArrowUp', 2, 8), 1);
  assert.equal(keyTarget('ArrowLeft', 0, 8), 0); // clamped
  assert.equal(keyTarget('ArrowRight', 7, 8), 7);
  assert.equal(keyTarget('Home', 5, 8), 0);
  assert.equal(keyTarget('End', 2, 8), 7);
  assert.equal(keyTarget('Enter', 2, 8), null);
});

test('clamp, progress and rail centring', () => {
  assert.equal(clamp(-3, 8), 0);
  assert.equal(clamp(12, 8), 7);
  assert.equal(progress(0, 8), 0);
  assert.equal(progress(7, 8), 1);
  assert.equal(centreScroll(500, 100, 300), 400);
});

test('laneSplit finds where the Production lane starts, however many steps there are', () => {
  const phases = (...p) => p.map((phase) => ({ phase }));
  assert.equal(laneSplit(phases(1, 1, 1, 1, 2, 2, 2, 3)), 4);
  assert.equal(laneSplit(phases(1, 1, 1, 1, 2, 2, 2, 2, 3)), 4);
  assert.equal(laneSplit(phases(1, 1, 2, 2, 2, 2, 3)), 2);
  assert.equal(laneSplit(phases(1, 1, 1, 2, 3)), 3);
});

test('buildEdges follows the split when a lane has more steps', () => {
  const box = (cx, t, b) => ({ cx, cy: (t + b) / 2, l: cx - 50, r: cx + 50, t, b });
  const nodes = [box(300, 0, 60), box(120, 140, 200), box(120, 230, 290), box(480, 140, 200), box(480, 230, 290), box(480, 320, 380), box(300, 480, 540)];
  const edges = buildEdges({
    nodes,
    lane1: { cx: 120, cy: 260, l: 20, r: 220, t: 120, b: 300 },
    lane2: { cx: 480, cy: 260, l: 380, r: 580, t: 120, b: 400 },
    gate: { cx: 300, cy: 260, l: 252, r: 348, t: 230, b: 290 },
    split: 3,
  });
  assert.deepEqual(edges.map(([to]) => to), [3, 1, 2, 3, 4, 5, 6, 6]);
});
