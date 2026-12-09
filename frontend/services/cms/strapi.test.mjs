import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { fetchStrapi, fromCms, query, path } from './strapi.js';
import { toMedia } from '../../utils/media.js';

const realFetch = globalThis.fetch;
const realError = console.error;
let logs;
beforeEach(() => {
  logs = [];
  console.error = (...a) => logs.push(a.join(' '));
  process.env.STRAPI_API_TOKEN = 't0ken';
});
afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realError;
  delete process.env.STRAPI_URL;
});

test('no STRAPI_URL: local data, CMS never called', async () => {
  delete process.env.STRAPI_URL;
  const out = await fromCms(() => assert.fail('cms called'), () => 'local');
  assert.equal(out, 'local');
});

test('500: local data plus a [cms] log line', async () => {
  process.env.STRAPI_URL = 'http://cms.test';
  globalThis.fetch = async () => new Response('boom', { status: 500 });
  const out = await fromCms(() => fetchStrapi('/home-page'), () => 'local');
  assert.equal(out, 'local');
  assert.match(logs[0], /^\[cms\].*\/home-page.*500/);
});

test('200: normalized data, bearer token and tags sent', async () => {
  process.env.STRAPI_URL = 'http://cms.test/';
  let seen;
  globalThis.fetch = async (url, init) => {
    seen = { url, init };
    return Response.json({ data: { title: 'Hi' } });
  };
  const out = await fromCms(() => fetchStrapi('/home-page', { tags: ['home-page'] }).then((r) => r.data.title), () => 'local');
  assert.equal(out, 'Hi');
  assert.equal(seen.url, 'http://cms.test/api/home-page');
  assert.equal(seen.init.headers.Authorization, 'Bearer t0ken');
  assert.deepEqual(seen.init.next, { tags: ['home-page'], revalidate: 300 });
  assert.equal(logs.length, 0);
});

test('toMedia resolves only relative /uploads paths against STRAPI_URL', () => {
  process.env.STRAPI_URL = 'http://cms.test';
  assert.equal(toMedia('/uploads/a.jpg').url, 'http://cms.test/uploads/a.jpg');
  assert.equal(toMedia({ url: '/uploads/b.jpg' }).url, 'http://cms.test/uploads/b.jpg');
  assert.equal(toMedia('/images/a.jpg').url, '/images/a.jpg');
  assert.equal(toMedia('https://cdn.x/a.jpg').url, 'https://cdn.x/a.jpg');
  delete process.env.STRAPI_URL;
  assert.equal(toMedia('/uploads/a.jpg').url, '/uploads/a.jpg');
});

test('query builds Strapi nested populate, filters and sort', () => {
  assert.equal(query({ populate: { heroSlides: { populate: '*' }, seo: true } }), 'populate[heroSlides][populate]=*&populate[seo]=true');
  assert.equal(query({ filters: { slug: { $eq: 'a b' } } }), 'filters[slug][%24eq]=a%20b');
  assert.equal(path('articles', { sort: 'date:desc' }, { collection: true }), '/articles?pagination[pageSize]=200&sort=date%3Adesc');
});

test('a failure after a good response serves that response; a path never fetched still throws', async () => {
  process.env.STRAPI_URL = 'http://cms.test';
  globalThis.fetch = async () => Response.json({ data: 'good' });
  assert.deepEqual(await fetchStrapi('/stale-check'), { data: 'good' });
  globalThis.fetch = async () => { throw new Error('connect refused'); };
  assert.deepEqual(await fetchStrapi('/stale-check'), { data: 'good' });
  assert.match(logs.at(-1), /last good response/);
  globalThis.fetch = async () => new Response('x', { status: 500 });
  assert.deepEqual(await fetchStrapi('/stale-check'), { data: 'good' });
  await assert.rejects(() => fetchStrapi('/never-fetched'), /500/);
});
