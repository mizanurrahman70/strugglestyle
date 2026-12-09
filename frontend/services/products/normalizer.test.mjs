// normalizeCollections against a response recorded from a freshly seeded Strapi (fixtures/collections-denim.json).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { productBuilders } from '../../data/productBuilder.js';
import { normalizeCollections } from './normalizer.js';

const recorded = JSON.parse(readFileSync(new URL('./fixtures/collections-denim.json', import.meta.url), 'utf8'));
const local = productBuilders.denim.styles;

test('recorded Strapi response gives the same shape as the local Denim styles', () => {
  process.env.STRAPI_URL = 'http://cms.test';
  try {
    const styles = normalizeCollections(recorded);
    assert.deepEqual(styles.map((s) => Object.keys(s).sort()), local.map((s) => Object.keys(s).sort()));
    assert.deepEqual(
      styles.map(({ id, label, top, bottom }) => ({ id, label, top, bottom })),
      local.map(({ id, label, top, bottom }) => ({ id, label, top, bottom })),
    );
    styles.forEach((s, i) => {
      assert.match(s.thumb, /^http:\/\/cms\.test\/uploads\//);
      assert.deepEqual(s.details.map((d) => d.alt), local[i].details.map((d) => d.alt));
      for (const d of s.details) {
        assert.match(d.url, /^http:\/\/cms\.test\/uploads\/.+\.webp$/);
        assert.ok(d.width > 0 && d.height > 0);
      }
    });
  } finally {
    delete process.env.STRAPI_URL;
  }
});

test('collections are sorted by order, and missing media become empty values', () => {
  const styles = normalizeCollections({
    data: [
      { id: 2, key: 'b', name: 'B', order: 2, thumb: null, top: null, bottom: 'skirt', details: null },
      { id: 1, key: 'a', name: 'A', order: 1, thumb: { url: '/x.webp' }, top: 'shirt', bottom: null, details: [{ url: '/d.webp', alternativeText: null }] },
    ],
  });
  assert.deepEqual(styles.map((s) => s.id), ['a', 'b']);
  assert.equal(styles[1].thumb, null);
  assert.deepEqual(styles[1].details, []);
  assert.equal(styles[0].details[0].alt, 'A detail');
  assert.deepEqual(normalizeCollections({ data: [] }), []);
});

import { normalizeLooks } from './normalizer.js';
import { looks as localLooks } from '../../data/lookbook.js';

test('normalizeLooks gives the lookbook shape, ordered, with category name and swatch URLs', () => {
  const res = {
    data: [
      { id: 2, name: 'B', code: 'SS-L02', order: 2, category: { name: 'Denim' }, image: { url: '/uploads/b.jpg' }, pieces: [] },
      {
        id: 1, name: 'A', code: 'SS-L01', order: 1, category: { name: 'Lingerie' }, image: { url: '/uploads/a.jpg', alternativeText: 'A alt' },
        pieces: [{ name: 'Top', detail: null, moq: '500 pcs', swatch: { url: '/uploads/s.webp' } }],
      },
    ],
  };
  const out = normalizeLooks(res);
  assert.deepEqual(out.map((l) => l.code), ['SS-L01', 'SS-L02']);
  assert.deepEqual(Object.keys(out[0]).sort(), Object.keys(localLooks[0]).sort());
  assert.equal(out[0].category, 'Lingerie');
  assert.equal(out[0].image.alt, 'A alt');
  assert.deepEqual(out[0].pieces[0], { swatch: '/uploads/s.webp', name: 'Top', detail: '', moq: '500 pcs' });
});
