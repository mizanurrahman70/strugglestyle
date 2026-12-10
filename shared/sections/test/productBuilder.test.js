// A product page's collection tabs: each a builder of its own, whose first look and avatar pictures must name what
// that tab offers.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { editPathFor, exampleTabs, isPageKey, migrate, PAGES, pageKeyForPath, pageOf, productPageKey, productPageSections, productSlugOf, registry, validateProps } from '../index.js';
import { bad, ok } from './helpers.js';

const def = registry.get('productBuilder');
const props = (fn = () => {}) => {
  const p = def.defaults();
  fn(p.collections[0], p);
  return p;
};
const picture = (extra) => ({ label: 'P', first: 'blazer', second: 'pants', fabric: 'ss-w06', colour: 'white', colour2: '', image: { url: '/a.webp', alt: '' }, ...extra });

describe('product builder section', () => {
  test('starts with the Denim collections, each a full builder', () => {
    ok(def, props());
    const tabs = def.defaults().collections;
    assert.deepEqual(tabs.map((t) => t.label), ['Jacket & jeans', 'Vest & maxi skirt']);
    assert.notEqual(tabs[0].garments, tabs[1].garments, 'tabs do not share their lists');
    assert.equal(exampleTabs()[0].garments.length, 5);
  });

  test('a new collection starts as a complete, valid builder', () => {
    const tab = def.fields.collections.defaultItem();
    ok(def, props((_, p) => p.collections.push(tab)));
  });

  test('keys are unique within a tab, but each tab is free to reuse them', () => {
    assert.deepEqual(bad(def, props((t) => (t.garments[1].id = 'shirt'))), {
      'collections[0].garments[1].id': 'Another garment has this key',
      'collections[0].initial.top': 'No garment has this key',
    });
    assert.deepEqual(bad(def, props((t) => (t.fabrics[0].colours[1].id = 'white'))), { 'collections[0].fabrics[0].colours[1].id': 'Another colour has this key' });
  });

  test('the first look names garments, a fabric and a colour of the same tab', () => {
    assert.deepEqual(bad(def, props((t) => (t.initial.top = 'jacket'))), { 'collections[0].initial.top': 'No garment has this key' });
    assert.deepEqual(bad(def, props((t) => (t.initial.bottom = 'shirt'))), { 'collections[0].initial.bottom': 'This garment is not worn as a bottom' });
    assert.deepEqual(bad(def, props((t) => (t.initial.colour = 'indigo'))), { 'collections[0].initial.colour': 'This fabric has no colour with this key' });
    assert.deepEqual(bad(def, props((t) => Object.assign(t.initial, { top: '', bottom: '' }))), { 'collections[0].initial.top': 'Name at least one garment' });
  });

  test('a renamed garment works once its key is consistent', () => {
    ok(def, props((t) => {
      t.garments[1].id = 'jacket';
      t.initial.top = 'jacket';
    }));
  });

  test('an avatar picture names an outfit, fabric and colours the tab has, once', () => {
    ok(def, props((t) => t.pictures.push(picture(), picture({ second: '', label: 'Jacket alone' }), picture({ colour2: 'black' }))));
    assert.deepEqual(bad(def, props((t) => t.pictures.push(picture({ first: 'pants' })))), { 'collections[0].pictures[0].first': 'This garment is not worn as a top or a full outfit' });
    assert.deepEqual(bad(def, props((t) => t.pictures.push(picture({ first: 'dress' })))), { 'collections[0].pictures[0].second': 'A full outfit is worn alone' });
    assert.deepEqual(bad(def, props((t) => t.pictures.push(picture({ colour: 'emerald' })))), { 'collections[0].pictures[0].colour': 'This fabric has no colour with this key' });
    assert.deepEqual(bad(def, props((t) => t.pictures.push(picture({ second: '', colour2: 'black' })))), { 'collections[0].pictures[0].colour2': 'Only for two garments' });
    assert.deepEqual(bad(def, props((t) => t.pictures.push(picture(), picture()))), { 'collections[0].pictures[1].first': 'Another picture shows this combination' });
  });

  test('version 1 (shared catalogue, outfit-only tabs) becomes one full builder per tab', () => {
    const v1 = {
      name: 'Knit',
      category: 'Knit',
      styles: [{ label: 'Everyday knit', thumb: { url: '/k.webp', alt: '' }, top: 'shirt', bottom: 'none', details: [] }],
      text: { ...def.defaults().text, upClose: 'Up close', detailsSuffix: 'details' },
    };
    const { props: v2 } = migrate(def, v1, 1);
    ok(def, v2);
    assert.equal(v2.product, 'knit');
    assert.deepEqual([v2.collections[0].label, v2.collections[0].thumb.url, v2.collections[0].initial.top, v2.collections[0].initial.bottom], ['Everyday knit', '/k.webp', 'shirt', '']);
  });

  test('lives on every product page: the first five and any product added under "Product categories"', () => {
    for (const slug of ['woven', 'denim', 'lingerie', 'sweater', 'knit']) {
      const key = productPageKey(slug);
      assert.equal(PAGES[key].path, `/products/${slug}`);
      assert.equal(productSlugOf(key), slug);
      assert.deepEqual(registry.forPage(key).map((d) => d.type), ['productBuilder', 'relatedLooks']);
    }
    assert.equal(productPageKey('swim-wear'), 'product-swim-wear');
    assert.equal(productSlugOf('product-swim-wear'), 'swim-wear');
    assert.equal(productSlugOf('product-denim'), null, 'a first product has one key only');
    assert.equal(pageKeyForPath('/products/swim-wear'), 'product-swim-wear');
    assert.deepEqual(pageOf('product-swim-wear'), { label: 'Swim Wear', path: '/products/swim-wear' });
    assert.equal(editPathFor('product-swim-wear'), '/edit/products/swim-wear');
    assert.deepEqual(registry.forPage('product-swim-wear').map((d) => d.type), ['productBuilder', 'relatedLooks']);
    assert.equal(registry.forPage('about').some((d) => d.type === 'productBuilder'), false);
    assert.equal(isPageKey('product-'), false);
    const sections = productPageSections('swim-wear');
    assert.equal(sections[0].props.product, 'swim-wear');
    for (const s of sections) assert.equal(validateProps(registry.get(s.type), s.props).success, true, s.type);
    assert.equal(productPageKey('Bad Slug'), null);
  });
});
