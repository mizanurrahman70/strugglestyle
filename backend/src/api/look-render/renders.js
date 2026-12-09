'use strict';

// Pure rules for Look Renders (design D1, D5): the compound key of a render and the set of renders a builder needs.
// The empty slot is written `none`, and its colour is empty. The frontend builds the same key in
// frontend/components/product-builder/utils.js (renderKey), so both sides agree.
const renderKey = ({ first, second, fabric, colourFirst, colourSecond }) =>
  [first || 'none', second || 'none', fabric, colourFirst || '', colourSecond || ''].join('|');

// The renders a builder can select, as keys: for every fabric, every full piece alone, every top alone, every
// bottom alone (one colour each) and every top + bottom pair (every colour for each). `builder` carries
// `garments` [{ key, type }] and `fabrics` [{ key, colours: [{ key }] }].
function requiredKeys(builder = {}) {
  const garments = (builder.garments || []).filter((g) => g?.key);
  const of = (type) => garments.filter((g) => g.type === type).map((g) => g.key);
  const [fulls, tops, bottoms] = [of('full'), of('top'), of('bottom')];
  const keys = [];
  for (const fabric of builder.fabrics || []) {
    const colours = (fabric?.colours || []).map((c) => c?.key).filter(Boolean);
    const add = (first, second, colourFirst, colourSecond) =>
      keys.push(renderKey({ first, second, fabric: fabric.key, colourFirst, colourSecond }));
    for (const c of colours) {
      fulls.forEach((f) => add(f, 'none', c, ''));
      tops.forEach((t) => add(t, 'none', c, ''));
      bottoms.forEach((b) => add('none', b, '', c));
    }
    for (const t of tops) for (const b of bottoms) for (const c1 of colours) for (const c2 of colours) add(t, b, c1, c2);
  }
  return keys;
}

// -> readable lines, grouped by fabric and capped, for the refusal message.
function describeMissing(missing, cap = 12) {
  const byFabric = new Map();
  for (const key of missing) {
    const [first, second, fabric, c1, c2] = key.split('|');
    const garments = [first, second].filter((x) => x !== 'none').join(' + ');
    const colours = [c1, c2].filter(Boolean).join(' + ');
    if (!byFabric.has(fabric)) byFabric.set(fabric, []);
    byFabric.get(fabric).push(`${garments} (${colours})`);
  }
  return [...byFabric].map(([fabric, list]) => {
    const shown = list.slice(0, cap).join(', ');
    return `${fabric}: ${list.length} missing, e.g. ${shown}${list.length > cap ? ', ...' : ''}`;
  });
}

module.exports = { renderKey, requiredKeys, describeMissing };
