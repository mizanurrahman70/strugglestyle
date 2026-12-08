import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headerVariant, isActive, isSolid } from './utils.js';

test('headerVariant picks the legacy header look for each route', () => {
  assert.equal(headerVariant('/'), 'home');
  for (const p of ['/products', '/manufacturing', '/news', '/quote']) assert.equal(headerVariant(p), 'solid', p);
  for (const p of ['/sustainability', '/about']) assert.equal(headerVariant(p), 'doc', p);
  assert.equal(headerVariant('/news/denim-finishing'), 'article');
  for (const p of ['/products/denim', '/products/woven']) assert.equal(headerVariant(p), 'product', p);
  // not-yet-built categories 404 inside the standard chrome
  for (const p of ['/products/sweater', '/products/lingerie', '/products/knit'])
    assert.equal(headerVariant(p), 'solid', p);
});

test('isActive marks the current page, including nested routes', () => {
  assert.equal(isActive('/', '/'), true);
  assert.equal(isActive('/', '/about'), false);
  assert.equal(isActive('/products', '/products/woven'), true);
  assert.equal(isActive('/news', '/news/buyer-guide'), true);
  assert.equal(isActive('/news', '/newsletter'), false);
});

test('only Home is transparent, and only until scrolled or the menu opens', () => {
  assert.equal(isSolid({ variant: 'home', scrolled: false, open: false }), false);
  assert.equal(isSolid({ variant: 'home', scrolled: true, open: false }), true);
  assert.equal(isSolid({ variant: 'home', scrolled: false, open: true }), true);
  for (const variant of ['solid', 'doc', 'article', 'product'])
    assert.equal(isSolid({ variant, scrolled: false, open: false }), true);
});
