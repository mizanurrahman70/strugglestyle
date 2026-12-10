// The content the site has today must satisfy the collection schemas, and the collection rules must hold.
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { collections, entryChangeErrors, isValidSlug, validateProps } from '@strugglestyle/sections';
import mongoose from 'mongoose';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { connectDatabase, disconnectDatabase } from '../src/db/connect.js';
import { Entry } from '../src/models/index.js';
import { blocksToHtml } from '../scripts/seed/lib/html.js';
import { loadData } from '../scripts/seed/lib/load-data.js';
import { COLLECTION_DATA_FILES, collectionEntries } from '../scripts/seed/mappers/collections.js';

let data;
let entries;
before(async () => {
  data = await loadData(COLLECTION_DATA_FILES);
  entries = collectionEntries(data);
});

describe('collection content from frontend/data', () => {
  test('there are entries for every registered collection, and nothing else', () => {
    assert.deepEqual(Object.keys(entries).sort(), collections.keys().sort());
  });

  test('every entry passes its collection schema and has a valid, unique slug', () => {
    for (const def of collections.all()) {
      const slugs = new Set();
      for (const entry of entries[def.name]) {
        const result = validateProps(def, entry.data);
        assert.equal(result.success, true, `${def.name}/${entry.slug}: ${JSON.stringify(result.errors)}`);
        assert.ok(isValidSlug(entry.slug), `${def.name}: slug "${entry.slug}"`);
        assert.equal(slugs.has(entry.slug), false, `${def.name}: duplicate slug ${entry.slug}`);
        slugs.add(entry.slug);
      }
    }
  });

  test('counts and sample values match the data files', () => {
    assert.equal(entries.news.length, data.news.stories.length);
    assert.equal(entries.categories.length, data.categories.categories.length);
    assert.equal(entries.certifications.length, data.certifications.certifications.length);
    assert.equal(entries.brands.length, 20);
    assert.equal(entries.markets.length, data.brands.markets.length - 1, '"all" is not an entry');
    assert.equal(entries.fabrics.length, data.swatches.swatches.length);
    assert.equal(entries.processSteps.length, 8);
    assert.deepEqual(
      entries.processSteps.map((s) => s.order),
      [1, 2, 3, 4, 5, 6, 7, 8],
    );
    assert.equal(entries.certifications[0].slug, 'leed-gold');
    assert.equal(entries.certifications[0].data.colorMain, '#8A6A1F');
    assert.equal(entries.brands.find((b) => b.data.name === 'U.S. Polo Assn.').slug, 'u-s-polo-assn');
    assert.equal(entries.brands.find((b) => b.data.name === 'Gémo').slug, 'gemo');
    assert.equal(entries.fabrics[0].slug, 'ss-d01');
    assert.deepEqual(entries.fabrics[0].data.colours[0], { name: 'Indigo', colour: '#2C3E63', backing: '' });
    assert.equal(entries.categories[0].slug, 'lingerie');
    assert.equal(
      entries.markets.some((m) => m.slug === 'all'),
      false,
    );
  });

  test('step 8 keeps Home and Manufacturing pictures apart', () => {
    const step8 = entries.processSteps[7].data;
    assert.equal(step8.image.url, '/images/heros/shipping1.jpg');
    assert.equal(step8.manufacturingImage.url, '/images/heros/shipping.png');
    assert.equal('manufacturingImage' in entries.processSteps[0].data, false);
  });

  test('the fixed collections cannot be added to or removed from, and the editable ones can', () => {
    const markets = collections.get('markets');
    assert.deepEqual([markets.canCreate, markets.canDelete, markets.slug.locked], [false, false, true]);
    // Categories can be added (each brings its product page) and removed, down to one; their slug is their page address.
    const categories = collections.get('categories');
    assert.deepEqual([categories.canCreate, categories.canDelete, categories.slug.locked, categories.min], [true, true, true, 1]);
    const steps = collections.get('processSteps');
    assert.deepEqual([steps.canCreate, steps.canDelete, steps.slug.locked, steps.min], [true, true, true, 4]);
    for (const name of ['news', 'certifications', 'brands', 'fabrics']) {
      const def = collections.get(name);
      assert.deepEqual([def.canCreate, def.canDelete, def.slug.locked], [true, true, false], name);
    }
  });

  test('news is ordered by date, newest first, and news dates are real dates', () => {
    assert.deepEqual(collections.get('news').sort, { by: 'date', dir: 'desc' });
    for (const { data: d } of entries.news) assert.ok(!Number.isNaN(Date.parse(d.date)), d.date);
  });
});

describe('locked category slug', () => {
  const categories = collections.get('categories');

  test('changing the slug of an existing category is refused', () => {
    assert.deepEqual(entryChangeErrors(categories, { slug: 'denim' }, { slug: 'jeans' }), [
      { path: 'slug', message: 'The slug cannot be changed' },
    ]);
  });

  test('keeping the slug is fine, and other collections may rename theirs', () => {
    assert.deepEqual(entryChangeErrors(categories, { slug: 'denim' }, { slug: 'denim' }), []);
    assert.deepEqual(entryChangeErrors(collections.get('news'), { slug: 'a' }, { slug: 'b' }), []);
  });
});

describe('unique slug (in-memory replica set)', () => {
  let repl;
  before(async () => {
    repl = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    await connectDatabase(repl.getUri());
  });
  after(async () => {
    await disconnectDatabase();
    await repl.stop();
  });

  test('seeded slugs are stored once, and a second entry with the same slug is rejected', async () => {
    const [first] = entries.news;
    const make = (slug, collection = 'news') => Entry.create({ collection, slug, draft: { data: first.data } });
    await make(first.slug);
    await assert.rejects(make(first.slug), (e) => e.code === 11000);
    await make(first.slug, 'categories'); // the same slug in another collection is a different entry
    assert.equal(await Entry.countDocuments({ slug: first.slug }), 2);
    await mongoose.connection.collection('entries').deleteMany({});
  });
});

describe('blocksToHtml', () => {
  test('headings, paragraphs and bold text, with HTML escaped', () => {
    const html = blocksToHtml([
      { type: 'heading', level: 2, children: [{ text: 'A & B' }] },
      { type: 'paragraph', children: [{ text: 'Use ' }, { text: '<b>', bold: true }, { text: ' "now"' }] },
    ]);
    assert.equal(html, '<h2>A &amp; B</h2>\n<p>Use <strong>&lt;b&gt;</strong> &quot;now&quot;</p>');
  });

  test('anything it does not know throws instead of being dropped', () => {
    assert.throws(() => blocksToHtml([{ type: 'list', children: [] }]), /Unsupported block: list/);
    assert.throws(
      () => blocksToHtml([{ type: 'paragraph', children: [{ text: 'x', italic: true }] }]),
      /Unsupported text formatting: italic/,
    );
    assert.throws(() => blocksToHtml([{ type: 'heading', level: 1, children: [] }]), /Unsupported block: heading level 1/);
  });
});
