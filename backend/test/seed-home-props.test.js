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
    assert.deepEqual(Object.keys(props), registry.types().slice(0, 9));
  });

  test('every section passes its registry schema', () => {
    for (const def of registry.all().slice(0, 9)) {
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
    const missing = props.hero.slides
      .flatMap((s) => [s.image, s.mobileImage])
      .filter(Boolean)
      .filter((img) => !existsSync(fileURLToPath(new URL(`../../frontend/public${img.url}`, import.meta.url))));
    assert.deepEqual(missing, []);
  });
});

// The other pages: every section the seed makes for them passes the registry, and the sample values match the data.
import { OTHER_DATA_FILES, otherProps } from '../scripts/seed/mappers/others.js';
import { exampleTabs, PAGES, PRODUCT_PAGE_KEYS } from '@strugglestyle/sections';
import { pageSections, tabsFromData } from '../scripts/seed/mappers/pages.js';

describe('the other pages from frontend/data', () => {
  let all;
  before(async () => {
    all = await loadData([...new Set([...HOME_DATA_FILES, ...OTHER_DATA_FILES])]);
  });

  test('every section of every page passes its registry schema', () => {
    for (const [page, sections] of Object.entries(pageSections(all))) {
      for (const section of sections) {
        if (section.link) continue;
        const result = validateProps(registry.get(section.type), section.props);
        assert.equal(result.success, true, `${page}/${section.id}: ${JSON.stringify(result.errors)}`);
      }
    }
  });

  test('counts and sample values match the data files', () => {
    const o = otherProps(all);
    assert.equal(o.about.team.members.length, 2);
    assert.equal(o.about.locations.offices.length, 3);
    assert.equal(o.manufacturing.factoryGlance.factories[1].specs[0].label, 'Established');
    assert.equal(o.manufacturing.partners.rows.length, 2);
    assert.equal(o.sustainability.rows.length, 5);
    assert.equal(o.sustainability.rows[2].props.checks[0].lead, 'Upstream operations:');
    assert.equal(o.quote.quoteRequest.countries.length, 16);
  });
});

describe('the product pages from frontend/data', () => {
  let all;
  before(async () => {
    all = await loadData([...new Set([...HOME_DATA_FILES, ...OTHER_DATA_FILES])]);
  });

  test("the Denim page's collections, one full builder per tab, are the example in the section definition", () => {
    assert.deepEqual(tabsFromData(all.productBuilder.productBuilders.denim), exampleTabs());
  });

  test('every product page starts with the Denim collections and names its own product', () => {
    const pages = pageSections(all);
    for (const key of PRODUCT_PAGE_KEYS) {
      const builder = pages[key].find((s) => s.type === 'productBuilder').props;
      assert.equal(`/products/${builder.product}`, PAGES[key].path);
      assert.deepEqual(
        builder.collections.map((t) => [t.label, t.initial.top, t.initial.bottom]),
        [
          ['Jacket & jeans', 'blazer', 'pants'],
          ['Vest & maxi skirt', 'shirt', 'skirt'],
        ],
      );
    }
  });
});
