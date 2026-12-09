'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { validateBuilder, validateEntries, categoryOf, KNOWN, COLOURS } = require('./validate');

const keys = (list) => list.map((key) => ({ key }));
const valid = () => ({
  garments: keys(KNOWN.garments),
  fabrics: Object.entries(COLOURS).map(([key, c]) => ({ key, colours: keys(c) })),
  washes: keys(KNOWN.washes),
  sizeTypes: keys(KNOWN.sizeTypes),
  shippingMethods: keys(KNOWN.shippingMethods),
});

test('a save with exactly the known keys is accepted', () => assert.deepEqual(validateBuilder(valid()), []));
test('a partial save only checks the lists it carries', () => {
  assert.deepEqual(validateBuilder({ washes: keys(KNOWN.washes) }), []);
  assert.deepEqual(validateBuilder({}), []);
});
test('a removed entry is rejected', () => {
  const d = valid(); d.garments.pop();
  assert.match(validateBuilder(d)[0], /garments: missing skirt/);
});
test('a duplicated entry is rejected', () => {
  const d = valid(); d.washes.push({ key: 'stone' });
  assert.match(validateBuilder(d).join(), /washes: stone appears more than once/);
});
test('an unknown entry is rejected', () => {
  const d = valid(); d.fabrics.push({ key: 'ss-x99', colours: [] });
  assert.match(validateBuilder(d).join(), /fabrics: "ss-x99" is not an option/);
});
test('a fabric must keep its own colours', () => {
  const d = valid(); d.fabrics[0].colours.pop();
  assert.match(validateBuilder(d).join(), /fabrics ss-w06 colours: missing black/);
});
test('ranges must make sense', () => {
  assert.equal(validateBuilder({ gsmMin: 400, gsmMax: 60 }).length, 1);
  assert.equal(validateBuilder({ sampleDaysMin: 10, sampleDaysMax: 7 }).length, 1);
  assert.equal(validateBuilder({ garments: [{ key: 'shirt', leadMin: 60, leadMax: 40 }, ...keys(KNOWN.garments.slice(1))] }).length, 1);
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
  const bad = valid(); bad.garments.pop();
  await assert.rejects(run('update', { documentId: 'd', data: bad }), /garments: missing skirt/);
});
