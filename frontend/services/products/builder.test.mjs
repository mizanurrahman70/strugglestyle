// The Product Builder: normalizer against a recorded Strapi response (a default entry and a Denim entry with a
// changed Stone wash cost), the service's choice of entry per page, and price parity between CMS and local data.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { productBuilders } from '../../data/productBuilder.js';
import { calcPrice, leadTime } from '../../components/product-builder/pricing.js';
import { normalizeBuilder } from './normalizer.js';

const recorded = JSON.parse(readFileSync(new URL('./fixtures/builders.json', import.meta.url), 'utf8'));
const [defaultEntry, denimEntry] = recorded.data;
const local = productBuilders.woven;
const clone = (v) => JSON.parse(JSON.stringify(v));
const localBase = clone((({ slug, name, category, seoKey, styles, ...rest }) => rest)(local));
const stone = (b) => b.washes.find((w) => w[0] === 'stone')[3];

// The service functions are memoized by React's cache(), so each test imports its own copy of the module.
let copies = 0;
const service = async () => (await import(`./index.js?copy=${copies++}`));

const realFetch = globalThis.fetch;
// Each call gets its own CMS address: fetchStrapi keeps the last good response per URL, which would hide a later failure.
let hosts = 0;
const withCms = async (fetchImpl, fn) => {
  process.env.STRAPI_URL = `http://cms${hosts++}.test`;
  globalThis.fetch = fetchImpl;
  try {
    return await fn();
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.STRAPI_URL;
  }
};
// The builders request gets `entries`; every other request (tabs, categories) gets an empty list, so local data shows.
const answer = (entries) => async (url) => Response.json({ data: String(url).includes('/product-builders') ? entries : [] });
const page = async (slug) => (await service()).getProductBuilder(slug);

// The parts of the catalogue the CMS supplies.
const editable = (c) => ({
  sampleDays: c.sampleDays, garments: c.garments, fabrics: c.fabrics, washes: c.washes, sizeTypes: c.sizeTypes, pricing: c.pricing,
  related: c.related.map(({ label, cat, moq, href }) => ({ label, cat, moq, href })),
});

test('the recorded default entry gives the local builder content, tuples and pricing block included', () => {
  process.env.STRAPI_URL = 'http://cms.test';
  try {
    const got = normalizeBuilder(defaultEntry);
    assert.deepEqual(clone(editable(got)), clone(editable(local)));
    got.related.forEach((r, i) => {
      assert.match(r.photo, /^http:\/\/cms\.test\/uploads\//);
      assert.match(r.alt, /^http:\/\/cms\.test\/uploads\//);
      assert.equal(r.label, local.related[i].label);
    });
  } finally {
    delete process.env.STRAPI_URL;
  }
});

test('the recorded Denim entry differs from the default only in its Stone wash cost', () => {
  const d = normalizeBuilder(denimEntry);
  assert.equal(stone(d), 0.8);
  d.washes.find((w) => w[0] === 'stone')[3] = stone(local);
  assert.deepEqual(clone(editable(d)).washes, clone(editable(local)).washes);
  assert.deepEqual(clone(d.pricing), clone(local.pricing));
});

test('volume tiers run from the highest quantity down, whatever order the editor saved them in', () => {
  const e = clone(defaultEntry);
  e.volumeTiers.reverse();
  assert.deepEqual(normalizeBuilder(e).pricing.volume, local.pricing.volume);
});

test('values the calculator cannot use make the normalizer throw', () => {
  for (const [field, bad] of [['wastage', null], ['trims', 'abc'], ['gsmMin', undefined]]) {
    const e = clone(defaultEntry);
    e[field] = bad;
    assert.throws(() => normalizeBuilder(e), /not a number/, field);
  }
  const e = clone(defaultEntry);
  e.garments = [];
  assert.throws(() => normalizeBuilder(e), /garments is empty/);
  assert.throws(() => normalizeBuilder(null), /empty entry/);
});

test('decimals sent as text are accepted', () => {
  const e = clone(defaultEntry);
  e.margin = '0.12';
  assert.equal(normalizeBuilder(e).pricing.margin, 0.12);
});

test('no CMS: every page uses the local builder content', async () => {
  const s = await service();
  assert.deepEqual(await s.getBuilderBase('denim'), localBase);
  assert.deepEqual(await s.getBuilderBase('woven'), localBase);
});

test('CMS: a page without its own entry uses the default; a page with one uses it', async () => {
  const def = clone(defaultEntry);
  def.garments[0].label = 'Poplin shirt';
  def.fabrics[0].colours[1].hex = '#112233';
  await withCms(answer([def, denimEntry]), async () => {
    const woven = await page('woven');
    const denim = await page('denim');
    // Woven: the (edited) default
    assert.equal(woven.garments[0].label, 'Poplin shirt');
    assert.equal(woven.fabrics[0].colours[1][2], '#112233');
    assert.equal(stone(woven), 0.55);
    // Denim: its own entry replaces the default whole, so the default's edits do not show there
    assert.equal(denim.garments[0].label, 'Shirt');
    assert.equal(stone(denim), 0.8);
    // code-bound values and identity stay local
    for (const b of [woven, denim]) {
      assert.deepEqual([b.look, b.swatch, b.quoteUrl, b.initial], [local.look, local.swatch, local.quoteUrl, local.initial]);
    }
    assert.deepEqual([denim.slug, denim.name, denim.seoKey], ['denim', 'Denim', 'productDenim']);
    assert.equal(denim.styles.length, 2);
  });
});

test('CMS: the order of the entries does not matter, and an entry for another category is not used', async () => {
  await withCms(answer([denimEntry, defaultEntry]), async () => {
    assert.equal(stone(await page('denim')), 0.8);
    assert.equal(stone(await page('knit')), 0.55);
  });
});

test('a Denim entry that cannot be used falls back to the default, and only on its own page', async () => {
  const bad = clone(denimEntry);
  bad.margin = null;
  await withCms(answer([defaultEntry, bad]), async () => {
    assert.equal(stone(await page('denim')), 0.55);
    assert.equal(stone(await page('woven')), 0.55);
  });
});

test('no default entry: pages without their own entry use the local data', async () => {
  await withCms(answer([denimEntry]), async () => {
    assert.equal(stone(await page('denim')), 0.8);
    assert.deepEqual((await (await service()).getBuilderBase('woven')), localBase);
  });
});

test('CMS down, unseeded, or every entry unusable: the local builder content', async () => {
  const bad = clone(defaultEntry);
  bad.margin = null;
  const badDenim = clone(denimEntry);
  badDenim.margin = null;
  for (const impl of [async () => { throw new Error('connect refused'); }, async () => new Response('{}', { status: 404 }), answer([]), answer([bad, badDenim])]) {
    await withCms(impl, async () => {
      const s = await service();
      assert.deepEqual(clone(await s.getBuilderBase('denim')), localBase);
      assert.deepEqual(clone(await s.getBuilderBase('woven')), localBase);
    });
  }
});

test('an unknown page stays not found, even with an entry for its category', async () => {
  const outerwear = clone(denimEntry);
  outerwear.category = { slug: 'outerwear', name: 'Outerwear' };
  await withCms(answer([defaultEntry, outerwear]), async () => assert.equal(await page('outerwear'), null));
});

test('the same looks, quantities and shipping give the same price from the CMS and from the local data', () => {
  process.env.STRAPI_URL = 'http://cms.test';
  let cms;
  try {
    cms = normalizeBuilder(defaultEntry);
  } finally {
    delete process.env.STRAPI_URL;
  }
  let compared = 0;
  const pick = (c, ids, f, ship, wash, size) => ({
    garments: ids.map((id) => c.garments.find((g) => g.id === id)),
    fabric: c.fabrics.find((x) => x.id === f),
    ship: c.pricing.shipping.find((s) => s.id === ship),
    wash: c.washes.find((w) => w[0] === wash),
    size: c.sizeTypes.find((s) => s[0] === size),
  });
  for (const ids of [['shirt', 'pants'], ['blazer', 'skirt'], ['dress'], ['shirt'], ['pants']])
    for (const f of ['ss-w06', 'ss-s07'])
      for (const qty of [50, 300, 1000, 3000, 5000, 12000])
        for (const ship of ['fob', 'sea', 'air', 'express'])
          for (const [wash, size] of [['raw', 'standard'], ['stone', 'plus'], ['bleach', 'petite-tall']]) {
            const input = (c) => {
              const p = pick(c, ids, f, ship, wash, size);
              return { ...p, qty, gsm: p.fabric.g, moq: Math.max(...p.garments.map((g) => g.moq)), cm: p.garments.reduce((a, g) => a + g.cm, 0) };
            };
            assert.deepEqual(calcPrice(input(cms), cms.pricing), calcPrice(input(local), local.pricing), `${ids} ${f} ${qty} ${ship} ${wash}`);
            const a = pick(cms, ids, f, ship, wash, size);
            const b = pick(local, ids, f, ship, wash, size);
            assert.equal(leadTime(a.garments, a.ship), leadTime(b.garments, b.ship));
            compared++;
          }
  assert.equal(compared, 5 * 2 * 6 * 4 * 3);
});

test('a Denim quote uses the Denim entry\'s Stone wash cost and the default quote does not', () => {
  const d = normalizeBuilder(denimEntry);
  const def = normalizeBuilder(defaultEntry);
  const input = (c) => ({
    garments: [c.garments[0]], fabric: c.fabrics[0], ship: c.pricing.shipping[0],
    wash: c.washes.find((w) => w[0] === 'stone'), size: c.sizeTypes[0], qty: 1000, gsm: 115, moq: 300, cm: 2.8,
  });
  const diff = calcPrice(input(d), d.pricing).unit - calcPrice(input(def), def.pricing).unit;
  assert.ok(diff > 0.25 && diff < 0.4, `unit price differs by ${diff}`); // (0.80 - 0.55) plus the margin on it
});
