'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { createUploader } = require('./lib/upload');
const { resolve } = require('./lib/resolve');
const { buildPlan } = require('./mappers');
const { loadData } = require('./lib/load-data');

function fakeUploader({ existing = [], present = true } = {}) {
  const library = new Map(existing.map((n, i) => [n, { id: 100 + i }]));
  const uploads = [];
  const logs = [];
  const u = createUploader({
    publicDir: '/pub',
    findByName: async (n) => library.get(n) ?? null,
    upload: async (f) => {
      const file = { id: library.size + 1 };
      library.set(f.name, file);
      uploads.push(f);
      return file;
    },
    exists: () => present,
    stat: () => ({ size: 10 }),
    log: (m) => logs.push(m),
  });
  return { u, uploads, logs, library };
}

test('5.2 uploading the same path twice creates one Media Library file', async () => {
  const { u, uploads } = fakeUploader();
  const a = await u.get('images/brands/hm.png', 'H&M');
  const b = await u.get('images/brands/hm.png', 'H&M');
  assert.equal(a, b);
  assert.equal(uploads.length, 1);
  assert.equal(uploads[0].name, 'images/brands/hm.png');
  assert.equal(uploads[0].mimetype, 'image/png');
});

test('5.2 a second run reuses a file already in the library', async () => {
  const { u, uploads } = fakeUploader({ existing: ['images/a.jpg'] });
  assert.equal(await u.get('images/a.jpg'), 100);
  assert.equal(uploads.length, 0);
});

test('5.2 a missing path is reported and skipped', async () => {
  const { u, uploads, logs } = fakeUploader({ present: false });
  assert.equal(await u.get('images/nope.png'), null);
  assert.equal(uploads.length, 0);
  assert.deepEqual([...u.missing], ['images/nope.png']);
  assert.match(logs[0], /missing file/);
});

test('an image used twice gets the first non-empty alt text', async () => {
  const updates = [];
  const lib = new Map();
  const u = createUploader({
    publicDir: '/pub',
    findByName: async (n) => lib.get(n) ?? null,
    upload: async (f) => (lib.set(f.name, { id: 5, alternativeText: f.alternativeText }), { id: 5 }),
    updateAlt: async (id, alt) => updates.push([id, alt]),
    exists: () => true,
    stat: () => ({ size: 1 }),
    log: () => {},
  });
  await u.get('images/a.jpg', '');
  await u.get('images/a.jpg', 'A described photo');
  await u.get('images/a.jpg', 'Another alt');
  assert.deepEqual(updates, [[5, 'A described photo']]);
});

test('resolve swaps markers for ids and drops what cannot be resolved', async () => {
  const ctx = {
    getMedia: async (src) => (src === 'ok.png' ? 7 : null),
    getDocumentId: async (_u, _f, v) => (v === 'eu' ? 'doc-eu' : null),
  };
  const out = await resolve(
    { a: { $media: 'ok.png' }, b: { $media: 'gone.png' }, c: [{ $media: 'ok.png' }, { $media: 'gone.png' }], d: { $rel: { uid: 'x', field: 'code', value: 'eu' } }, e: { $rel: { uid: 'x', field: 'code', value: 'zz' } }, f: 'text' },
    ctx,
  );
  assert.deepEqual(out, { a: 7, c: [7], d: 'doc-eu', f: 'text' });
});

// --- Mappers, against the real frontend/data files ---------------------------------------------
// The design calls for map -> site normalizer -> deep-equal. The normalizers arrive with group 7,
// so until then these tests check each mapper from the other side: the CMS shape, inverted by hand.
let plan;
test.before(async () => { plan = buildPlan(await loadData()); });
const one = (uid) => plan.filter((p) => p.uid.endsWith(uid));
const single = (uid) => one(uid)[0].data;

test('plan has the expected entry counts', () => {
  const n = (u) => one(u).length;
  assert.deepEqual(
    [n('market.market'), n('brand.brand'), n('category.category'), n('certification.certification'), n('fabric.fabric'), n('partner-country.partner-country'), n('partner.partner'), n('order-process-step.order-process-step'), n('factory.factory'), n('team-member.team-member'), n('office.office'), n('article.article')],
    [5, 20, 5, 7, plan.filter((p) => p.uid === 'api::fabric.fabric').length, 6, 14, 8, 2, 2, 3, 4],
  );
  for (const u of ['site-setting', 'home-page', 'manufacturing-page', 'sustainability-page', 'about-page', 'news-page', 'quote-page']) assert.equal(n(u), 1, u);
});

test('keys are unique per type (the idempotency key)', () => {
  const seen = new Set();
  for (const p of plan.filter((x) => x.kind === 'collection')) {
    const k = `${p.uid}|${p.key}`;
    assert.ok(p.key, `${p.uid} entry has no key`);
    assert.ok(!seen.has(k), `duplicate ${k}`);
    seen.add(k);
  }
});

test('titles with emphasis round-trip through rich-title', async () => {
  const data = await loadData();
  const t = single('about-page').title;
  const i = t.title.indexOf(t.emphasis);
  const parts = [t.title.slice(0, i), t.emphasis, t.title.slice(i + t.emphasis.length)].filter(Boolean);
  assert.deepEqual(parts, data.company.aboutTitle.map((p) => p.text));
});

test('hero title lines, check lines and spec pairs invert cleanly', async () => {
  const data = await loadData();
  assert.deepEqual(single('home-page').heroSlides.map((s) => s.title.split('\n')), data.home.heroSlides.map((s) => s.titleLines));
  assert.deepEqual(single('sustainability-page').sections.map((s) => s.checks.map((c) => [c.bold, c.text])), data.sustainability.sustainabilitySections.map((s) => s.checks));
  assert.deepEqual(one('factory.factory').map((f) => f.data.specs.map((s) => [s.label, s.value])), data.manufacturing.factories.map((f) => f.specs));
});

test('the Manufacturing photo override lands on step 8 only', () => {
  const steps = one('order-process-step.order-process-step').map((s) => s.data);
  assert.equal(steps[7].manufacturingImage.$media, 'images/heros/shipping.png');
  assert.equal(steps.filter((s) => s.manufacturingImage).length, 1);
  assert.equal(steps[7].image.$media, 'images/heros/shipping1.jpg');
});

test('unseeded types are absent (products SEO)', () => {
  assert.ok(!JSON.stringify(plan).includes('"productWoven"'));
});

test('every media path in the plan exists under frontend/public', async () => {
  const fs = require('node:fs'); const path = require('node:path');
  const paths = new Set(JSON.stringify(plan).match(/"\$media":"[^"]+"/g).map((m) => m.slice(10, -1)));
  const missing = [...paths].filter((p) => !fs.existsSync(path.resolve(__dirname, '../../../frontend/public', p)));
  assert.deepEqual(missing, []);
});

// --- Product collections and the Products page card photo -------------------------------------
const { runPlan } = require('./lib/run');

test('Denim gets a product photo; the other categories leave it empty', () => {
  const cats = one('category.category').map((c) => c.data);
  const withPhoto = cats.filter((c) => c.productImage);
  assert.deepEqual(withPhoto.map((c) => c.slug), ['denim']);
  assert.equal(withPhoto[0].productImage.$media, 'products/denim/model.webp');
  assert.ok(withPhoto[0].productImage.alt);
});

test('one product collection per style tab, linked to its category, ordered per page', async () => {
  const { productBuilder } = await loadData();
  const cols = one('product-collection.product-collection');
  const expected = Object.entries(productBuilder.productBuilders).flatMap(([slug, b]) => b.styles.map((s, i) => [`${slug}/${s.id}`, slug, i + 1]));
  assert.deepEqual(cols.map((c) => [c.key, c.data.category.$rel.value, c.data.order]), expected);
  for (const c of cols) assert.deepEqual(c.filters, { key: c.data.key, category: { slug: c.data.category.$rel.value } });
  // Every collection comes after the category it points at.
  const firstCollection = plan.findIndex((p) => p.uid.endsWith('product-collection'));
  assert.ok(plan.findLastIndex((p) => p.uid.endsWith('category.category')) < firstCollection);
});

test('Denim collections carry their detail photos with alt text', () => {
  const by = Object.fromEntries(one('product-collection.product-collection').map((c) => [c.key, c.data]));
  assert.equal(by['denim/jacket'].name, 'Jacket & jeans');
  assert.deepEqual(by['denim/jacket'].details.map((d) => d.$media), ['detail', 'hem', 'placket', 'wash'].map((n) => `products/denim/${n}.webp`));
  assert.deepEqual(by['denim/skirt'].details.map((d) => d.$media), ['belt', 'hem', 'panels', 'vest'].map((n) => `products/denim/skirt/${n}.webp`));
  for (const d of [...by['denim/jacket'].details, ...by['denim/skirt'].details]) assert.ok(d.alt, d.$media);
  assert.deepEqual(by['woven/shirt-trouser'].details, []);
});

test('an unknown garment fails the mapper loudly', () => {
  const { mapProductCollections } = require('./mappers/catalog');
  assert.throws(() => mapProductCollections({ x: { styles: [{ id: 'a', label: 'A', top: 'cape' }] } }), /unknown garment "cape"/);
});

// A tiny document store: findFirst honours flat filters and one level of relation filters.
function fakeDocuments() {
  const tables = new Map();
  const matches = (row, filters) =>
    Object.entries(filters).every(([k, v]) =>
      v && typeof v === 'object' ? Object.entries(v).every(([f, x]) => row[k]?.[f] === x) : row[k] === v,
    );
  const documents = (uid) => {
    if (!tables.has(uid)) tables.set(uid, []);
    const rows = tables.get(uid);
    return {
      findFirst: async ({ filters } = {}) => rows.find((r) => !filters || matches(r, filters)) ?? null,
      create: async ({ data }) => rows.push({ documentId: `${uid}#${rows.length}`, ...data }),
      update: async ({ documentId, data }) => Object.assign(rows.find((r) => r.documentId === documentId), data),
    };
  };
  return { documents, tables };
}

test('a second seed run creates no duplicate product collections', async () => {
  const cols = one('product-collection.product-collection');
  const { documents, tables } = fakeDocuments();
  // Relations resolve to the category slug so the fake store can filter on category.slug.
  const ctx = { getMedia: async (src) => src, getDocumentId: async (_u, _f, v) => v };
  const store = (uid) => {
    const d = documents(uid);
    return { ...d, create: ({ data }) => d.create({ data: { ...data, category: { slug: data.category } } }) };
  };
  const first = await runPlan(cols, { documents: store, ctx });
  const second = await runPlan(cols, { documents: store, ctx });
  assert.deepEqual(first, { created: cols.length, updated: 0, skipped: 0 });
  assert.deepEqual(second, { created: 0, updated: 0, skipped: cols.length });
  assert.equal(tables.get('api::product-collection.product-collection').length, cols.length);
});

test('a missing detail photo is reported and skipped; the collection is still created', async () => {
  const jacket = one('product-collection.product-collection').find((c) => c.key === 'denim/jacket');
  const { u, logs } = (() => {
    const logs = [];
    const u = createUploader({
      publicDir: '/pub',
      findByName: async () => null,
      upload: async (f) => ({ id: f.name }),
      exists: (p) => !p.endsWith('hem.webp'),
      stat: () => ({ size: 1 }),
      log: (m) => logs.push(m),
    });
    return { u, logs };
  })();
  const { documents, tables } = fakeDocuments();
  const ctx = { getMedia: (src, alt) => u.get(src, alt), getDocumentId: async () => 'doc-denim' };
  const counts = await runPlan([jacket], { documents, ctx });
  assert.equal(counts.created, 1);
  const saved = tables.get('api::product-collection.product-collection')[0];
  assert.deepEqual(saved.details, ['products/denim/detail.webp', 'products/denim/placket.webp', 'products/denim/wash.webp']);
  assert.deepEqual([...u.missing], ['products/denim/hem.webp']);
  assert.match(logs[0], /missing file.*hem\.webp/);
});

// --- Product builder ----------------------------------------------------------------------------
const builder = () => one('product-builder.product-builder');

test('the product builder is one default entry with every garment, fabric, option and rate', () => {
  assert.equal(builder().length, 1);
  const d = builder()[0].data;
  assert.equal(builder()[0].kind, 'collection');
  assert.equal(builder()[0].key, 'Default');
  assert.equal(d.category, undefined); // no category: this is the default
  assert.equal(d.name, 'Default');
  assert.deepEqual(
    [d.garments.length, d.fabrics.length, d.fabrics.map((f) => f.colours.length), d.washes.length, d.sizeTypes.length, d.shippingMethods.length, d.volumeTiers.length, d.related.length],
    [5, 2, [4, 4], 5, 4, 4, 3, 4],
  );
  assert.deepEqual(d.garments.map((g) => g.key), ['shirt', 'blazer', 'dress', 'pants', 'skirt']);
  assert.deepEqual([d.sampleDaysMin, d.sampleDaysMax, d.gsmMin, d.gsmMax, d.margin, d.smallRunCap], [7, 10, 60, 400, 0.12, 0.4]);
});

test('the builder content passes the CMS save check, so the seed is accepted', () => {
  const { validateBuilder } = require('../../src/api/product-builder/validate');
  assert.deepEqual(validateBuilder(builder()[0].data), []);
});

test('related cards point at existing categories by slug, and every photo is a marker', () => {
  const slugs = new Set(one('category.category').map((c) => c.data.slug));
  for (const r of builder()[0].data.related) {
    assert.ok(slugs.has(r.category.$rel.value), r.label);
    assert.equal(r.category.$rel.uid, 'api::category.category');
    assert.ok(r.photo.$media && r.hoverPhoto.$media, r.label);
  }
  const firstBuilder = plan.findIndex((p) => p.uid.endsWith('product-builder'));
  assert.ok(plan.findLastIndex((p) => p.uid.endsWith('category.category')) < firstBuilder);
});

test('a second run leaves the default alone and adds no second default; --reset overwrites it', async () => {
  const item = builder()[0];
  const { documents, tables } = fakeDocuments();
  const ctx = { getMedia: async (src) => src, getDocumentId: async (_u, _f, v) => v };
  assert.deepEqual(await runPlan([item], { documents, ctx }), { created: 1, updated: 0, skipped: 0 });
  assert.deepEqual(await runPlan([item], { documents, ctx }), { created: 0, updated: 0, skipped: 1 });
  assert.deepEqual(await runPlan([item], { documents, ctx, reset: true }), { created: 0, updated: 1, skipped: 0 });
  assert.equal(tables.get('api::product-builder.product-builder').length, 1);
});

test('a missing related photo is reported and skipped; the builder is still created', async () => {
  const logs = [];
  const u = createUploader({
    publicDir: '/pub', findByName: async () => null, upload: async (f) => ({ id: f.name }),
    exists: (p) => !p.endsWith('look-denimjacket.jpg'), stat: () => ({ size: 1 }), log: (m) => logs.push(m),
  });
  const { documents, tables } = fakeDocuments();
  const ctx = { getMedia: (src, alt) => u.get(src, alt), getDocumentId: async (_u, _f, v) => v };
  const counts = await runPlan([builder()[0]], { documents, ctx });
  assert.equal(counts.created, 1);
  const saved = tables.get('api::product-builder.product-builder')[0];
  const denim = saved.related.find((r) => r.label === 'Cropped denim jacket');
  assert.equal(denim.photo, undefined);
  assert.deepEqual([...u.missing], ['images/look-denimjacket.jpg']);
});

// --- Lookbook looks ---------------------------------------------------------------------------
test('ten looks seeded in ring order, each linked to a category with its pieces', async () => {
  const { lookbook } = await loadData();
  const looks = one('look.look');
  assert.equal(looks.length, lookbook.looks.length);
  assert.equal(looks.length, 10);
  assert.deepEqual(looks.map((l) => l.key), lookbook.looks.map((l) => l.code));
  assert.deepEqual(looks.map((l) => l.data.order), looks.map((_, i) => i + 1));
  looks.forEach((l, i) => {
    assert.ok(l.data.category.$rel.value);
    assert.equal(l.data.image.$media, lookbook.looks[i].image.url);
    assert.equal(l.data.pieces.length, lookbook.looks[i].pieces.length);
    for (const p of l.data.pieces) assert.ok(p.name && p.moq && p.swatch.$media);
  });
  const firstLook = plan.findIndex((p) => p.uid.endsWith('look.look'));
  assert.ok(plan.findLastIndex((p) => p.uid.endsWith('category.category')) < firstLook);
});

// --- Look renders, swatches and tiles ------------------------------------------------------------
const { parseRenderName, parseRenders } = require('./mappers/renders');
const { fillBuilderPictures } = require('./lib/fill');
const { renderKey, requiredKeys } = require('../../src/api/look-render/renders');

test('render file names parse against the builder, dashes in colour ids included', async () => {
  const b = (await loadData()).productBuilder.productBuilders.woven;
  assert.deepEqual(parseRenderName('shirt-skirt-ss-w06-white-sky.webp', b), { first: 'shirt', second: 'skirt', fabric: 'ss-w06', colourFirst: 'white', colourSecond: 'sky' });
  assert.deepEqual(parseRenderName('blazer-pants-ss-s07-emerald.webp', b), { first: 'blazer', second: 'pants', fabric: 'ss-s07', colourFirst: 'emerald', colourSecond: 'emerald' });
  assert.deepEqual(parseRenderName('none-pants-ss-w06-sage.webp', b), { first: 'none', second: 'pants', fabric: 'ss-w06', colourFirst: undefined, colourSecond: 'sage' });
  assert.deepEqual(parseRenderName('dress-none-ss-s07-lilac.webp', b), { first: 'dress', second: undefined, fabric: 'ss-s07', colourFirst: 'lilac', colourSecond: undefined });
  // a fabric the builder does not have, an unknown colour, an unknown garment
  assert.equal(parseRenderName('blazer-none-ss-d01-mid-wash.webp', b), null);
  assert.equal(parseRenderName('shirt-pants-ss-w06-pink.webp', b), null);
  assert.equal(parseRenderName('cape-none-ss-w06-white.webp', b), null);
});

test('the shipped renders are exactly the set the default builder requires; the unused fabric is reported', async () => {
  const data = await loadData();
  const { items, skipped } = parseRenders(data);
  const b = data.productBuilder.productBuilders.woven;
  const required = requiredKeys({
    garments: b.garments.map((g) => ({ key: g.id, type: g.type })),
    fabrics: b.fabrics.map((f) => ({ key: f.id, colours: f.colours.map(([key]) => ({ key })) })),
  });
  assert.equal(items.length, 168);
  assert.deepEqual(items.map((i) => i.key).sort(), [...required].sort());
  assert.equal(skipped.length, 84);
  assert.ok(skipped.every((f) => f.includes('ss-d01')));
  assert.ok(items.every((i) => i.data.image.$media.startsWith('products/woven/looks/')));
});

test('renders come before the builder in the plan, and a second run adds none', async () => {
  const renders = plan.filter((p) => p.uid.endsWith('look-render.look-render'));
  assert.equal(renders.length, 168);
  assert.ok(plan.indexOf(renders.at(-1)) < plan.findIndex((p) => p.uid.endsWith('product-builder')));
  const rows = [];
  const documents = () => ({
    findMany: async ({ filters }) => rows.filter((r) => r.fabric === filters.fabric),
    create: async ({ data }) => rows.push({ documentId: `r${rows.length}`, ...data, second: data.second ?? null }),
  });
  const ctx = { getMedia: async (src) => src, getDocumentId: async () => null };
  const sample = renders.slice(0, 20);
  assert.deepEqual(await runPlan(sample, { documents, ctx }), { created: 20, updated: 0, skipped: 0 });
  assert.deepEqual(await runPlan(sample, { documents, ctx }), { created: 0, updated: 0, skipped: 20 });
  assert.equal(rows.length, 20);
  assert.equal(new Set(rows.map(renderKey)).size, 20);
});

test('the default builder carries swatches, small swatches, tiles, the initial selection and the quote link', () => {
  const d = builder()[0].data;
  const shirt = d.garments.find((g) => g.key === 'shirt');
  const pants = d.garments.find((g) => g.key === 'pants');
  assert.equal(shirt.tile.$media, 'products/woven/looks/shirt-none-ss-w06-white.webp');
  assert.equal(pants.tile.$media, 'products/woven/looks/none-pants-ss-w06-white.webp');
  assert.deepEqual(d.garments.filter((g) => g.initial).map((g) => g.key), ['shirt', 'pants']);
  assert.ok(d.garments.every((g) => g.quoteLink === '/quote'));
  const sky = d.fabrics[0].colours.find((c) => c.key === 'sky');
  assert.equal(sky.swatch.$media, 'images/swatches/ss-w06-sky.webp');
  assert.equal(sky.smallSwatch.$media, 'images/swatches/ss-w06-sky-sm.webp');
  const { validateBuilder } = require('../../src/api/product-builder/validate');
  assert.deepEqual(validateBuilder(d), []);
});

test('an existing builder gets the missing pictures once, and edited ones are left alone', () => {
  const desired = { garments: [{ key: 'shirt', tile: 7, quoteLink: '/quote', initial: true }, { key: 'pants', tile: 8, quoteLink: '/quote', initial: true }],
    fabrics: [{ key: 'f', colours: [{ key: 'a', swatch: 1, smallSwatch: 2 }, { key: 'b', swatch: 3, smallSwatch: 4 }] }] };
  const existing = {
    garments: [{ id: 1, key: 'shirt', tile: { id: 99 }, quoteLink: '/products/woven', initial: false }, { id: 2, key: 'pants', tile: null, quoteLink: null, initial: false }],
    fabrics: [{ id: 1, key: 'f', colours: [{ id: 1, key: 'a', swatch: { id: 50 }, smallSwatch: null }, { id: 2, key: 'b', swatch: null, smallSwatch: null }] }],
  };
  const patch = fillBuilderPictures(existing, desired);
  assert.deepEqual(patch.garments.map((g) => [g.tile, g.quoteLink, g.initial]), [[99, '/products/woven', true], [8, '/quote', true]]);
  assert.deepEqual(patch.fabrics[0].colours.map((c) => [c.swatch, c.smallSwatch]), [[50, 2], [3, 4]]);
  // what the patch writes, read back populated, needs nothing more
  const again = {
    garments: patch.garments.map((g) => ({ ...g, tile: { id: g.tile } })),
    fabrics: [{ ...patch.fabrics[0], colours: patch.fabrics[0].colours.map((c) => ({ ...c, swatch: { id: c.swatch }, smallSwatch: { id: c.smallSwatch } })) }],
  };
  assert.equal(fillBuilderPictures(again, desired), null);
});
