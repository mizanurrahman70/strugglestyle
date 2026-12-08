// Swatch studio logic as pure functions (design D10), ported from legacy index.html "Swatch studio".
export const KIT_MAX = 6;
export const KIT_KEY = 'ss-kit';
export const LOUPE_ZOOM = 3;

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Photo for one colourway: images/swatches/{code}-{colour}.webp, and a -sm copy for small swatches.
export const swatchPhoto = (swatch, colour, small = false) =>
  `/images/swatches/${swatch.code.toLowerCase()}-${slug(swatch.colors[colour][0])}${small ? '-sm' : ''}.webp`;

// The `--c` (colour while the photo loads) and `--img` variables every swatch element reads.
export const swatchStyle = (swatch, colour, small = false) => ({
  '--c': swatch.colors[colour][1],
  '--img': `url('${swatchPhoto(swatch, colour, small)}')`,
});

// Pinked (zig-zag) edge shared by every swatch: a polygon in object-bounding-box units.
export function pinkedPoints(n = 18, depth = 0.022) {
  const p = [];
  for (let i = 0; i < n; i++) p.push([i / n, 0], [(i + 0.5) / n, depth]);
  for (let i = 0; i < n; i++) p.push([1, i / n], [1 - depth, (i + 0.5) / n]);
  for (let i = 0; i < n; i++) p.push([1 - i / n, 1], [1 - (i + 0.5) / n, 1 - depth]);
  for (let i = 0; i < n; i++) p.push([0, 1 - i / n], [depth, 1 - (i + 0.5) / n]);
  return p.map((q) => q.map((v) => +v.toFixed(4)).join(',')).join(' ');
}

// Saved kit (localStorage `ss-kit`): keeps only swatches and colours that still exist, at most KIT_MAX.
export function parseKit(raw, swatches) {
  let saved = [];
  try {
    saved = JSON.parse(raw) || [];
  } catch {
    saved = [];
  }
  if (!Array.isArray(saved)) return [];
  const find = (code) => swatches.find((s) => s.code === code);
  return saved.filter((k) => find(k?.code) && find(k.code).colors[k.c]).slice(0, KIT_MAX);
}

export const kitIndex = (kit, swatch, colour) => kit.findIndex((k) => k.code === swatch.code && k.c === colour);

// "Request swatch kit" link: the quote page with the chosen swatches in the query.
export function kitHref(kit, swatches) {
  if (!kit.length) return '/quote';
  const names = kit.map((k) => {
    const s = swatches.find((x) => x.code === k.code);
    return `${k.code} ${s.colors[k.c][0]}`;
  });
  return `/quote?swatches=${encodeURIComponent(names.join(', '))}`;
}

const clamp = (v) => Math.max(0, Math.min(100, v));

// Where the dye starts spreading: the centre of the clicked colour dot, as a percentage of the swatch.
export function dyeOrigin(swatchRect, dotRect) {
  const x = clamp(((dotRect.left + dotRect.width / 2 - swatchRect.left) / swatchRect.width) * 100);
  const y = clamp(((dotRect.top + dotRect.height / 2 - swatchRect.top) / swatchRect.height) * 100);
  return `${x}% ${y}%`;
}

// The swatch arcs from the card into its kit slot, turning over once in the air.
export function flightFrames(from, to) {
  const dx = to.left + to.width / 2 - from.left - from.width / 2;
  const dy = to.top + to.height / 2 - from.top - from.height / 2;
  const k = to.width / from.width;
  return [
    { transform: 'perspective(800px)' },
    {
      transform: `perspective(800px) translate(${dx * 0.4}px,${dy * 0.4 - 80}px) scale(${(1 + k) / 2.4}) rotate(10deg) rotateY(180deg)`,
      offset: 0.5,
    },
    { transform: `perspective(800px) translate(${dx}px,${dy}px) scale(${k}) rotate(-4deg) rotateY(360deg)` },
  ];
}

// Loupe: a 3x copy of the texture follows the mouse. Returns the loupe's and the texture's transforms.
export function loupeTransforms(rect, x, y, loupeSize, zoom = LOUPE_ZOOM) {
  const half = loupeSize / 2;
  return {
    loupe: `translate(${x - loupeSize / 2}px,${y - loupeSize / 2}px)`,
    inner: `translate(${half - x * zoom}px,${half - y * zoom}px) scale(${zoom})`,
    width: `${rect.width}px`,
    height: `${rect.height}px`,
  };
}

// Stretch / Weight / Crisp meters shown on the swatch card.
export const meterRows = (s) => [
  ['Stretch', s.stretch],
  ['Weight', s.weight],
  ['Crisp', s.hand],
];

export const addLabel = (has, full) =>
  has ? 'In your kit · Remove' : full ? `Kit is full (${KIT_MAX} swatches)` : 'Add to swatch kit';
