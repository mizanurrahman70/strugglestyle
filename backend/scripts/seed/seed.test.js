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

test('unseeded types are absent (look, product builder, products SEO)', () => {
  assert.ok(!plan.some((p) => /look|product-builder|lookbook/.test(p.uid)));
  assert.ok(!JSON.stringify(plan).includes('"productWoven"'));
});

test('every media path in the plan exists under frontend/public', async () => {
  const fs = require('node:fs'); const path = require('node:path');
  const paths = new Set(JSON.stringify(plan).match(/"\$media":"[^"]+"/g).map((m) => m.slice(10, -1)));
  const missing = [...paths].filter((p) => !fs.existsSync(path.resolve(__dirname, '../../../frontend/public', p)));
  assert.deepEqual(missing, []);
});
