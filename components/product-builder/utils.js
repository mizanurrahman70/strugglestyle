// Look composition rules and path builders as pure functions (design D10), ported from the legacy script.
// `cat` is the product catalogue (data/productBuilder.js); `sel` is the selection:
//   { full, top, bottom, fabric, colours: { [garmentId]: colourId }, wash, size }
import { mediaUrl } from '../../utils/media.js';

export const fill = (template, vars) => template.replace(/\{(\w+)\}/g, (_, name) => vars[name]);
export const byId = (list) => Object.fromEntries(list.map((item) => [item.id, item]));

// The starting selection. A style (denim style bar) puts its own top and bottom on the avatar.
export function initialSelection(cat, style = null) {
  const { initial } = cat;
  return {
    full: null,
    top: style ? style.top : initial.top,
    bottom: style ? style.bottom : initial.bottom,
    fabric: initial.fabric,
    colours: Object.fromEntries(cat.garments.map((g) => [g.id, initial.colour])),
    wash: 'rinse',
    size: 'standard',
  };
}

export const fabricOf = (cat, sel) => cat.fabrics.find((f) => f.id === sel.fabric);
export const garmentOf = (cat, id) => cat.garments.find((g) => g.id === id);
export const washOf = (cat, sel) => cat.washes.find((w) => w[0] === sel.wash);
export const sizeOf = (cat, sel) => cat.sizeTypes.find((s) => s[0] === sel.size);

// The garments on the avatar: a full piece, or a top and/or a bottom.
export const worn = (cat, sel) => [sel.full, sel.top, sel.bottom].filter(Boolean).map((id) => garmentOf(cat, id));
export const isWorn = (sel, id) => [sel.full, sel.top, sel.bottom].includes(id);

export const colourOf = (cat, sel, id) => sel.colours[id] ?? fabricOf(cat, sel).colours[0][0];
export function colourLabelOf(cat, sel, id) {
  const f = fabricOf(cat, sel);
  const c = colourOf(cat, sel, id);
  return (f.colours.find(([cid]) => cid === c) || f.colours[0])[1];
}
export const colourSummary = (cat, sel) =>
  [...new Set(worn(cat, sel).map((g) => colourLabelOf(cat, sel, g.id)))].join(' / ');

// Swatch image for a fabric and colour: the full size (floating card) or the small one (chips, rows).
export const swatchUrl = (cat, fabricId, colourId) =>
  mediaUrl(fill(cat.swatch, { fabric: fabricId, colour: colourId }));
export const swatchSmallUrl = (cat, fabricId, colourId) =>
  swatchUrl(cat, fabricId, colourId).replace('.webp', '-sm.webp');

// The render for a pair of garments ('none' for an empty slot). Colours default to the selection's;
// two different colours read "first-second", and an empty slot leaves only the other garment's colour.
export function lookUrl(cat, sel, first, second, fabricId = sel.fabric, c1, c2) {
  const one = c1 === undefined && first !== 'none' ? colourOf(cat, sel, first) : c1;
  const two = c2 === undefined && second !== 'none' ? colourOf(cat, sel, second) : c2;
  const colour = first === 'none' ? two : second === 'none' ? one : one === two ? one : `${one}-${two}`;
  return mediaUrl(fill(cat.look, { first, second, fabric: fabricId, colour }));
}
export const currentPair = (sel) => [sel.full || sel.top || 'none', sel.bottom || 'none'];
export const currentLookUrl = (cat, sel) => lookUrl(cat, sel, ...currentPair(sel));

// A garment's own tile: just that piece, in its colour.
export const tileUrl = (cat, sel, g) =>
  g.type === 'bottom'
    ? lookUrl(cat, sel, 'none', g.id, sel.fabric, undefined, colourOf(cat, sel, g.id))
    : lookUrl(cat, sel, g.id, 'none', sel.fabric, colourOf(cat, sel, g.id), undefined);

export function lookName(cat, sel) {
  const names = worn(cat, sel).map((g) => g.label.toLowerCase());
  return `${fabricOf(cat, sel).short} ${names.join(' & ')}`.replace(/^./, (c) => c.toUpperCase());
}

// Style code, e.g. "SS-SHPT-PO-WHI".
export function lookCode(cat, sel) {
  const w = worn(cat, sel);
  const colours = [...new Set(w.map((g) => colourOf(cat, sel, g.id).slice(0, 3).toUpperCase()))];
  return `SS-${w.map((g) => g.code).join('')}-${fabricOf(cat, sel).code}-${colours.join('-')}`;
}

export const lookMoq = (cat, sel) => Math.max(...worn(cat, sel).map((g) => g.moq));
export const lookCm = (cat, sel) =>
  +worn(cat, sel)
    .reduce((a, g) => a + g.cm, 0)
    .toFixed(2);

// Picking a garment. A full piece replaces the top and bottom; a top or bottom replaces a full piece; picking
// the worn one again takes it off. The avatar always wears something, so taking off the last garment is ignored.
export function pickGarment(cat, sel, id) {
  const { type } = garmentOf(cat, id);
  const next = { ...sel };
  if (type === 'full') {
    next.full = sel.full === id ? null : id;
    next.top = next.bottom = null;
  } else {
    next.full = null;
    next[type] = sel[type] === id ? null : id;
  }
  return !next.full && !next.top && !next.bottom ? sel : next;
}

// Picking a fabric keeps each garment's colour when the new fabric offers it, otherwise starts on its first colour.
export function pickFabric(cat, sel, fabricId) {
  if (fabricId === sel.fabric) return sel;
  const fabric = cat.fabrics.find((f) => f.id === fabricId);
  const colours = { ...sel.colours };
  cat.garments.forEach((g) => {
    if (!fabric.colours.some(([c]) => c === colours[g.id])) colours[g.id] = fabric.colours[0][0];
  });
  return { ...sel, fabric: fabricId, colours };
}

export const pickColour = (sel, garmentId, colourId) => ({
  ...sel,
  colours: { ...sel.colours, [garmentId]: colourId },
});

// Every look one click away, to warm the cache: other garments in the current colours, and this look with each
// worn garment in its other colours.
export function warmUrls(cat, sel) {
  const ids = (type) => cat.garments.filter((g) => g.type === type).map((g) => g.id);
  const pairs = [
    ...ids('full').map((f) => [f, 'none']),
    ...['none', ...ids('top')].flatMap((t) => ['none', ...ids('bottom')].map((b) => [t, b])),
  ].filter(([t, b]) => t !== 'none' || b !== 'none');
  const [first, second] = currentPair(sel);
  const urls = new Set(pairs.map(([a, b]) => lookUrl(cat, sel, a, b)));
  const addVariants = (id, isFirst) => {
    if (id === 'none') return;
    fabricOf(cat, sel).colours.forEach(([c]) => {
      if (c === colourOf(cat, sel, id)) return;
      urls.add(
        isFirst
          ? lookUrl(cat, sel, first, second, sel.fabric, c, second === 'none' ? undefined : colourOf(cat, sel, second))
          : lookUrl(cat, sel, first, second, sel.fabric, first === 'none' ? undefined : colourOf(cat, sel, first), c),
      );
    });
  };
  addVariants(first, true);
  addVariants(second, false);
  return [...urls];
}
