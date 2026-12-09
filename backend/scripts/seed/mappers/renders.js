'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { media, UID } = require('../lib/markers');
const { DATA_DIR } = require('../lib/load-data');
const { renderKey } = require('../../../src/api/look-render/renders');

const LOOKS_DIR = path.join(DATA_DIR, '..', 'public', 'products', 'woven', 'looks');
const DIR_SRC = 'products/woven/looks';

// "shirt-pants-ss-w06-white-sky.webp" -> { first, second, fabric, colourFirst, colourSecond } or null.
// Colour ids can contain dashes (mid-wash), so the name is parsed against the builder's own ids, longest first (design D9).
function parseRenderName(file, builder) {
  const stem = file.replace(/\.webp$/, '');
  const fabrics = [...builder.fabrics].sort((a, b) => b.id.length - a.id.length);
  for (const fabric of fabrics) {
    const at = stem.indexOf(`-${fabric.id}-`);
    if (at < 0) continue;
    const slots = stem.slice(0, at);
    const rest = stem.slice(at + fabric.id.length + 2);
    const ids = ['none', ...builder.garments.map((g) => g.id)];
    const pair = ids.flatMap((a) => ids.map((b) => [a, b])).find(([a, b]) => `${a}-${b}` === slots && !(a === 'none' && b === 'none'));
    if (!pair) return null;
    const colours = fabric.colours.map((c) => c[0]);
    let c1;
    let c2;
    if (colours.includes(rest)) c1 = c2 = rest;
    else {
      const split = colours.flatMap((a) => colours.map((b) => [a, b])).find(([a, b]) => `${a}-${b}` === rest);
      if (!split) return null;
      [c1, c2] = split;
    }
    const [first, second] = pair;
    return {
      first,
      second: second === 'none' ? undefined : second,
      fabric: fabric.id,
      colourFirst: first === 'none' ? undefined : c1,
      colourSecond: second === 'none' ? undefined : first === 'none' ? c1 : c2,
    };
  }
  return null;
}

// -> { items, skipped }: one Look Render per file the site ships for a builder fabric. Files for any other fabric
// (the unused ss-d01) or with a name that does not parse are skipped and reported; the rest still load.
function parseRenders(data, files = fs.readdirSync(LOOKS_DIR)) {
  const builder = data.productBuilder?.productBuilders?.woven;
  if (!builder) return { items: [], skipped: [] };
  const items = [];
  const skipped = [];
  for (const file of files.filter((f) => f.endsWith('.webp')).sort()) {
    const fields = parseRenderName(file, builder);
    if (!fields) {
      skipped.push(file);
      continue;
    }
    const key = renderKey(fields);
    items.push({
      kind: 'collection',
      uid: UID.lookRender,
      keyField: 'key',
      key,
      // Found by key in code, so an empty slot stored as null or '' is still one combination.
      find: async (docs) => (await docs.findMany({ filters: { fabric: fields.fabric }, limit: 500 })).find((r) => renderKey(r) === key) ?? null,
      data: { ...fields, image: media(`${DIR_SRC}/${file}`, file.replace(/\.webp$/, '').replace(/-/g, ' ')) },
    });
  }
  return { items, skipped };
}

const mapRenders = (data) => parseRenders(data).items;

module.exports = { mapRenders, parseRenders, parseRenderName };
