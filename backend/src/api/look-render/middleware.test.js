'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { registerRenderValidation } = require('./validate');
const { registerBuilderValidation } = require('../product-builder/validate');
const { requiredKeys } = require('./renders');

const RENDER = 'api::look-render.look-render';
const BUILDER = 'api::product-builder.product-builder';
const keys = (list) => list.map((key) => ({ key }));
const parts = (k) => { const [first, second, fabric, c1, c2] = k.split('|'); return { first, second, fabric, colourFirst: c1, colourSecond: c2 }; };

// A fake Strapi: a document store per uid, with draft and published copies, and the middleware chain.
function fake({ renders = [], builders = [] }) {
  const stores = { [RENDER]: renders, [BUILDER]: builders };
  const chain = [];
  const strapi = {
    documents: Object.assign(
      (uid) => ({
        findMany: async ({ status = 'published', filters, start = 0, limit = 100 } = {}) =>
          stores[uid].filter((d) => d.status.includes(status) && Object.entries(filters || {}).every(([k, v]) => d[k] === v)).slice(start, start + limit),
        findOne: async ({ documentId, status = 'published' }) => stores[uid].find((d) => d.documentId === documentId && d.status.includes(status)) ?? null,
      }),
      { use: (fn) => chain.push(fn) },
    ),
  };
  registerRenderValidation(strapi);
  registerBuilderValidation(strapi);
  const run = (uid, action, params) => {
    let i = 0;
    const next = async () => (i < chain.length ? chain[i++]({ uid, action, params }, next) : 'ok');
    return next();
  };
  return { run };
}
const render = (k, documentId, status = ['draft', 'published']) => ({ documentId, status, ...parts(k) });
const builder = { documentId: 'b1', name: 'Default', category: null, status: ['draft', 'published'], garments: [{ key: 'shirt', type: 'top' }, { key: 'pants', type: 'bottom' }], fabrics: [{ key: 'f1', colours: keys(['white', 'sky']) }] };
const complete = () => requiredKeys(builder).map((k, i) => render(k, `r${i}`));

test('a second render for a combination is refused, naming the existing entry', async () => {
  const { run } = fake({ renders: [render('shirt|pants|f1|white|sky', 'r1')] });
  await assert.rejects(run(RENDER, 'create', { data: { first: 'shirt', second: 'pants', fabric: 'f1', colourFirst: 'white', colourSecond: 'sky' } }), /already exists \(entry r1\)/);
  assert.equal(await run(RENDER, 'create', { data: { first: 'shirt', second: 'pants', fabric: 'f1', colourFirst: 'sky', colourSecond: 'sky' } }), 'ok');
  // an empty second slot and an explicit none are the same combination
  const solo = fake({ renders: [render('shirt|none|f1|white|', 'r2')] });
  await assert.rejects(solo.run(RENDER, 'create', { data: { first: 'shirt', second: 'none', fabric: 'f1', colourFirst: 'white' } }), /already exists/);
});

test('editing a render does not clash with itself, but moving it onto another does', async () => {
  const { run } = fake({ renders: [render('shirt|pants|f1|white|sky', 'r1'), render('shirt|pants|f1|sky|sky', 'r2')] });
  assert.equal(await run(RENDER, 'update', { documentId: 'r1', data: { image: 5 } }), 'ok');
  assert.equal(await run(RENDER, 'update', { documentId: 'r1', data: { colourFirst: 'white' } }), 'ok');
  await assert.rejects(run(RENDER, 'update', { documentId: 'r1', data: { colourFirst: 'sky', colourSecond: 'sky' } }), /already exists \(entry r2\)/);
});

test('publishing a builder with missing renders is refused with the grouped list; a draft save is fine', async () => {
  const have = complete().filter((r) => r.documentId !== 'r0');
  const { run } = fake({ renders: have, builders: [{ ...builder, status: ['draft'] }] });
  await assert.rejects(run(BUILDER, 'publish', { documentId: 'b1' }), /Cannot publish.*f1: 1 missing/);
  assert.equal(await run(BUILDER, 'update', { documentId: 'b1', data: { name: 'Default' } }), 'ok');
});

test('a complete set publishes; a render that is only a draft does not count', async () => {
  const ok = fake({ renders: complete(), builders: [{ ...builder, status: ['draft'] }] });
  assert.equal(await ok.run(BUILDER, 'publish', { documentId: 'b1' }), 'ok');
  const drafts = complete().map((r) => ({ ...r, status: ['draft'] }));
  const no = fake({ renders: drafts, builders: [{ ...builder, status: ['draft'] }] });
  await assert.rejects(no.run(BUILDER, 'publish', { documentId: 'b1' }), /Cannot publish/);
});

test('a save that publishes at once (the seed) is checked against the data it carries', async () => {
  const { run } = fake({ renders: complete().slice(1) });
  const data = { name: 'New', garments: builder.garments, fabrics: builder.fabrics };
  await assert.rejects(run(BUILDER, 'create', { data, status: 'published' }), /Cannot publish/);
  const full = fake({ renders: complete() });
  assert.equal(await full.run(BUILDER, 'create', { data, status: 'published' }), 'ok');
  assert.equal(await full.run(BUILDER, 'create', { data }), 'ok'); // a draft is free
});

test('a render a published builder needs cannot be unpublished or deleted', async () => {
  const { run } = fake({ renders: complete(), builders: [builder] });
  await assert.rejects(run(RENDER, 'unpublish', { documentId: 'r0' }), /needed by the published Product Builder: Default/);
  await assert.rejects(run(RENDER, 'delete', { documentId: 'r0' }), /needed by the published Product Builder: Default/);
});

test('an unused render, a draft-only builder and a duplicate-covered render can go', async () => {
  const extra = render('shirt|none|other||', 'x1');
  const a = fake({ renders: [...complete(), extra], builders: [builder] });
  assert.equal(await a.run(RENDER, 'delete', { documentId: 'x1' }), 'ok');
  const b = fake({ renders: complete(), builders: [{ ...builder, status: ['draft'] }] });
  assert.equal(await b.run(RENDER, 'unpublish', { documentId: 'r0' }), 'ok');
});
