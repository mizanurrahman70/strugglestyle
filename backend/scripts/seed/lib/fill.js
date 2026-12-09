'use strict';

// A builder that already exists (seeded before pictures were in the CMS) keeps what the editor changed, but gets
// the pictures and fields it lacks: tiles, swatches, small swatches, the quote link and the initial selection (design D9).
// `existing` = the populated entry; `desired` = the seed's data with media already resolved to ids.
// -> the patch ({ garments, fabrics }) or null when nothing is missing, so a second run changes nothing.
const idOf = (m) => (m && typeof m === 'object' ? m.id : m) ?? undefined;
const pick = (have, want) => (idOf(have) !== undefined ? idOf(have) : want);

function fillBuilderPictures(existing, desired) {
  let changed = false;
  const mark = (have, next) => {
    if (idOf(have) === undefined && next !== undefined && next !== null) changed = true;
  };
  const anyInitial = (existing.garments || []).some((g) => g.initial);
  const want = Object.fromEntries((desired.garments || []).map((g) => [g.key, g]));
  const wantFabric = Object.fromEntries((desired.fabrics || []).map((f) => [f.key, f]));

  const garments = (existing.garments || []).map((g) => {
    const w = want[g.key] || {};
    mark(g.tile, w.tile);
    if (!g.quoteLink && w.quoteLink) changed = true;
    if (!anyInitial && w.initial) changed = true;
    return { ...g, tile: pick(g.tile, w.tile), quoteLink: g.quoteLink || w.quoteLink, initial: anyInitial ? g.initial : !!w.initial };
  });
  const fabrics = (existing.fabrics || []).map((f) => {
    const wf = wantFabric[f.key] || {};
    const wc = Object.fromEntries((wf.colours || []).map((c) => [c.key, c]));
    return {
      ...f,
      colours: (f.colours || []).map((c) => {
        const w = wc[c.key] || {};
        mark(c.swatch, w.swatch);
        mark(c.smallSwatch, w.smallSwatch);
        return { ...c, swatch: pick(c.swatch, w.swatch), smallSwatch: pick(c.smallSwatch, w.smallSwatch) };
      }),
    };
  });
  return changed ? { garments, fabrics } : null;
}

module.exports = { fillBuilderPictures };
