'use strict';

const { requiredKeys, describeMissing } = require('../look-render/renders');
const { publishedRenderKeys } = require('../look-render/store');

// Lists tied to code (design D6): the washes, sizes and shipping methods keep their keys, because the calculator and
// the first selection name them. Garments, fabrics and colours are the editor's to add, remove and re-key.
const KNOWN = {
  washes: ['raw', 'rinse', 'enzyme', 'stone', 'bleach'],
  sizeTypes: ['standard', 'extended', 'plus', 'petite-tall'],
  shippingMethods: ['fob', 'sea', 'air', 'express'],
};
const KEY_PATTERN = /^[a-z0-9-]+$/;
const TYPES = ['top', 'bottom', 'full'];
const QUOTE_LINK = /^\/(quote|products|contact)([/?#].*)?$/;

function check(label, list, expected, problems) {
  const keys = list.map((x) => x?.key);
  const missing = expected.filter((k) => !keys.includes(k));
  const unknown = keys.filter((k) => !expected.includes(k));
  const repeated = keys.filter((k, i) => keys.indexOf(k) !== i);
  if (missing.length) problems.push(`${label}: missing ${missing.join(', ')}`);
  if (unknown.length) problems.push(`${label}: "${[...new Set(unknown)].join(', ')}" is not an option the calculator knows`);
  if (repeated.length) problems.push(`${label}: ${[...new Set(repeated)].join(', ')} appears more than once`);
}

// An editable list: at least `min` entries, keys in the safe pattern and unique.
function checkKeys(label, list, problems, min = 1) {
  if (list.length < min) problems.push(`${label}: needs at least ${min}`);
  const keys = list.map((x) => x?.key);
  const bad = keys.filter((k) => typeof k !== 'string' || !KEY_PATTERN.test(k));
  if (bad.length) problems.push(`${label}: key "${[...new Set(bad)].join(', ')}" may only use lowercase letters, digits and dashes`);
  const repeated = keys.filter((k, i) => k && keys.indexOf(k) !== i);
  if (repeated.length) problems.push(`${label}: ${[...new Set(repeated)].join(', ')} appears more than once`);
}

// -> list of readable problems; empty when the data is fine. Only the lists present in `data` are checked,
// so a partial update (one list) is not rejected for the others.
function validateBuilder(data = {}) {
  const problems = [];
  for (const [field, expected] of Object.entries(KNOWN)) {
    if (Array.isArray(data[field])) check(field, data[field], expected, problems);
  }
  if (Array.isArray(data.garments)) {
    checkKeys('garments', data.garments, problems);
    for (const g of data.garments) {
      if (g?.type != null && !TYPES.includes(g.type)) problems.push(`garments ${g.key}: type must be top, bottom or full`);
      if (g?.quoteLink && !QUOTE_LINK.test(g.quoteLink)) problems.push(`garments ${g.key}: quote link must start with /quote, /products or /contact`);
    }
    const start = (type) => data.garments.filter((g) => g?.initial && g.type === type);
    for (const type of TYPES) {
      if (start(type).length > 1) problems.push(`garments: only one ${type} can be the initial selection`);
    }
    if (start('full').length && (start('top').length || start('bottom').length)) {
      problems.push('garments: a full piece cannot be the initial selection together with a top or bottom');
    }
  }
  if (Array.isArray(data.fabrics)) {
    checkKeys('fabrics', data.fabrics, problems);
    for (const fabric of data.fabrics) {
      if (Array.isArray(fabric?.colours)) checkKeys(`fabrics ${fabric.key} colours`, fabric.colours, problems);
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

// Publish rule (design D5): every render the builder can select must exist. `have` = Set of render keys.
// -> readable lines grouped by fabric; empty when complete.
function missingRenders(builder, have) {
  const missing = [...new Set(requiredKeys(builder))].filter((k) => !have.has(k));
  return describeMissing(missing);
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

// Only keys are needed to work out the required renders.
const SHAPE = { garments: { fields: ['key', 'type'] }, fabrics: { fields: ['key'], populate: { colours: { fields: ['key'] } } } };

const refuse = (problems) => {
  const { ValidationError } = require('@strapi/utils').errors;
  throw new ValidationError(`Product Builder not saved. ${problems.join('. ')}.`);
};

function refuseMissing(builder, have) {
  const lines = missingRenders(builder, have);
  if (lines.length) refuse([`Cannot publish: Look Renders are missing (add and publish them first). ${lines.join('; ')}`]);
}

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

    // Publishing needs every required render (design D5). A draft may be incomplete.
    if (action === 'publish') {
      const draft = await docs().findOne({ documentId: params.documentId, status: 'draft', populate: SHAPE });
      if (draft) refuseMissing(draft, await publishedRenderKeys(strapi));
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
      // A save that publishes at once (the seed does) carries the same rule.
      if (params.status === 'published') {
        const self = action === 'update' ? await docs().findOne({ documentId: params.documentId, status: 'draft', populate: SHAPE }) : null;
        const shape = { garments: params.data?.garments ?? self?.garments, fabrics: params.data?.fabrics ?? self?.fabrics };
        refuseMissing(shape, await publishedRenderKeys(strapi));
      }
    }
    return next();
  });
}

module.exports = { validateBuilder, validateEntries, missingRenders, categoryOf, registerBuilderValidation, KNOWN, KEY_PATTERN };
