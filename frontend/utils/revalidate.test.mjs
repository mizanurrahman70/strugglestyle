import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRevalidateHandler, tagsFromBody } from './revalidate.js';

const make = (secret = 's3cret') => {
  const calls = [];
  return { calls, POST: createRevalidateHandler({ getSecret: () => secret, revalidate: (...a) => calls.push(a) }) };
};
const req = (body, headers = {}) =>
  new Request('http://site.test/api/revalidate', { method: 'POST', headers, body: JSON.stringify(body) });
const ok = { 'x-revalidate-secret': 's3cret' };

test('no secret: 401 and nothing revalidated', async () => {
  const { POST, calls } = make();
  assert.equal((await POST(req({ tags: ['page:home'] }))).status, 401);
  assert.equal(calls.length, 0);
});

test('wrong secret: 401 and nothing revalidated', async () => {
  const { POST, calls } = make();
  assert.equal((await POST(req({ tags: ['page:home'] }, { 'x-revalidate-secret': 'nope' }))).status, 401);
  assert.equal(calls.length, 0);
});

test('secret not configured on the site: always 401', async () => {
  const { POST, calls } = make('');
  assert.equal((await POST(req({ tags: ['page:home'] }, { 'x-revalidate-secret': '' }))).status, 401);
  assert.equal(calls.length, 0);
});

test('a valid request revalidates each tag once', async () => {
  const { POST, calls } = make();
  const res = await POST(req({ tags: ['page:home', 'collection:news', 'entry:news:my-story', 'page:home'] }, ok));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { revalidated: true, tags: ['page:home', 'collection:news', 'entry:news:my-story'] });
  assert.deepEqual(calls, [['page:home', 'max'], ['collection:news', 'max'], ['entry:news:my-story', 'max']]);
});

test('tags of an unknown shape are ignored', () => {
  assert.deepEqual(tagsFromBody({ tags: ['page:home', 'home-page', 'page:', 'x:y', 5, null, 'page:a b', 'entry:a:b:c'] }), ['page:home']);
  assert.deepEqual(tagsFromBody({ tags: 'page:home' }), []);
  assert.deepEqual(tagsFromBody(null), []);
});

test('no tags, or a body that is not JSON, revalidates nothing and still answers 200', async () => {
  const { POST, calls } = make();
  assert.equal((await POST(req({}, ok))).status, 200);
  assert.equal((await POST(new Request('http://site.test/api/revalidate', { method: 'POST', headers: ok, body: 'nope' }))).status, 200);
  assert.equal(calls.length, 0);
});

test('a request cannot revalidate more than 100 tags', () => {
  const tags = Array.from({ length: 150 }, (_, i) => `entry:news:s${i}`);
  assert.equal(tagsFromBody({ tags }).length, 100);
});
