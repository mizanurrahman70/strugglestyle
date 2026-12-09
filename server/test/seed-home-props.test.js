// The content the site has today (frontend/data) must satisfy the registry (task: defaults derived from data/*.js).
import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';
import { registry, validateProps } from '@strugglestyle/sections';
import { image } from '../scripts/seed/lib/images.js';
import { loadData } from '../scripts/seed/lib/load-data.js';
import { HOME_DATA_FILES, homeProps } from '../scripts/seed/mappers/home.js';

let data;
let props;
before(async () => {
  data = await loadData(HOME_DATA_FILES);
  props = homeProps(data);
});

describe('home content from frontend/data', () => {
  test('there is content for every home section type, and nothing else', () => {
    assert.deepEqual(Object.keys(props), registry.types());
  });

  test('every section passes its registry schema', () => {
    for (const def of registry.all()) {
      const result = validateProps(def, props[def.type]);
      assert.equal(result.success, true, `${def.type}: ${JSON.stringify(result.errors)}`);
    }
  });

  test('counts and sample values match the data files', () => {
    assert.equal(props.hero.slides.length, 5);
    assert.deepEqual(props.hero.slides[0].titleLines, ['Finished garments made', 'to your specification']);
    assert.equal(props.hero.slides[0].image.url, '/images/heros/finished-garments.webp');
    assert.equal(props.proofStats.stats.length, 3);
    assert.equal(props.processFlow.intro.title, 'From purchase order to shipped cartons');
    assert.equal(props.processFlow.intro.lanes.length, 2);
    assert.equal(props.quoteBand.list.length, data.home.quoteBand.list.length);
    assert.equal(props.quoteBand.primary.href, '/quote');
  });

  test('image paths become root-relative and a missing image becomes null', () => {
    assert.deepEqual(image({ url: 'images/a.webp', alt: 'A' }), { url: '/images/a.webp', alt: 'A' });
    assert.deepEqual(image({ url: '/images/a.webp' }), { url: '/images/a.webp', alt: '' });
    assert.deepEqual(image({ url: 'https://cdn.example.com/a.webp' }), { url: 'https://cdn.example.com/a.webp', alt: '' });
    assert.equal(image(undefined), null);
    assert.equal(image({ url: '' }), null);
  });

  test('the mapper does not pass unknown data fields through', () => {
    const home = {
      ...data.home,
      proofStats: data.home.proofStats.map((s, i) => (i === 0 ? { ...s, secret: 'x' } : s)),
      heroSlides: data.home.heroSlides.map((s, i) => (i === 0 ? { ...s, internalNote: 'x' } : s)),
    };
    const extra = { ...data, home };
    assert.equal('secret' in homeProps(extra).proofStats.stats[0], false);
    assert.equal('internalNote' in homeProps(extra).hero.slides[0], false);
  });

  test('a content mistake is caught: an unknown proof-stat icon fails validation', () => {
    const broken = structuredClone(props.proofStats);
    broken.stats[0].icon = 'rocket';
    assert.equal(validateProps(registry.get('proofStats'), broken).success, false);
  });

  test('every referenced picture exists in frontend/public', async () => {
    const { existsSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const missing = props.hero.slides.flatMap((s) => [s.image, s.mobileImage]).filter(Boolean)
      .filter((img) => !existsSync(fileURLToPath(new URL(`../../frontend/public${img.url}`, import.meta.url))));
    assert.deepEqual(missing, []);
  });
});
