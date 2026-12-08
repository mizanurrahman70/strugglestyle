// Shrinks the home page's heavy source images (Lighthouse: hero photos were 3840px, ~2 MB each).
// Run from the project root: `node scripts/assets/images/optimize_images.mjs`.
// Each original is moved to image-originals/ (same path as under public/), so nothing is lost and a
// second run skips files that are already done. Uses sharp, which Next.js already installs.
import { copyFileSync, existsSync, mkdirSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const PUBLIC = 'public';
const BACKUP = 'image-originals';
const MAX_WIDTH = 1920;
// Sources are stored at q80: next/image re-encodes them at q75 when serving, so the extra headroom
// keeps that second pass from stacking artifacts. Output still lands at ~180-330 KB per hero.
const PHOTO = { quality: 80, effort: 6 };

// [source, output]. Output null = rewrite in place, same name and format (the path is pinned by a
// legacy parity test, so only the pixels may change).
const JOBS = [
  ...['finished-garments.jpg', 'raw-materials.jpg', 'production.jpg', 'clean-energy.jpg', 'shipping.png'].map(
    (f) => [`images/heros/${f}`, `images/heros/${f.replace(/\.\w+$/, '.webp')}`],
  ),
  ...['finished-garments.jpg', 'raw-materials.jpg', 'production.jpg', 'clean-energy.png', 'shipping.png'].map(
    (f) => [`images/heros/mobile/${f}`, `images/heros/mobile/${f.replace(/\.\w+$/, '.webp')}`],
  ),
  ['images/heros/shipping1.jpg', null],
];
// Logos: already ~2x their display size, so only the format changes (lossless keeps the edges crisp).
const LOGOS = ['leed-gold', 'bsci', 'sedex', 'rsc', 'iso-9001', 'oeko-tex-100', 'wrap'].map(
  (f) => [`images/certs/${f}.png`, `images/certs/${f}.webp`],
);
// Shared with the manufacturing page's step 8, which a test pins to this .png: keep it, back it up.
const KEEP = ['images/heros/shipping.png'];

const kb = (n) => `${Math.round(n / 1024)} KB`;

function backup(rel, move) {
  const to = join(BACKUP, rel);
  if (existsSync(to)) return to;
  mkdirSync(dirname(to), { recursive: true });
  (move ? renameSync : copyFileSync)(join(PUBLIC, rel), to);
  return to;
}

async function run(rel, out, encode) {
  const src = join(PUBLIC, rel);
  const done = out ? existsSync(join(PUBLIC, out)) : existsSync(join(BACKUP, rel));
  if (done) return console.log(`skip  ${rel} (already done)`);
  const before = statSync(src).size;
  const pipeline = sharp(src).resize({ width: MAX_WIDTH, withoutEnlargement: true });
  const buffer = await encode(pipeline).toBuffer();
  const original = backup(rel, !KEEP.includes(rel));
  writeFileSync(join(PUBLIC, out ?? rel), buffer);
  console.log(`done  ${rel} -> ${out ?? rel}: ${kb(before)} -> ${kb(buffer.length)} (original: ${original})`);
}

for (const [rel, out] of JOBS) {
  await run(rel, out, (p) => (out ? p.webp(PHOTO) : p.jpeg({ quality: 82, mozjpeg: true })));
}
for (const [rel, out] of LOGOS) await run(rel, out, (p) => p.webp({ lossless: true, effort: 6 }));
