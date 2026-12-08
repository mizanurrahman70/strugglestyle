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

// The nine connectors of the chart. `rects` are boxes relative to the chart:
// { nodes: [8 x {cx,cy,l,r,t,b}], lane1, lane2, gate }.
// Each edge is [stage it leads to, path]. Later-stage edges come first so shared trunks show the
// progressed colour on top.
export function buildEdges({ nodes: N, lane1: L1, lane2: L2, gate: G }) {
  const top = (N[0].b + L1.t) / 2;
  const bot = (L1.b + N[7].t) / 2;
  return [
    [4, elbow(N[0].cx, N[0].b, L2.cx, L2.t - A, top)],
    [1, elbow(N[0].cx, N[0].b, L1.cx, L1.t - A, top)],
    [2, `M${N[1].cx} ${N[1].b}V${N[2].t - A}`],
    [3, `M${N[2].cx} ${N[2].b}V${N[3].t - A}`],
    [4, `M${L1.r} ${G.cy}H${L2.l - A}`],
    [5, `M${N[4].cx} ${N[4].b}V${N[5].t - A}`],
    [6, `M${N[5].cx} ${N[5].b}V${N[6].t - A}`],
    [7, elbow(L1.cx, L1.b, N[7].cx, N[7].t - A, bot)],
    [7, elbow(L2.cx, L2.b, N[7].cx, N[7].t - A, bot)],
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
