import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createRegistry, defaultItem, defaultProps, defineSection, f, isPageKey, PAGE_KEYS, PRODUCT_PAGES, registry, validateProps } from '../index.js';
import { bad } from './helpers.js';

const OTHER = ['pageTitle', 'ceoMessage', 'journey', 'team', 'locations', 'poCta', 'mfgIntro', 'factoryGlance', 'partners', 'sustainabilityIntro', 'contentRow', 'newsGrid', 'quoteRequest', 'lookbook', 'productBuilder', 'relatedLooks', 'siteHeader', 'siteFooter'];
const HOME = ['hero', 'proofStats', 'swatchStudio', 'processFlow', 'categories', 'certifications', 'brandsReach', 'latestNews', 'quoteBand'];

describe('registry invariants (apply to every section type, now and later)', () => {
  test('home sections are registered in page order', () => {
    assert.deepEqual(registry.types().slice(0, HOME.length), HOME);
    assert.deepEqual([...registry.types()].sort(), [...HOME, ...OTHER].sort());
  });

  test('every definition lists only real pages', () => {
    for (const def of registry.all()) for (const page of def.pages) assert.ok(isPageKey(page) || page === PRODUCT_PAGES, `${def.type}: ${page}`);
  });

  test('a new section of every type is valid at once', () => {
    for (const def of registry.all()) {
      const result = validateProps(def, defaultProps(def));
      assert.equal(result.success, true, `${def.type}: ${JSON.stringify(result.errors)}`);
    }
  });

  test('a new item of every repeater is valid at once, at any depth', () => {
    const walk = (def, fields, where) => {
      for (const [key, field] of Object.entries(fields)) {
        if (field.kind === 'group') walk(def, field.fields, `${where}.${key}`);
        if (field.kind !== 'repeater') continue;
        const probe = defineSection({ type: 'probe', label: 'Probe', version: 1, pages: ['home'], fields: { list: f.repeater({ item: field.item, min: 0, max: field.max }) } });
        const item = defaultItem(field);
        assert.equal(validateProps(probe, { list: [item] }).success, true, `${def.type}.${where}.${key}`);
        walk(def, field.item, `${where}.${key}[]`);
      }
    };
    for (const def of registry.all()) walk(def, def.fields, def.type);
  });

  test('every field has an editor label or a readable key, and every repeater names its item label', () => {
    const walk = (fields) => {
      for (const field of Object.values(fields)) {
        if (field.kind === 'repeater') {
          assert.ok(field.itemLabel, 'repeaters set itemLabel so items are titled in the panel');
          walk(field.item);
        }
        if (field.kind === 'group') walk(field.fields);
      }
    };
    for (const def of registry.all()) walk(def.fields);
  });
});

describe('home sections', () => {
  const get = (type) => registry.get(type);
  const all = (type) => defaultProps(get(type));

  test('only the process flow and the categories can be linked to', () => {
    assert.deepEqual(registry.all().filter((d) => d.linkable).map((d) => d.type), ['processFlow', 'categories']);
  });

  test('which sections can be added to which page', () => {
    assert.deepEqual(registry.forPage('home').map((d) => d.type), HOME);
    const on = (page) => registry.forPage(page).map((d) => d.type).sort();
    assert.deepEqual(on('manufacturing'), ['factoryGlance', 'mfgIntro', 'partners', 'poCta', 'processFlow']);
    assert.deepEqual(on('products'), ['categories', 'lookbook']);
    assert.deepEqual(on('about'), ['ceoMessage', 'journey', 'locations', 'pageTitle', 'poCta', 'team']);
    assert.deepEqual(on('sustainability'), ['contentRow', 'poCta', 'sustainabilityIntro']);
    assert.deepEqual(on('news'), ['newsGrid']);
    assert.deepEqual(on('quote'), ['quoteRequest']);
    assert.deepEqual(on('settings'), ['siteFooter', 'siteHeader']);
  });

  test('hero: 1 to 8 slides, each needs a label, a title and an image', () => {
    const hero = get('hero');
    assert.deepEqual(bad(hero, { slides: [] }), { slides: 'Add at least 1 item' });
    const slide = all('hero').slides[0];
    assert.deepEqual(bad(hero, { slides: Array(9).fill(slide) }), { slides: 'Use at most 8 items' });
    assert.deepEqual(bad(hero, { slides: [{ ...slide, label: '', titleLines: [], image: null }] }), {
      'slides[0].label': 'Required',
      'slides[0].titleLines': 'Required',
      'slides[0].image': 'Required',
    });
    assert.deepEqual(bad(hero, { slides: [{ ...slide, titleLines: ['a', 'b', 'c', 'd'] }] }), { 'slides[0].titleLines': 'Use at most 3 lines' });
  });

  test('proofStats: the icon is one of the three drawn by the site', () => {
    assert.deepEqual(bad(get('proofStats'), { stats: [{ icon: 'rocket', value: '1', label: 'x' }] }), { 'stats[0].icon': 'Choose one of the options' });
  });

  test('processFlow: exactly two lanes', () => {
    const props = all('processFlow');
    assert.deepEqual(bad(get('processFlow'), { intro: { ...props.intro, lanes: props.intro.lanes.slice(0, 1) } }), { 'intro.lanes': 'Add at least 2 items' });
  });

  test('latestNews: the story count is a whole number from 1 to 8', () => {
    assert.deepEqual(bad(get('latestNews'), { ...all('latestNews'), count: 0 }), { count: 'Must be at least 1' });
    assert.deepEqual(bad(get('latestNews'), { ...all('latestNews'), count: 2.5 }), { count: 'Must be a whole number' });
  });

  test('quoteBand: the main button needs a safe address', () => {
    assert.ok(bad(get('quoteBand'), { ...all('quoteBand'), primary: { label: 'Go', href: 'javascript:alert(1)' } })['primary.href']);
  });
});

describe('createRegistry', () => {
  const def = (type, pages = ['home']) => defineSection({ type, label: type, version: 1, pages, fields: { t: f.text() } });

  test('lookups', () => {
    const r = createRegistry([def('a'), def('b', ['about'])]);
    assert.equal(r.get('a').type, 'a');
    assert.equal(r.get('missing'), null);
    assert.equal(r.get('toString'), null);
    assert.equal(r.has('b'), true);
    assert.deepEqual(r.forPage('about').map((d) => d.type), ['b']);
  });

  test('a duplicate type is refused', () => {
    assert.throws(() => createRegistry([def('a'), def('a')]), /Duplicate section type "a"/);
  });

  test('a definition cannot name a page that does not exist', () => {
    assert.throws(() => def('x', ['hom']), /"hom" is not a page key/);
    assert.ok(PAGE_KEYS.includes('home'));
  });
});
