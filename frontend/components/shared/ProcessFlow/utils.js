// Process flow logic as pure functions (design D10), ported from the legacy script in
// legacy/manufacturing.html ("Order procurement: flow chart").

// Rounded elbow connector from (x1,y1) down to (x2,y2), turning at height `ym`.
export function elbow(x1, y1, x2, y2, ym, rad = 14) {
  if (Math.abs(x2 - x1) < 1) return `M${x1} ${y1}V${y2}`;
  const s = Math.sign(x2 - x1);
  const k = Math.min(rad, Math.abs(x2 - x1) / 2, Math.abs(ym - y1), Math.abs(y2 - ym));
  return `M${x1} ${y1}V${ym - k}Q${x1} ${ym} ${x1 + s * k} ${ym}H${x2 - s * k}Q${x2} ${ym} ${x2} ${ym + k}V${y2}`;
}

// Room left for the arrowhead at the end of each connector.
const A = 3;

// Where the two lanes split: steps 1..split-1 are in lane 1 (Pre-production), split..n-2 in lane 2, the
// first step starts the chart and the last one ends it. Steps arrive sorted by phase (see resolveProcessFlow).
export function laneSplit(steps) {
  const n = steps.length;
  const at = steps.findIndex((s, i) => i > 0 && s.phase !== 1);
  return Math.max(2, Math.min(n - 2, at === -1 ? n - 2 : at));
}

// The connectors of the chart. `rects` are boxes relative to the chart:
// { nodes: [n x {cx,cy,l,r,t,b}], lane1, lane2, gate }; `split` is from laneSplit (4 for the legacy eight).
// Each edge is [stage it leads to, path]. Later-stage edges come first so shared trunks show the
// progressed colour on top.
export function buildEdges({ nodes: N, lane1: L1, lane2: L2, gate: G, split = 4 }) {
  const last = N.length - 1;
  const top = (N[0].b + L1.t) / 2;
  const bot = (L1.b + N[last].t) / 2;
  const down = (i) => [i + 1, `M${N[i].cx} ${N[i].b}V${N[i + 1].t - A}`];
  const range = (from, to) => Array.from({ length: Math.max(0, to - from) }, (_, k) => down(from + k));
  return [
    [split, elbow(N[0].cx, N[0].b, L2.cx, L2.t - A, top)],
    [1, elbow(N[0].cx, N[0].b, L1.cx, L1.t - A, top)],
    ...range(1, split - 1),
    [split, `M${L1.r} ${G.cy}H${L2.l - A}`],
    ...range(split, last - 1),
    [last, elbow(L1.cx, L1.b, N[last].cx, N[last].t - A, bot)],
    [last, elbow(L2.cx, L2.b, N[last].cx, N[last].t - A, bot)],
  ];
}

// A connector is finished before the current stage, "live" (animated) leading into it.
export function edgeState(to, current) {
  return { done: to < current, live: to === current, arrow: to <= current ? 'on' : 'off' };
}

// Keyboard on the step tabs: arrows move one stage, Home/End jump. Returns the new index, or null.
export function keyTarget(key, current, count) {
  const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[key];
  if (move) return clamp(current + move, count);
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return null;
}

export const clamp = (i, count) => Math.max(0, Math.min(count - 1, i));

// Progress through the stages, 0..1 (drives the little bar in the card footer).
export const progress = (current, count) => current / (count - 1);

// Left scroll that centres a chip in the swipeable rail.
export const centreScroll = (itemLeft, itemWidth, railWidth) => itemLeft - (railWidth - itemWidth) / 2;
