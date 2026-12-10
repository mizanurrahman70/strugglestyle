// Look composition rules and path builders as pure functions (design D10), ported from the legacy script.
// `cat` is the product catalogue (data/productBuilder.js); `sel` is the selection:
//   { full, top, bottom, fabric, colours: { [garmentId]: colourId }, wash, size }
import { mediaUrl } from '../../utils/media.js';

export const fill = (template, vars) => template.replace(/\{(\w+)\}/g, (_, name) => vars[name]);
export const byId = (list) => Object.fromEntries(list.map((item) => [item.id, item]));

// The starting selection. A style (denim style bar) puts its own top and bottom on the avatar. `initial` names the
// garments worn first (a full piece, or a top and a bottom); the colour is the first fabric's first colour unless given.
// `initial.wash` and `initial.size` name the options chosen first (the CMS marks them); the local data opens on the
// rinse wash and the standard sizes. An option the catalogue does not have falls back to its first one.
export function initialSelection(cat, style = null) {
  const { initial } = cat;
  const fabric = cat.fabrics.find((f) => f.id === initial.fabric) ?? cat.fabrics[0];
  const colour = fabric.colours.some(([c]) => c === initial.colour) ? initial.colour : fabric.colours[0][0];
  const known = (id) => (cat.garments.some((g) => g.id === id) ? id : null);
  return {
    full: style ? null : known(initial.full),
    top: style ? style.top : initial.full ? null : known(initial.top),
    bottom: style ? style.bottom : initial.full ? null : known(initial.bottom),
    fabric: fabric.id,
    colours: Object.fromEntries(cat.garments.map((g) => [g.id, colour])),
    wash: optionId(cat.washes, initial.wash ?? 'rinse'),
    size: optionId(cat.sizeTypes, initial.size ?? 'standard'),
  };
}

// The id when the list has it, else the first option's id. Washes and size types are [id, ...] rows.
const optionId = (rows, id) => (rows.some(([rowId]) => rowId === id) ? id : rows[0][0]);

// A selection after the catalogue changed under it (an editor removed a fabric, a colour or a garment): what is gone is
// replaced by the first fabric, the fabric's first colour, or taken off. Returns the same object when nothing changed.
export function normalizeSelection(cat, sel) {
  const fabric = cat.fabrics.find((f) => f.id === sel.fabric) ?? cat.fabrics[0];
  const colours = { ...sel.colours };
  cat.garments.forEach((g) => {
    if (!fabric.colours.some(([c]) => c === colours[g.id])) colours[g.id] = fabric.colours[0][0];
  });
  const known = (id) => (id && cat.garments.some((g) => g.id === id) ? id : null);
  const next = {
    ...sel,
    fabric: fabric.id,
    colours,
    full: known(sel.full),
    top: known(sel.top),
    bottom: known(sel.bottom),
    wash: optionId(cat.washes, sel.wash),
    size: optionId(cat.sizeTypes, sel.size),
  };
  if (!next.full && !next.top && !next.bottom) return initialSelection(cat);
  const same =
    ['fabric', 'full', 'top', 'bottom', 'wash', 'size'].every((k) => next[k] === sel[k]) &&
    cat.garments.every((g) => colours[g.id] === sel.colours[g.id]);
  return same ? sel : next;
}

export const fabricOf = (cat, sel) => cat.fabrics.find((f) => f.id === sel.fabric) ?? cat.fabrics[0];
export const garmentOf = (cat, id) => cat.garments.find((g) => g.id === id);
export const washOf = (cat, sel) => cat.washes.find((w) => w[0] === sel.wash) ?? cat.washes[0];
export const sizeOf = (cat, sel) => cat.sizeTypes.find((s) => s[0] === sel.size) ?? cat.sizeTypes[0];

// The garments on the avatar: a full piece, or a top and/or a bottom.
export const worn = (cat, sel) => [sel.full, sel.top, sel.bottom].filter(Boolean).map((id) => garmentOf(cat, id));
export const isWorn = (sel, id) => [sel.full, sel.top, sel.bottom].includes(id);

export function colourOf(cat, sel, id) {
  const { colours } = fabricOf(cat, sel);
  return colours.some(([c]) => c === sel.colours[id]) ? sel.colours[id] : colours[0][0];
}
export function colourLabelOf(cat, sel, id) {
  const f = fabricOf(cat, sel);
  const c = colourOf(cat, sel, id);
  return (f.colours.find(([cid]) => cid === c) || f.colours[0])[1];
}
export const colourSummary = (cat, sel) =>
  [...new Set(worn(cat, sel).map((g) => colourLabelOf(cat, sel, g.id)))].join(' / ');

// Pictures come from the CMS when it has one, otherwise from the file the site ships (design D4). `cat.renders`
// maps a render key to its image URL, `cat.swatches` a fabric and colour to { full, small }, `cat.tiles` a garment
// to its tile. All three are absent without the CMS, and the file-name templates then apply, as before.

// The key of a render: first and second garment ('none' for an empty slot), fabric and the colour in each slot
// (empty for an empty slot). The backend builds the same key (api/look-render/renders.js).
export const renderKey = (first, second, fabric, c1, c2) => [first, second, fabric, c1 || '', c2 || ''].join('|');

// `cat.shipped` (CMS only) lists the garments (by slot) and the fabrics' colours the site has files for; a key outside
// it has no file, so it needs an uploaded picture. Without `cat.shipped` (local data) every key has its files.
const fileFor = (cat, garmentIds, fabricId, colourIds) =>
  !cat.shipped ||
  (garmentIds.every((id) => cat.shipped.garments[id] && cat.shipped.garments[id] === garmentOf(cat, id)?.type) &&
    colourIds.every((c) => cat.shipped.fabrics[fabricId]?.includes(c)));

const svg = (body) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(body)}`;
const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// A swatch with no picture yet: a square of the colour itself.
const hexSwatch = (cat, fabricId, colourId) => {
  const hex = cat.fabrics.find((f) => f.id === fabricId)?.colours.find(([id]) => id === colourId)?.[2] ?? '#DDDDDD';
  return svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><rect width="8" height="8" fill="${hex}"/></svg>`);
};

// The avatar when a combination has no picture: a card the size of a render naming the combination, so the editor
// sees on the page which picture to add (the collection's "Avatar pictures").
function missingPicture(cat, garmentIds, fabricId, colourIds) {
  const fabric = cat.fabrics.find((f) => f.id === fabricId);
  const name = (id) => garmentOf(cat, id)?.label ?? id;
  const colour = (id) => fabric?.colours.find(([c]) => c === id)?.[1] ?? id;
  const outfit = escape(garmentIds.map(name).join(' + '));
  const detail = escape(`${fabric?.short ?? fabricId} · ${[...new Set(colourIds)].map(colour).join(' / ')}`);
  return svg(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1230 1890"><rect x="215" y="420" width="800" height="1050" rx="60" fill="#FFFFFF" fill-opacity=".7" stroke="#9A7530" stroke-width="4" stroke-dasharray="18 14"/>` +
      `<g font-family="system-ui,sans-serif" text-anchor="middle" fill="#2B241C"><text x="615" y="860" font-size="64" font-weight="700">Picture missing</text>` +
      `<text x="615" y="960" font-size="46">${outfit}</text><text x="615" y="1035" font-size="40" fill="#6B6359">${detail}</text></g></svg>`,
  );
}

// Swatch image for a fabric and colour: the full size (floating card) or the small one (chips, rows).
const swatchFile = (cat, fabricId, colourId) =>
  fileFor(cat, [], fabricId, [colourId]) ? mediaUrl(fill(cat.swatch, { fabric: fabricId, colour: colourId })) : hexSwatch(cat, fabricId, colourId);
export const swatchUrl = (cat, fabricId, colourId) =>
  cat.swatches?.[`${fabricId}|${colourId}`]?.full || swatchFile(cat, fabricId, colourId);
export const swatchSmallUrl = (cat, fabricId, colourId) => {
  const own = cat.swatches?.[`${fabricId}|${colourId}`];
  if (own?.small || own?.full) return own.small || own.full;
  const file = swatchFile(cat, fabricId, colourId);
  return file.startsWith('data:') ? file : file.replace('.webp', '-sm.webp');
};

// The render for a pair of garments ('none' for an empty slot). Colours default to the selection's;
// two different colours read "first-second", and an empty slot leaves only the other garment's colour.
export function lookUrl(cat, sel, first, second, fabricId = sel.fabric, c1, c2) {
  const one = c1 === undefined && first !== 'none' ? colourOf(cat, sel, first) : c1;
  const two = c2 === undefined && second !== 'none' ? colourOf(cat, sel, second) : c2;
  const cms = cat.renders?.[renderKey(first, second, fabricId, first === 'none' ? '' : one, second === 'none' ? '' : two)];
  if (cms) return cms;
  const ids = [first, second].filter((id) => id !== 'none');
  const colours = [first === 'none' ? null : one, second === 'none' ? null : two].filter(Boolean);
  if (!fileFor(cat, ids, fabricId, colours)) return missingPicture(cat, ids, fabricId, colours);
  const colour = first === 'none' ? two : second === 'none' ? one : one === two ? one : `${one}-${two}`;
  return mediaUrl(fill(cat.look, { first, second, fabric: fabricId, colour }));
}
export const currentPair = (sel) => [sel.full || sel.top || 'none', sel.bottom || 'none'];
export const currentLookUrl = (cat, sel) => lookUrl(cat, sel, ...currentPair(sel));

// A garment's own tile: its CMS tile, else just that piece in its colour.
export const tileUrl = (cat, sel, g) =>
  cat.tiles?.[g.id] ||
  (g.type === 'bottom'
    ? lookUrl(cat, sel, 'none', g.id, sel.fabric, undefined, colourOf(cat, sel, g.id))
    : lookUrl(cat, sel, g.id, 'none', sel.fabric, colourOf(cat, sel, g.id), undefined));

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
