import assert from 'node:assert/strict';
import { request as httpRequest } from 'node:http';
import { after, before, beforeEach, describe, test } from 'node:test';
import mongoose from 'mongoose';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { connectDatabase, disconnectDatabase, isDatabaseReady } from '../src/db/connect.js';
import { Entry, Page } from '../src/models/index.js';
import { testEnv } from './helpers/env.js';
import { serve } from './helpers/http.js';

const NOW = new Date('2026-12-01T10:00:00Z');
const section = (id, title) => ({ id, type: 'hero', v: 1, hidden: false, props: { title } });
const published = (sections) => ({ sections, publishedAt: NOW, publishedBy: new mongoose.Types.ObjectId() });
const entry = (collection, slug, data, extra = {}) => ({
  collection,
  slug,
  order: 0,
  draft: { data: { title: `DRAFT ${slug}` } },
  published: { data, publishedAt: NOW, publishedBy: new mongoose.Types.ObjectId() },
  ...extra,
});

describe('public read API', () => {
  let repl;
  let srv;
  before(async () => {
    repl = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    await connectDatabase(repl.getUri());
    srv = await serve(createApp({ config: loadConfig(testEnv()), dbReady: isDatabaseReady, log: { error() {} } }));
  });
  after(async () => {
    await srv.close();
    await disconnectDatabase();
    await repl.stop();
  });
  beforeEach(async () => {
    await Promise.all([Page.deleteMany({}), Entry.deleteMany({})]);
  });

  const get = async (path, init) => {
    const res = await srv.request(path, init);
    return { res, body: await res.json().catch(() => null) };
  };

  describe('pages', () => {
    test('returns the published sections in order, with the publish time', async () => {
      await Page.create({
        key: 'home',
        draft: { sections: [section('a', 'draft title')] },
        published: published([section('b', 'Second'), section('a', 'First')]),
      });
      const { res, body } = await get('/pages/home');
      assert.equal(res.status, 200);
      assert.match(res.headers.get('content-type'), /application\/json/);
      assert.deepEqual(
        body.sections.map((s) => s.id),
        ['b', 'a'],
      );
      assert.deepEqual(body.sections[0], section('b', 'Second'));
      assert.equal(body.publishedAt, NOW.toISOString());
      assert.equal(body.key, 'home');
    });

    test('a draft is not public: visitors see the published copy, never the draft', async () => {
      await Page.create({
        key: 'home',
        draft: { rev: 7, sections: [section('a', 'SECRET DRAFT TITLE')] },
        published: published([section('a', 'Live title')]),
      });
      const { body } = await get('/pages/home');
      const text = JSON.stringify(body);
      assert.equal(body.sections[0].props.title, 'Live title');
      assert.doesNotMatch(text, /SECRET DRAFT/);
      assert.deepEqual(Object.keys(body).sort(), ['key', 'publishedAt', 'sections'], 'no draft, ids, rev, mediaRefs or publishedBy');
    });

    test('a page that was never published answers 404, the same as a page that does not exist', async () => {
      await Page.create({ key: 'about', draft: { sections: [section('a', 'Only a draft')] } });
      const never = await get('/pages/about');
      const missing = await get('/pages/home');
      assert.equal(never.res.status, 404);
      assert.deepEqual(never.body, { error: { code: 'not_found', message: 'Page not found' } });
      assert.deepEqual(missing.body, never.body);
    });

    test('an unknown key, or one that is not a plain page key, answers 404', async () => {
      for (const key of ['nope', '__proto__', 'constructor', 'HOME', 'home%20', '%24where', 'home.json']) {
        assert.equal((await get(`/pages/${key}`)).res.status, 404, key);
      }
    });

    test('there is no public draft route', async () => {
      await Page.create({ key: 'home', draft: { sections: [section('a', 'D')] }, published: published([section('a', 'L')]) });
      assert.equal((await get('/pages/home/draft')).res.status, 404);
    });

    test('the settings page can be read too', async () => {
      await Page.create({ key: 'settings', draft: { sections: [] }, published: published([]) });
      const { res, body } = await get('/pages/settings');
      assert.equal(res.status, 200);
      assert.deepEqual(body.sections, []);
    });

    test('a repeat request with the ETag is answered 304', async () => {
      await Page.create({ key: 'home', draft: { sections: [] }, published: published([section('a', 'L')]) });
      const first = await srv.request('/pages/home');
      const etag = first.headers.get('etag');
      assert.ok(etag);
      // fetch() adds `Cache-Control: no-cache` to conditional requests, which turns the 304 off, so use node:http.
      const status = await new Promise((resolve, reject) => {
        httpRequest(`${srv.base}/pages/home`, { headers: { 'if-none-match': etag } }, (res) => {
          res.resume();
          resolve(res.statusCode);
        })
          .on('error', reject)
          .end();
      });
      assert.equal(status, 304);
    });
  });

  describe('collections', () => {
    test('lists only published entries, with their published data', async () => {
      await Entry.create([
        entry('certifications', 'leed-gold', { name: 'LEED Gold' }, { order: 1 }),
        entry('certifications', 'bsci', { name: 'BSCI' }, { order: 2 }),
        { collection: 'certifications', slug: 'draft-only', order: 3, draft: { data: { name: 'Hidden' } } },
      ]);
      const { res, body } = await get('/collections/certifications');
      assert.equal(res.status, 200);
      assert.equal(body.collection, 'certifications');
      assert.deepEqual(
        body.entries.map((e) => e.slug),
        ['leed-gold', 'bsci'],
      );
      assert.deepEqual(body.entries[0], { slug: 'leed-gold', order: 1, data: { name: 'LEED Gold' }, publishedAt: NOW.toISOString() });
      assert.doesNotMatch(JSON.stringify(body), /Hidden|DRAFT/);
    });

    test('entries come in manual order, and news comes newest first', async () => {
      await Entry.create([
        entry('brands', 'c', { name: 'C' }, { order: 3 }),
        entry('brands', 'a', { name: 'A' }, { order: 1 }),
        entry('brands', 'b', { name: 'B' }, { order: 2 }),
        entry('news', 'old', { date: '2025-01-05' }, { order: 1 }),
        entry('news', 'new', { date: '2026-10-12' }, { order: 3 }),
        entry('news', 'mid', { date: '2026-02-01' }, { order: 2 }),
      ]);
      assert.deepEqual(
        (await get('/collections/brands')).body.entries.map((e) => e.slug),
        ['a', 'b', 'c'],
      );
      assert.deepEqual(
        (await get('/collections/news')).body.entries.map((e) => e.slug),
        ['new', 'mid', 'old'],
      );
    });

    test('an empty collection is a normal empty list', async () => {
      const { res, body } = await get('/collections/fabrics');
      assert.equal(res.status, 200);
      assert.deepEqual(body, { collection: 'fabrics', entries: [] });
    });

    test('an unknown collection answers 404', async () => {
      for (const name of ['nope', '__proto__', 'News', 'admins', 'pages']) {
        assert.equal((await get(`/collections/${name}`)).res.status, 404, name);
      }
    });

    test('one entry by slug', async () => {
      await Entry.create(entry('news', 'denim-finishing', { title: 'Denim' }, { order: 1 }));
      const { res, body } = await get('/collections/news/denim-finishing');
      assert.equal(res.status, 200);
      assert.deepEqual(body, {
        collection: 'news',
        slug: 'denim-finishing',
        order: 1,
        data: { title: 'Denim' },
        publishedAt: NOW.toISOString(),
      });
    });

    test('an article that exists only as a draft answers 404', async () => {
      await Entry.create({ collection: 'news', slug: 'secret', draft: { data: { title: 'Not yet' } } });
      const { res, body } = await get('/collections/news/secret');
      assert.equal(res.status, 404);
      assert.deepEqual(body, { error: { code: 'not_found', message: 'Entry not found' } });
      assert.deepEqual((await get('/collections/news/nothing-here')).body, body, 'same answer as a missing entry');
    });

    test('a slug with the wrong shape answers 404 without touching the database', async () => {
      for (const slug of ['Bad', 'a..b', '%24ne', 'a%2Fb', 'x'.repeat(100)]) {
        assert.equal((await get(`/collections/news/${slug}`)).res.status, 404, slug);
      }
    });

    test('the same slug in another collection is a different entry', async () => {
      await Entry.create([entry('news', 'x', { title: 'N' }), entry('brands', 'x', { name: 'B' })]);
      assert.equal((await get('/collections/news/x')).body.data.title, 'N');
      assert.equal((await get('/collections/brands/x')).body.data.name, 'B');
    });
  });
});
