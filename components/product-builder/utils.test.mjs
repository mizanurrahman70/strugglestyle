import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productBuilders } from '../../data/productBuilder.js';
import {
  colourLabelOf,
  colourSummary,
  currentLookUrl,
  initialSelection,
  lookCode,
  lookName,
  lookUrl,
  pickColour,
  pickFabric,
  pickGarment,
  swatchSmallUrl,
  swatchUrl,
  tileUrl,
  warmUrls,
  worn,
} from './utils.js';

const cat = productBuilders.woven;
const start = () => initialSelection(cat);

test('the starting look is a white poplin shirt and trousers', () => {
  const sel = start();
  assert.deepEqual(
    worn(cat, sel).map((g) => g.id),
    ['shirt', 'pants'],
  );
  assert.equal(lookName(cat, sel), 'Poplin shirt & trousers');
  assert.equal(lookCode(cat, sel), 'SS-SHPT-PO-WHI');
  assert.equal(currentLookUrl(cat, sel), '/products/woven/looks/shirt-pants-ss-w06-white.webp');
});

test('the denim style bar starts the avatar in the style’s own garments', () => {
  const sel = initialSelection(productBuilders.denim, productBuilders.denim.styles[0]);
  assert.deepEqual(
    worn(productBuilders.denim, sel).map((g) => g.id),
    ['blazer', 'pants'],
  );
});

test('a full garment replaces the top and bottom, and a top or bottom replaces the full garment', () => {
  const dress = pickGarment(cat, start(), 'dress');
  assert.equal(dress.full, 'dress');
  assert.equal(dress.top, null);
  assert.equal(dress.bottom, null);
  assert.equal(currentLookUrl(cat, dress), '/products/woven/looks/dress-none-ss-w06-white.webp');
  const back = pickGarment(cat, dress, 'skirt');
  assert.deepEqual([back.full, back.top, back.bottom], [null, null, 'skirt']);
  assert.equal(currentLookUrl(cat, back), '/products/woven/looks/none-skirt-ss-w06-white.webp');
});

test('the avatar always wears something: taking off the last garment is ignored', () => {
  const only = pickGarment(cat, pickGarment(cat, start(), 'shirt'), 'pants'); // both taken off one by one
  assert.deepEqual([only.top, only.bottom], [null, 'pants']); // the first removal worked, the second was ignored
  const dress = pickGarment(cat, start(), 'dress');
  assert.equal(pickGarment(cat, dress, 'dress'), dress);
});

test('picking the worn top again takes it off while a bottom remains', () => {
  const bare = pickGarment(cat, start(), 'shirt');
  assert.equal(bare.top, null);
  assert.equal(currentLookUrl(cat, bare), '/products/woven/looks/none-pants-ss-w06-white.webp');
});

test('each worn garment keeps its own colour, and two colours read "first-second"', () => {
  let sel = pickFabric(cat, start(), 'ss-s07'); // champagne: white does not exist in satin
  sel = pickColour(sel, 'pants', 'lilac');
  assert.equal(currentLookUrl(cat, sel), '/products/woven/looks/shirt-pants-ss-s07-champagne-lilac.webp');
  assert.equal(colourSummary(cat, sel), 'Champagne / Lilac');
  assert.equal(lookCode(cat, sel), 'SS-SHPT-ST-CHA-LIL');
});

test('a colour carries over to a new fabric when it offers it, otherwise the first colour is used', () => {
  let sel = pickColour(start(), 'pants', 'black');
  sel = pickFabric(cat, sel, 'ss-s07');
  assert.equal(sel.colours.pants, 'black'); // black exists in satin too
  assert.equal(sel.colours.shirt, 'champagne'); // white does not
  assert.equal(colourLabelOf(cat, sel, 'shirt'), 'Champagne');
  assert.equal(pickFabric(cat, sel, 'ss-s07'), sel);
});

test('path builders: swatches, tiles and explicit colours', () => {
  assert.equal(swatchUrl(cat, 'ss-w06', 'sky'), '/images/swatches/ss-w06-sky.webp');
  assert.equal(swatchSmallUrl(cat, 'ss-w06', 'sky'), '/images/swatches/ss-w06-sky-sm.webp');
  assert.equal(tileUrl(cat, start(), cat.garments[0]), '/products/woven/looks/shirt-none-ss-w06-white.webp');
  assert.equal(tileUrl(cat, start(), cat.garments[3]), '/products/woven/looks/none-pants-ss-w06-white.webp');
  assert.equal(
    lookUrl(cat, start(), 'shirt', 'pants', 'ss-s07', 'emerald', 'black'),
    '/products/woven/looks/shirt-pants-ss-s07-emerald-black.webp',
  );
});

test('the warm list holds every look one click away', () => {
  const urls = warmUrls(cat, start());
  assert.equal(new Set(urls).size, urls.length);
  // other garment pairs in the current colours
  assert.ok(urls.includes('/products/woven/looks/blazer-skirt-ss-w06-white.webp'));
  assert.ok(urls.includes('/products/woven/looks/dress-none-ss-w06-white.webp'));
  // this look with each garment in its other colours
  assert.ok(urls.includes('/products/woven/looks/shirt-pants-ss-w06-sky-white.webp'));
  assert.ok(urls.includes('/products/woven/looks/shirt-pants-ss-w06-white-black.webp'));
  // never an empty look
  assert.ok(!urls.some((u) => u.includes('none-none')));
});
