import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STYLE_REPEAT, tabAfterKey, tabForHash, tabsOf } from './utils.js';

const styles = [{ id: 'jacket' }, { id: 'skirt' }];

test('the styles repeat to fill the bar', () => {
  const tabs = tabsOf(styles);
  assert.equal(tabs.length, 2 * STYLE_REPEAT);
  assert.deepEqual(
    tabs.slice(0, 4).map((t) => t.id),
    ['jacket', 'skirt', 'jacket', 'skirt'],
  );
  assert.equal(tabsOf(styles, 1).length, 2);
});

test('a URL hash picks the first tab of that style, otherwise the first tab', () => {
  assert.equal(tabForHash(styles, '#skirt'), 1);
  assert.equal(tabForHash(styles, '#jacket'), 0);
  assert.equal(tabForHash(styles, '#nope'), 0);
  assert.equal(tabForHash(styles, ''), 0);
});

test('arrow keys move through the tabs and wrap; Home and End jump', () => {
  assert.equal(tabAfterKey('ArrowRight', 0, 8), 1);
  assert.equal(tabAfterKey('ArrowRight', 7, 8), 0);
  assert.equal(tabAfterKey('ArrowLeft', 0, 8), 7);
  assert.equal(tabAfterKey('Home', 5, 8), 0);
  assert.equal(tabAfterKey('End', 2, 8), 7);
  assert.equal(tabAfterKey('Enter', 2, 8), null);
});
