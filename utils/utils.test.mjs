import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cn } from './cn.js';
import { toMedia, mediaUrl } from './media.js';
import { formatNumber, formatUsd, formatPieces } from './format.js';
import { withQuery, readParam } from './query.js';
import { clamp } from './dom.js';
import { easeOutCubic } from './motion.js';

test('cn merges conflicting classes, including project tokens', () => {
  assert.equal(cn('p-4', 'p-8'), 'p-8');
  assert.equal(cn('rounded-big', 'rounded-small'), 'rounded-small');
  assert.equal(cn('text-muted', 'text-green-700'), 'text-green-700');
  assert.equal(cn('text-[17px] text-muted'), 'text-[17px] text-muted'); // size and colour don't conflict
  assert.equal(cn('shadow-card', 'shadow-lg'), 'shadow-lg');
  assert.equal(cn('phone:p-4', 'phone:p-2'), 'phone:p-2');
  assert.equal(cn('a', false && 'b', { c: true, d: false }), 'a c');
});

test('toMedia normalizes paths, local objects and Strapi media', () => {
  assert.deepEqual(toMedia('images/a.jpg', 'A'), {
    url: 'images/a.jpg',
    alt: 'A',
    width: null,
    height: null,
    mime: null,
  });
  assert.equal(toMedia({ url: '/x.png', alt: 'X', width: 10, height: 5 }).width, 10);
  const strapi = { data: { attributes: { url: '/uploads/l.png', alternativeText: 'Logo', width: 40, height: 20 } } };
  assert.deepEqual(toMedia(strapi), { url: '/uploads/l.png', alt: 'Logo', width: 40, height: 20, mime: null });
  assert.equal(toMedia(null), null);
});

test('mediaUrl roots legacy-relative paths and keeps absolute ones', () => {
  assert.equal(mediaUrl('images/a.jpg'), '/images/a.jpg');
  assert.equal(mediaUrl('/images/a.jpg'), '/images/a.jpg');
  assert.equal(mediaUrl({ url: 'https://cdn.example.com/a.jpg' }), 'https://cdn.example.com/a.jpg');
  assert.equal(mediaUrl(null), '');
});

test('format matches legacy output', () => {
  assert.equal(formatNumber(100000), '100,000');
  assert.equal(formatUsd(12.5), '$12.50');
  assert.equal(formatPieces(1000), '1,000 pcs');
});

test('withQuery builds hand-off URLs and skips empty values', () => {
  assert.equal(
    withQuery('/quote', { look: 'Silk sleep set', category: 'Lingerie', x: '' }),
    '/quote?look=Silk+sleep+set&category=Lingerie',
  );
  assert.equal(withQuery('/quote', {}), '/quote');
  assert.equal(readParam({ look: ['a', 'b'] }, 'look'), 'a');
  assert.equal(readParam(new URLSearchParams('look=z'), 'look'), 'z');
  assert.equal(readParam({}, 'missing'), '');
});

test('clamp and easing', () => {
  assert.equal(clamp(150, 0, 100), 100);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(0), 0);
});

test('pick returns the entry whose key lists the variant', async () => {
  const { pick } = await import('./pick.js');
  assert.equal(pick('home', { 'base home': 'a', doc: 'b' }), 'a');
  assert.equal(pick('doc', { 'base home': 'a', doc: 'b' }), 'b');
  assert.equal(pick('x', { doc: 'b' }), undefined);
});
