// Lookbook ring maths and labels as pure functions (design D10), ported from the legacy ring script.

const pad2 = (n) => String(n).padStart(2, '0');

// Degrees between neighbouring looks.
export const stepAngle = (count) => 360 / count;

// Horizontal radius of the ring for a stage of `width` px.
export const ringRadius = (width) => Math.min(width * 0.44, 640);

// Where look `index` sits when the ring is turned to `rot` degrees: position, size, stacking and blur.
export function lookPose({ index, count, rot, radius, height }) {
  const angle = ((index * stepAngle(count) + rot) * Math.PI) / 180;
  const z = Math.cos(angle);
  const scale = 0.46 + Math.pow((z + 1) / 2, 3) * 0.86;
  return {
    z,
    x: Math.sin(angle) * radius,
    y: (1 - z) * -height * 0.24,
    scale,
    zIndex: Math.round((z + 1) * 100),
    opacity: 0.55 + (z + 1) * 0.225,
    filter: z < 0.5 ? `blur(${(0.5 - z) * 0.9}px) saturate(${0.75 + (z + 1) * 0.12})` : 'none',
  };
}

// The index of the look closest to the viewer (largest z; the first one wins a tie).
export function frontIndex(count, rot) {
  let best = 0;
  let bestZ = -Infinity;
  for (let i = 0; i < count; i += 1) {
    const z = Math.cos(((i * stepAngle(count) + rot) * Math.PI) / 180);
    if (z > bestZ) {
      bestZ = z;
      best = i;
    }
  }
  return best;
}

// Rotation target that rests exactly on a look.
export const snapTarget = (rot, step) => Math.round(rot / step) * step;

// One arrow step from the nearest resting look: +1 is the previous look, -1 the next.
export const arrowTarget = (target, step, direction) => Math.round(target / step) * step + direction * step;

// Rotation target that brings look `index` to the front by the shortest way round.
export function targetForLook(target, step, count, index) {
  const current = Math.round(target / step);
  let delta = (-index - current) % count;
  if (delta > count / 2) delta -= count;
  if (delta < -count / 2) delta += count;
  return (current + delta) * step;
}

// "01 / 10" counter and "Look 01 of 10" label.
export const counterParts = (index, count) => [pad2(index + 1), pad2(count)];
export const lookLabel = (index, count) => `Look ${pad2(index + 1)} of ${pad2(count)}`;

// The legacy panel read the MOQ with parseInt, so "1,000 pcs" reads as 1 and "Included" is skipped.
// Kept as is, so the panel matches the legacy page (see the note in the task 8.1 report).
export function lowestMoq(pieces) {
  const lowest = Math.min(...pieces.map((p) => parseInt(p.moq, 10) || Infinity));
  return `${lowest.toLocaleString('en-US')} pcs`;
}

// The "MOQ" figure beside a piece: "1,000 pcs" shows "1,000"; "Included" stays.
export const pieceMoq = (moq) => moq.replace(' pcs', '');

// Quote hand-off for the front look.
export const quoteQuery = (look) => ({ look: look.name, category: look.category });
