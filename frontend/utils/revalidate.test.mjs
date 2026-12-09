import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRevalidateHandler, tagsForEvent, ALL_TAGS } from './revalidate.js';

const make = (secret = 's3cret') => {
  const calls = [];
  return { calls, POST: createRevalidateHandler({ getSecret: () => secret, revalidate: (...a) => calls.push(a) }) };
};
const req = (body, headers = {}) =>
  new Request('http://site.test/api/revalidate', { method: 'POST', headers, body: JSON.stringify(body) });

test('no secret: 401 and nothing revalidated', async () => {
  const { POST, calls } = make();
  assert.equal((await POST(req({ event: 'entry.publish', model: 'article' }))).status, 401);
  assert.equal(calls.length, 0);
});

test('wrong secret: 401 and nothing revalidated', async () => {
  const { POST, calls } = make();
  assert.equal((await POST(req({ model: 'article' }, { 'x-revalidate-secret': 'nope' }))).status, 401);
  assert.equal(calls.length, 0);
});

test('secret not configured on the site: always 401', async () => {
  const { POST, calls } = make('');
  assert.equal((await POST(req({ model: 'article' }, { 'x-revalidate-secret': '' }))).status, 401);
  assert.equal(calls.length, 0);
});

test('valid article event revalidates the articles tag', async () => {
  const { POST, calls } = make();
  const res = await POST(req({ event: 'entry.publish', model: 'article' }, { 'x-revalidate-secret': 's3cret' }));
  assert.equal(res.status, 200);
  assert.deepEqual(calls, [['articles', 'max']]);
});

test('single types map to their own tag; unknown model and the admin Trigger test clear nothing', async () => {
  assert.deepEqual(tagsForEvent({ model: 'home-page' }), ['home-page']);
  assert.deepEqual(tagsForEvent({ model: 'site-setting' }), ['site-setting']);
  assert.deepEqual(tagsForEvent({ model: 'product-builder' }), ['product-builders']);
  assert.deepEqual(tagsForEvent({ model: 'product-collection' }), ['product-collections']);
  assert.deepEqual(tagsForEvent({ model: 'order-process-step' }), ['order-process-steps']);
  assert.deepEqual(tagsForEvent({ event: 'trigger-test' }), []);
  const { POST, calls } = make();
  assert.equal((await POST(req({ event: 'trigger-test' }, { 'x-revalidate-secret': 's3cret' }))).status, 200);
  assert.equal(calls.length, 0);
});

test('media events revalidate every tag', () => {
  assert.deepEqual(tagsForEvent({ event: 'media.update', media: {} }), ALL_TAGS);
});
