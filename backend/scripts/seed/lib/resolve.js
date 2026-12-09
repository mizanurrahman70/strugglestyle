'use strict';
const { isMedia, isRel } = require('./markers');

// Walks mapped data and swaps media and relation markers for real ids.
// Anything that cannot be resolved (missing file, unknown relation target) is dropped
// from the data, so the field is left empty instead of failing the whole entry.
// `ctx` = { getMedia(src, alt) -> id|null, getDocumentId(uid, field, value) -> documentId|null }
async function resolve(value, ctx) {
  if (Array.isArray(value)) {
    const items = await Promise.all(value.map((v) => resolve(v, ctx)));
    return items.filter((v) => v !== undefined && v !== null);
  }
  if (isMedia(value)) return (await ctx.getMedia(value.$media, value.alt)) ?? undefined;
  if (isRel(value)) {
    const { uid, field, value: v } = value.$rel;
    return (await ctx.getDocumentId(uid, field, v)) ?? undefined;
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const r = await resolve(v, ctx);
      if (r !== undefined) out[k] = r;
    }
    return out;
  }
  return value;
}

module.exports = { resolve };
