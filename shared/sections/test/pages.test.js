import assert from 'node:assert/strict';
import { test } from 'node:test';
import { editPathFor, isPageKey, PAGE_KEYS } from '../index.js';

test('the page keys are the seven pages, the five product pages and settings', () => {
  assert.deepEqual([...PAGE_KEYS].sort(), [
    'about', 'home', 'manufacturing', 'news', 'productDenim', 'productKnit', 'productLingerie', 'productSweater', 'productWoven', 'products', 'quote', 'settings', 'sustainability',
  ]);
});

test('isPageKey accepts only own keys', () => {
  assert.equal(isPageKey('home'), true);
  for (const bad of ['nope', 'toString', '__proto__', '', null, undefined, 3]) assert.equal(isPageKey(bad), false);
});

test('edit paths: home at /edit, others under /edit, settings has none', () => {
  assert.equal(editPathFor('home'), '/edit');
  assert.equal(editPathFor('about'), '/edit/about');
  assert.equal(editPathFor('settings'), null);
  assert.equal(editPathFor('nope'), null);
});
