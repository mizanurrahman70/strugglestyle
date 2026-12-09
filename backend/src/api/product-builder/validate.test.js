'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateBuilder, validateEntries, missingRenders, categoryOf, KNOWN } = require('./validate');

const keys = (list) => list.map((key) => ({ key }));
const valid = () => ({
  garments: [{ key: 'shirt', type: 'top', initial: true }, { key: 'pants', type: 'bottom', initial: true }, { key: 'dress', type: 'full' }],
  fabrics: [{ key: 'ss-w06', colours: keys(['white', 'sky']) }, { key: 'ss-s07', colours: keys(['black']) }],
  washes: keys(KNOWN.washes),
  sizeTypes: keys(KNOWN.sizeTypes),
  shippingMethods: keys(KNOWN.shippingMethods),
});

test('a valid save is accepted', () => assert.deepEqual(validateBuilder(valid()), []));
test('a partial save only checks the lists it carries', () => {
  assert.deepEqual(validateBuilder({ washes: keys(KNOWN.washes) }), []);
  assert.deepEqual(validateBuilder({}), []);
});
test('garments, fabrics and colours can be added, removed and re-keyed', () => {
  const d = valid();
  d.garments.push({ key: 'jacket', type: 'top' });
  d.fabrics.push({ key: 'linen-1', colours: keys(['natural']) });
  d.fabrics[0].colours.pop();
  assert.deepEqual(validateBuilder(d), []);
});
test('a duplicated garment, fabric or colour key is rejected', () => {
  const d = valid();
  d.garments.push({ key: 'shirt', type: 'top' });
  d.fabrics[0].colours.push({ key: 'white' });
  d.fabrics.push({ key: 'ss-s07', colours: keys(['black']) });
  const text = validateBuilder(d).join();
  assert.match(text, /garments: shirt appears more than once/);
  assert.match(text, /fabrics ss-w06 colours: white appears more than once/);
  assert.match(text, /fabrics: ss-s07 appears more than once/);
});
test('keys use lowercase letters, digits and dashes', () => {
  const d = valid();
  d.garments[0].key = 'Shirt 1';
  assert.match(validateBuilder(d).join(), /garments: key "Shirt 1" may only use/);
});
test('a builder needs a garment, a fabric and a colour per fabric', () => {
  assert.match(validateBuilder({ garments: [] }).join(), /garments: needs at least 1/);
  assert.match(validateBuilder({ fabrics: [] }).join(), /fabrics: needs at least 1/);
  assert.match(validateBuilder({ fabrics: [{ key: 'a', colours: [] }] }).join(), /fabrics a colours: needs at least 1/);
});
test('garment type, quote link and initial selection are checked', () => {
  const d = valid();
  d.garments[0].type = 'hat';
  d.garments[1].quoteLink = 'https://elsewhere.test';
  assert.match(validateBuilder(d).join(), /type must be top, bottom or full/);
  assert.match(validateBuilder(d).join(), /quote link must start with/);
  const ok = valid();
  ok.garments[1].quoteLink = '/quote?from=builder';
  assert.deepEqual(validateBuilder(ok), []);
  const two = valid();
  two.garments.push({ key: 'blazer', type: 'top', initial: true });
  assert.match(validateBuilder(two).join(), /only one top can be the initial selection/);
  const mixed = valid();
  mixed.garments[2].initial = true;
  assert.match(validateBuilder(mixed).join(), /full piece cannot be the initial selection together/);
});
test('the calculator-bound lists keep their keys', () => {
  const d = valid(); d.washes.pop();
  assert.match(validateBuilder(d)[0], /washes: missing bleach/);
  const e = valid(); e.shippingMethods.push({ key: 'drone' });
  assert.match(validateBuilder(e).join(), /shippingMethods: "drone" is not an option/);
});
test('ranges must make sense', () => {
  assert.equal(validateBuilder({ gsmMin: 400, gsmMax: 60 }).length, 1);
  assert.equal(validateBuilder({ sampleDaysMin: 10, sampleDaysMax: 7 }).length, 1);
  assert.equal(validateBuilder({ garments: [{ key: 'shirt', type: 'top', leadMin: 60, leadMax: 40 }, ...valid().garments.slice(1)] }).length, 1);
});

// --- Publish needs the required renders -----------------------------------------------------------
test('missing renders are listed grouped by fabric, and a complete set is accepted', () => {
  const b = valid();
  const { requiredKeys } = require('../look-render/renders');
  const all = new Set(requiredKeys(b));
  assert.deepEqual(missingRenders(b, all), []);
  const some = new Set(all);
  some.delete('shirt|pants|ss-w06|white|sky');
  some.delete('none|pants|ss-s07||black');
  const lines = missingRenders(b, some);
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^ss-w06: 1 missing, e\.g\. shirt \+ pants \(white \+ sky\)$/);
  assert.match(lines[1], /^ss-s07: 1 missing, e\.g\. pants \(black\)$/);
  assert.match(require('../look-render/renders').describeMissing([...all], 3)[0], /, \.\.\.$/); // long lists are capped
});

// --- Entries: one default, at most one per category ---------------------------------------------
const entry = (documentId, categoryId = null) => ({ documentId, categoryId });

test('a first default and a first entry for a category are accepted', () => {
  assert.deepEqual(validateEntries({ categoryId: null, others: [] }), []);
  assert.deepEqual(validateEntries({ categoryId: 'denim', others: [entry('d')] }), []);
});
test('a second default is rejected', () => {
  assert.match(validateEntries({ categoryId: null, others: [entry('d'), entry('x', 'denim')] })[0], /already a default/);
});
test('a second entry for the same category is rejected, another category is fine', () => {
  const others = [entry('d'), entry('x', 'denim')];
  assert.match(validateEntries({ categoryId: 'denim', others })[0], /already has its own/);
  assert.deepEqual(validateEntries({ categoryId: 'woven', others }), []);
});
test('the category of a save: id, object, admin connect/disconnect, cleared, untouched', () => {
  assert.equal(categoryOf({ category: 'abc' }), 'abc');
  assert.equal(categoryOf({ category: { documentId: 'abc' } }), 'abc');
  assert.equal(categoryOf({ category: { connect: [{ documentId: 'abc' }], disconnect: [] } }), 'abc');
  assert.equal(categoryOf({ category: { set: [{ documentId: 'abc' }] } }), 'abc');
  assert.equal(categoryOf({ category: null }), null);
  assert.equal(categoryOf({ category: { connect: [], disconnect: [{ documentId: 'abc' }] } }), null);
  assert.equal(categoryOf({ name: 'x' }), undefined);
  assert.equal(categoryOf(undefined), undefined);
});

// The middleware against a tiny fake document store.
function fakeStrapi(entries) {
  let middleware;
  const docs = {
    findMany: async () => entries.map((e) => ({ documentId: e.documentId, category: e.categoryId ? { documentId: e.categoryId } : null })),
    findOne: async ({ documentId }) => {
      const e = entries.find((x) => x.documentId === documentId);
      return e && { documentId, category: e.categoryId ? { documentId: e.categoryId } : null };
    },
  };
  const strapi = { documents: Object.assign(() => docs, { use: (fn) => (middleware = fn) }) };
  require('./validate').registerBuilderValidation(strapi);
  const run = (action, params, uid = 'api::product-builder.product-builder') => middleware({ uid, action, params }, async () => 'saved');
  return { run };
}

test('middleware: create and update follow the entry rules', async () => {
  const { run } = fakeStrapi([entry('d'), entry('den', 'denim')]);
  assert.equal(await run('create', { data: { name: 'Woven', category: 'woven' } }), 'saved');
  await assert.rejects(run('create', { data: { name: 'Denim 2', category: 'denim' } }), /already has its own/);
  await assert.rejects(run('create', { data: { name: 'Default 2' } }), /already a default/);
  assert.equal(await run('update', { documentId: 'den', data: { name: 'Denim', category: 'denim' } }), 'saved'); // itself is not a clash
  assert.equal(await run('update', { documentId: 'den', data: { name: 'Denim edit' } }), 'saved'); // category untouched
  await assert.rejects(run('update', { documentId: 'den', data: { category: null } }), /already a default/);
});
test('middleware: the default cannot be deleted, a category entry can', async () => {
  const { run } = fakeStrapi([entry('d'), entry('den', 'denim')]);
  await assert.rejects(run('delete', { documentId: 'd' }), /default entry .* cannot be deleted/);
  assert.equal(await run('delete', { documentId: 'den' }), 'saved');
});
test('middleware: other content types pass through, content problems are still refused', async () => {
  const { run } = fakeStrapi([entry('d')]);
  assert.equal(await run('create', { data: {} }, 'api::category.category'), 'saved');
  const bad = valid(); bad.garments.push({ key: 'shirt', type: 'top' });
  await assert.rejects(run('update', { documentId: 'd', data: bad }), /garments: shirt appears more than once/);
});
