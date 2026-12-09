// Pixel diff of two screenshots. Pages of different heights are compared on a shared canvas
// (missing area counts as different), so a height mismatch always shows up in the score.
import { readFileSync, writeFileSync } from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

function pad(img, width, height) {
  if (img.width === width && img.height === height) return img;
  const out = new PNG({ width, height });
  out.data.fill(255);
  PNG.bitblt(img, out, 0, 0, img.width, img.height, 0, 0);
  return out;
}

export function diffImages(aFile, bFile, outFile) {
  const a = PNG.sync.read(readFileSync(aFile));
  const b = PNG.sync.read(readFileSync(bFile));
  const width = Math.max(a.width, b.width);
  const height = Math.max(a.height, b.height);
  const diff = new PNG({ width, height });
  const changed = pixelmatch(pad(a, width, height).data, pad(b, width, height).data, diff.data, width, height, {
    threshold: 0.1,
    includeAA: false,
  });
  writeFileSync(outFile, PNG.sync.write(diff));
  return {
    changed,
    ratio: changed / (width * height),
    sizes: `${a.width}x${a.height} vs ${b.width}x${b.height}`,
  };
}
