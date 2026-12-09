'use strict';

// The builder lists whose entries are tied to rendered images or to code (design D1). An editor may change
// their values but not add, remove or re-identify an entry, so a save must hold exactly these keys, once each.
const KNOWN = {
  garments: ['shirt', 'blazer', 'dress', 'pants', 'skirt'],
  fabrics: ['ss-w06', 'ss-s07'],
  washes: ['raw', 'rinse', 'enzyme', 'stone', 'bleach'],
  sizeTypes: ['standard', 'extended', 'plus', 'petite-tall'],
  shippingMethods: ['fob', 'sea', 'air', 'express'],
};
const COLOURS = {
  'ss-w06': ['white', 'sky', 'sage', 'black'],
  'ss-s07': ['champagne', 'emerald', 'lilac', 'black'],
};

function check(label, list, expected, problems) {
  const keys = list.map((x) => x?.key);
  const missing = expected.filter((k) => !keys.includes(k));
  const unknown = keys.filter((k) => !expected.includes(k));
  const repeated = keys.filter((k, i) => keys.indexOf(k) !== i);
  if (missing.length) problems.push(`${label}: missing ${missing.join(', ')}`);
  if (unknown.length) problems.push(`${label}: "${[...new Set(unknown)].join(', ')}" is not an option the site has pictures for`);
  if (repeated.length) problems.push(`${label}: ${[...new Set(repeated)].join(', ')} appears more than once`);
}

// -> list of readable problems; empty when the data is fine. Only the lists present in `data` are checked,
// so a partial update (one list) is not rejected for the others.
function validateBuilder(data = {}) {
  const problems = [];
  for (const [field, expected] of Object.entries(KNOWN)) {
    if (Array.isArray(data[field])) check(field, data[field], expected, problems);
  }
  for (const fabric of Array.isArray(data.fabrics) ? data.fabrics : []) {
    if (Array.isArray(fabric?.colours) && COLOURS[fabric.key]) {
      check(`fabrics ${fabric.key} colours`, fabric.colours, COLOURS[fabric.key], problems);
    }
  }
  const [min, max] = [data.gsmMin, data.gsmMax];
  if (min != null && max != null && min >= max) problems.push('gsmMin must be lower than gsmMax');
  if (data.sampleDaysMin != null && data.sampleDaysMax != null && data.sampleDaysMin > data.sampleDaysMax) {
    problems.push('sampleDaysMin must not be higher than sampleDaysMax');
  }
  for (const g of Array.isArray(data.garments) ? data.garments : []) {
    if (g?.leadMin != null && g?.leadMax != null && g.leadMin > g.leadMax) problems.push(`garments ${g.key}: leadMin must not be higher than leadMax`);
  }
  return problems;
}

const UID = 'api::product-builder.product-builder';

// The category a save points at: a documentId, `{ documentId }`, or the admin's `{ connect: [...] , disconnect: [...] }`.
// -> a documentId, null (no category), or undefined (the save does not touch the category).
function categoryOf(data = {}) {
  if (!('category' in data)) return undefined;
  const c = data.category;
  if (c == null) return null;
  if (typeof c === 'string') return c;
  if (c.documentId) return c.documentId;
  const picked = c.connect ?? c.set;
  if (Array.isArray(picked)) return picked.length ? (picked.at(-1).documentId ?? picked.at(-1)) : null;
  if (Array.isArray(c.disconnect) && c.disconnect.length) return null;
  return undefined;
}

// Entry rules: one default (no category) and at most one entry per category, and the default stays.
// `others` = the other entries as { documentId, categoryId }. `categoryId` is what this save leaves the entry with.
function validateEntries({ categoryId, others }) {
  const problems = [];
  const clash = others.filter((o) => (o.categoryId ?? null) === (categoryId ?? null));
  if (clash.length) {
    problems.push(categoryId ? 'This category already has its own Product Builder entry. Edit that one, or delete it first' : 'There is already a default Product Builder entry (the one with no category). Edit it, or give this entry a category');
  }
  return problems;
}

const refuse = (problems) => {
  const { ValidationError } = require('@strapi/utils').errors;
  throw new ValidationError(`Product Builder not saved. ${problems.join('. ')}.`);
};

// Document service middleware: runs on every create, update and delete of a Product Builder entry, the seed's included.
function registerBuilderValidation(strapi) {
  const docs = () => strapi.documents(UID);
  const others = async (selfId) =>
    (await docs().findMany({ status: 'draft', populate: { category: { fields: ['documentId'] } }, limit: 100 }))
      .filter((e) => e.documentId !== selfId)
      .map((e) => ({ documentId: e.documentId, categoryId: e.category?.documentId ?? null }));

  strapi.documents.use(async (context, next) => {
    if (context.uid !== UID) return next();
    const { action, params = {} } = context;

    if (action === 'delete') {
      const entry = await docs().findOne({ documentId: params.documentId, status: 'draft', populate: { category: { fields: ['documentId'] } } });
      if (entry && !entry.category) refuse(['The default entry (the one with no category) cannot be deleted. Edit it instead']);
      return next();
    }

    if (action === 'create' || action === 'update') {
      const problems = validateBuilder(params.data);
      const given = categoryOf(params.data);
      // A save that does not mention the category keeps the entry's own; only a change can create a clash.
      let categoryId = given;
      if (given === undefined && action === 'update') {
        const self = await docs().findOne({ documentId: params.documentId, status: 'draft', populate: { category: { fields: ['documentId'] } } });
        categoryId = self?.category?.documentId ?? null;
      }
      if (given !== undefined || action === 'create') {
        problems.push(...validateEntries({ categoryId: categoryId ?? null, others: await others(params.documentId) }));
      }
      if (problems.length) refuse(problems);
    }
    return next();
  });
}

module.exports = { validateBuilder, validateEntries, categoryOf, registerBuilderValidation, KNOWN, COLOURS };
