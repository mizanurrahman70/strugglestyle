// Seeding an empty database with the home page and everything it shows (task 2.8).
import assert from 'node:assert/strict';
import { access, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, describe, test } from 'node:test';
import { collections, PRODUCT_PAGE_KEYS, registry } from '@strugglestyle/sections';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { isDatabaseReady } from '../src/db/connect.js';
import { Entry, Media, Page, Version } from '../src/models/index.js';
import { createContentService } from '../src/services/content/index.js';
import { createLocalStorage } from '../src/services/storage/local.js';
import { loadData } from '../scripts/seed/lib/load-data.js';
import { publicReader } from '../scripts/seed/lib/link-media.js';
import { HOME_DATA_FILES, homeProps } from '../scripts/seed/mappers/home.js';
import { collectionEntries } from '../scripts/seed/mappers/collections.js';
import { runSeed, SEED_DATA_FILES, summarize } from '../scripts/seed/run.js';
import { startTestDatabase } from './helpers/db.js';
import { testEnv } from './helpers/env.js';
import { serve } from './helpers/http.js';

const PUBLIC_DIR = fileURLToPath(new URL('../../frontend/public/', import.meta.url));
const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  );

/** Image values differ between the data files (site paths) and the database (library files): compare their alt text only. */
const textOnly = (value) =>
  JSON.parse(
    JSON.stringify(value, (key, v) =>
      v && typeof v === 'object' && typeof v.url === 'string' && typeof v.alt === 'string' ? { alt: v.alt } : v,
    ),
  );

describe('seed: home page and what it shows', () => {
  let db;
  let data;
  let uploads;
  let storage;
  let srv;
  const get = async (path) => (await srv.request(path)).json();
  const seed = (options = {}) => runSeed({ data, storage, read: publicReader(PUBLIC_DIR), ...options });

  before(async () => {
    db = await startTestDatabase();
    data = await loadData(SEED_DATA_FILES);
    uploads = await mkdtemp(join(tmpdir(), 'ss-seed-'));
    storage = createLocalStorage({ dir: uploads });
    srv = await serve(createApp({ config: loadConfig(testEnv()), dbReady: isDatabaseReady, storage, log: { error() {} } }));
  });
  after(async () => {
    await srv.close();
    await db.stop();
    await rm(uploads, { recursive: true, force: true });
  });

  describe('first run on an empty database', () => {
    let first;
    before(async () => {
      await db.clear();
      first = await seed();
    });

    test('reports what it did, with nothing missing or failed', () => {
      assert.deepEqual(first.failed, []);
      assert.deepEqual(first.media.missing, []);
      assert.deepEqual(first.pages.created, [
        'manufacturing',
        'products',
        ...PRODUCT_PAGE_KEYS,
        'about',
        'sustainability',
        'news',
        'quote',
        'home',
      ]);
      const expected = Object.values(collectionEntries(data)).reduce((n, list) => n + list.length, 0);
      assert.equal(first.entries.created, expected);
      assert.ok(first.media.uploaded > 20, `uploaded ${first.media.uploaded}`);
      assert.match(
        summarize(first),
        /Pages: 12 created \(manufacturing, products, productLingerie, productDenim, productSweater, productWoven, productKnit, about, sustainability, news, quote, home\)/,
      );
    });

    test('GET /pages/home returns every home section, in order, with the values from data/*.js', async () => {
      const home = await get('/pages/home');
      assert.deepEqual(
        home.sections.map((s) => s.id),
        ['hero', 'proof-stats', 'swatch-studio', 'process', 'categories', 'certifications', 'brands-reach', 'latest-news', 'quote-band'],
      );
      assert.deepEqual(
        home.sections.map((s) => s.type),
        registry.types().slice(0, 9),
      );
      const expected = homeProps(data);
      for (const section of home.sections) {
        if (section.link) continue; // checked below: these show another page's content
        assert.deepEqual(textOnly(section.props), textOnly(expected[section.type]), section.id);
      }
      assert.equal(home.sections[0].props.slides.length, 5);
      assert.equal(home.sections[0].props.slides[1].titleLines[0], 'Responsible raw materials');
    });

    test("home's process section resolves to the Manufacturing page's content, and its categories to Products'", async () => {
      const [home, manufacturing, products] = await Promise.all([get('/pages/home'), get('/pages/manufacturing'), get('/pages/products')]);
      const process = home.sections.find((s) => s.id === 'process');
      const procurement = manufacturing.sections.find((s) => s.id === 'procurement');
      assert.deepEqual(process.props, procurement.props);
      assert.equal(process.props.intro.title, 'From purchase order to shipped cartons');
      assert.deepEqual(process.link, { page: 'manufacturing', sectionId: 'procurement' });
      assert.deepEqual(process.display, { mode: 'home' });
      assert.deepEqual(procurement.display, { mode: 'page' });
      const categories = home.sections.find((s) => s.id === 'categories');
      assert.deepEqual(categories.props, products.sections[0].props);
      assert.equal(categories.props.intro.title, 'Offering a diverse range of products');
    });

    test('the stored home page holds links, not copies', async () => {
      const stored = await Page.findOne({ key: 'home' }).lean();
      const process = stored.published.sections.find((s) => s.id === 'process');
      assert.equal('props' in process, false);
      assert.deepEqual(stored.draft.sections, stored.published.sections, 'draft and published start equal');
    });

    test('every collection the home page uses is published, in order', async () => {
      const expected = collectionEntries(data);
      for (const def of collections.all()) {
        const { entries } = await get(`/collections/${def.name}`);
        assert.equal(entries.length, expected[def.name].length, def.name);
        const wanted = def.sort ? [...expected[def.name]].sort((a, b) => b.data.date.localeCompare(a.data.date)) : expected[def.name];
        assert.deepEqual(
          entries.map((e) => e.slug),
          wanted.map((e) => e.slug),
          def.name,
        );
      }
      const { data: step8 } = await get('/collections/processSteps/step-8');
      assert.equal(step8.title, 'Shipping & storage');
    });

    test('pictures are in the media library, linked with id, size and alt text', async () => {
      const brand = (await get('/collections/brands/h-m')).data;
      assert.match(brand.logo.url, /^\/cms\/uploads\/[0-9a-f]{2}\/[0-9a-f]{64}\.png$/);
      assert.equal(brand.logo.alt, 'H&M');
      assert.ok(brand.logo.width > 0 && brand.logo.height > 0);
      const media = await Media.findById(brand.logo.mediaId).lean();
      assert.equal(media.alt, 'H&M', 'the library file carries the brand name as its alt text');
      assert.equal(media.url, brand.logo.url);
      assert.ok(await exists(join(uploads, media.key)), 'the file is in storage');
      const hero = (await get('/pages/home')).sections[0].props.slides[0].image;
      assert.match(hero.url, /^\/cms\/uploads\//);
      assert.equal(hero.width, 1920);
    });

    test('and the library serves them', async () => {
      const brand = (await get('/collections/brands/h-m')).data;
      const res = await srv.request(brand.logo.url.replace('/cms', ''));
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('content-type'), 'image/png');
    });

    test('a file used in several places is stored once', async () => {
      const refs = new Map();
      const walk = (v) => {
        if (Array.isArray(v)) v.forEach(walk);
        else if (v && typeof v === 'object') {
          if (typeof v.mediaId === 'string') refs.set(v.mediaId, (refs.get(v.mediaId) ?? 0) + 1);
          Object.values(v).forEach(walk);
        }
      };
      walk((await Page.find().lean()).map((p) => p.published));
      walk((await Entry.find().lean()).map((e) => e.published));
      const media = await Media.find().lean();
      assert.equal(new Set(media.map((m) => m.hash)).size, media.length, 'one record per distinct file');
      assert.ok(
        [...refs.values()].some((n) => n > 1),
        'some pictures are used more than once',
      );
      assert.deepEqual(
        [...refs.keys()].filter((id) => !media.some((m) => String(m._id) === id)),
        [],
        'every reference exists',
      );
      const stored = await Page.findOne({ key: 'home' }).lean();
      assert.ok(stored.mediaRefs.length > 5, 'image usage is tracked on the page');
    });
  });

  describe('running it again', () => {
    test('creates nothing new: no duplicate pages, entries, media or versions', async () => {
      await db.clear();
      await seed();
      const counts = async () => ({
        pages: await Page.countDocuments(),
        entries: await Entry.countDocuments(),
        media: await Media.countDocuments(),
        versions: await Version.countDocuments(),
      });
      const before = await counts();
      const second = await seed();
      assert.deepEqual(await counts(), before);
      assert.deepEqual(second.pages.kept, [
        'manufacturing',
        'products',
        ...PRODUCT_PAGE_KEYS,
        'about',
        'sustainability',
        'news',
        'quote',
        'home',
      ]);
      assert.equal(second.entries.created + second.entries.reset, 0);
      assert.equal(second.entries.kept, before.entries);
      assert.equal(second.media.uploaded, 0, 'nothing is uploaded when everything is kept');
    });

    test('keeps what the client has edited', async () => {
      await db.clear();
      await seed();
      const content = createContentService();
      const draft = await content.pages.getDraft('home');
      const sections = structuredClone(draft.sections);
      sections[0].props.slides[0].titleLines = ['Edited by the client'];
      await content.pages.saveDraft('home', { sections, baseRev: draft.rev });
      await content.pages.publish('home');
      await seed();
      assert.equal((await get('/pages/home')).sections[0].props.slides[0].titleLines[0], 'Edited by the client');
    });

    test('--reset writes the seed content over it, and the edit stays in the history', async () => {
      const versionsBefore = await Version.countDocuments({ docType: 'page' });
      const report = await seed({ reset: true });
      assert.deepEqual(report.pages.reset, [
        'manufacturing',
        'products',
        ...PRODUCT_PAGE_KEYS,
        'about',
        'sustainability',
        'news',
        'quote',
        'home',
      ]);
      assert.equal((await get('/pages/home')).sections[0].props.slides[0].titleLines[0], 'Finished garments made');
      assert.equal(await Version.countDocuments({ docType: 'page' }), versionsBefore + 12);
      assert.equal(report.media.uploaded, 0, 'the pictures were already in the library');
      assert.equal(await Entry.countDocuments({ collection: 'brands' }), 20, 'still no duplicates');
    });

    test('fills in only what is missing', async () => {
      const gone = await Entry.findOne({ collection: 'certifications' });
      await Entry.deleteOne({ _id: gone._id });
      await Page.deleteOne({ key: 'products' });
      await Page.deleteOne({ key: 'home' });
      const report = await seed();
      assert.deepEqual(report.pages.created, ['products', 'home']);
      assert.deepEqual(report.pages.kept, ['manufacturing', ...PRODUCT_PAGE_KEYS, 'about', 'sustainability', 'news', 'quote']);
      assert.equal(report.entries.created, 1);
    });
  });

  describe('a file that is missing from frontend/public', () => {
    test('is reported, the field is left empty, and the rest is seeded', async () => {
      await db.clear();
      const missing = 'images/brands/hm.png';
      const read = async (path) => {
        if (path === missing) throw Object.assign(new Error('ENOENT'), { code: 'ENOENT' });
        return publicReader(PUBLIC_DIR)(path);
      };
      const report = await runSeed({ data, storage, read });
      assert.deepEqual(report.media.missing, [{ path: missing, where: 'brands/h-m.logo' }]);
      assert.ok(
        report.failed.some((f) => f.where === 'brands/h-m' && f.errors[0].path === 'logo'),
        'a required logo cannot be empty, so that brand is not published',
      );
      assert.equal((await srv.request('/collections/brands/h-m')).status, 404);
      assert.equal((await get('/collections/brands')).entries.length, 19);
      assert.deepEqual(
        report.pages.created,
        ['manufacturing', 'products', ...PRODUCT_PAGE_KEYS, 'about', 'sustainability', 'news', 'quote', 'home'],
        'the pages are still seeded',
      );
      assert.match(summarize(report), /missing file frontend\/public\/images\/brands\/hm\.png \(used by brands\/h-m\.logo\)/);
    });

    test('an optional picture that is missing just stays empty', async () => {
      await db.clear();
      const missing = 'images/heros/mobile/finished-garments.webp';
      const read = async (path) => {
        if (path === missing) throw Object.assign(new Error('ENOENT'), { code: 'ENOENT' });
        return publicReader(PUBLIC_DIR)(path);
      };
      const report = await runSeed({ data, storage, read });
      assert.deepEqual(report.failed, []);
      assert.equal(report.media.missing.length, 1);
      assert.equal((await get('/pages/home')).sections[0].props.slides[0].mobileImage, null);
    });
  });

  test('every picture the seeded content uses exists in frontend/public', async () => {
    await db.clear();
    const report = await seed();
    assert.deepEqual(report.media.missing, []);
    assert.deepEqual(HOME_DATA_FILES.length > 0, true);
  });
});
