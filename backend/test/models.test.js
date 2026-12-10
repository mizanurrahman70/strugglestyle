import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import mongoose from 'mongoose';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { connectDatabase, disconnectDatabase } from '#database/connect.js';
import { Entry, Media, Page, Version } from '../src/models/index.js';

const indexesOf = async (name) =>
  (await mongoose.connection.collection(name).indexes()).map((i) => ({
    name: i.name,
    key: i.key,
    unique: !!i.unique,
    partial: i.partialFilterExpression,
  }));
const find = (indexes, name) => indexes.find((i) => i.name === name);

describe('models and indexes (in-memory replica set)', () => {
  let repl;
  before(async () => {
    repl = await MongoMemoryReplSet.create({ replSet: { count: 1 } });
    await connectDatabase(repl.getUri());
  });
  after(async () => {
    await disconnectDatabase();
    await repl.stop();
  });

  test('startup creates every collection with its indexes', async () => {
    const pages = await indexesOf('pages');
    assert.equal(find(pages, 'key_1').unique, true);
    assert.deepEqual(find(pages, 'mediaRefs_1').key, { mediaRefs: 1 });
    assert.deepEqual(find(pages, 'draft.sections.link.page_1').key, { 'draft.sections.link.page': 1 });
    assert.deepEqual(find(pages, 'published.sections.link.page_1').key, { 'published.sections.link.page': 1 });

    const entries = await indexesOf('entries');
    assert.equal(find(entries, 'collection_1_slug_1').unique, true);
    assert.deepEqual(find(entries, 'collection_1_order_1').key, { collection: 1, order: 1 });
    assert.deepEqual(find(entries, 'mediaRefs_1').key, { mediaRefs: 1 });

    const versions = await indexesOf('versions');
    assert.deepEqual(find(versions, 'docType_1_docId_1_publishedAt_-1').key, { docType: 1, docId: 1, publishedAt: -1 });
    assert.deepEqual(find(versions, 'mediaRefs_1').key, { mediaRefs: 1 });

    const media = await indexesOf('media');
    assert.equal(find(media, 'key_1').unique, true);
    assert.equal(find(media, 'hash_1').unique, true);
    assert.ok(find(media, 'hash_1').partial, 'hash is unique only when present');
  });

  test('a page key is unique and limited to the known pages', async () => {
    const draft = { sections: [{ id: 'a', type: 'hero', props: {} }] };
    await Page.create({ key: 'home', draft });
    await assert.rejects(Page.create({ key: 'home', draft }), (e) => e.code === 11000);
    await assert.rejects(Page.create({ key: 'secret', draft }), /Unknown page key/);
    await Page.create({ key: 'product-swimwear', draft }); // a product page, one per product category
    const home = await Page.findOne({ key: 'home' }).lean();
    assert.equal(home.draft.rev, 1);
    assert.equal(home.published, null);
    assert.deepEqual(home.draft.sections[0].props, {}, 'empty objects are kept, not dropped');
  });

  test('an entry slug is unique within its collection only', async () => {
    const make = (collection, slug) => Entry.create({ collection, slug, draft: { data: { title: 'x' } } });
    await make('news', 'first');
    await make('certifications', 'first');
    await assert.rejects(make('news', 'first'), (e) => e.code === 11000);
    await assert.rejects(make('news', 'Bad Slug'), /Path `slug`/);
    await assert.rejects(make('bad collection', 'ok'), /Path `collection`/);
  });

  test('an entry document can be read, changed and saved although its field is named collection', async () => {
    const entry = await Entry.create({ collection: 'markets', slug: 'japan', draft: { data: { name: 'Japan' } } });
    assert.equal(entry.collection, 'markets');
    entry.draft.rev += 1;
    entry.markModified('draft.data');
    await entry.save();
    const again = await Entry.findOne({ collection: 'markets', slug: 'japan' });
    assert.equal(again.draft.rev, 2);
    await again.deleteOne();
    assert.equal(await Entry.countDocuments({ collection: 'markets' }), 0);
  });

  test('media: key is unique, and a hash is unique only when present', async () => {
    const file = (key, extra = {}) => Media.create({ key, url: `/cms/uploads/${key}`, mime: 'image/webp', size: 10, ...extra });
    await file('a.webp', { hash: 'h1' });
    await assert.rejects(file('a.webp'), (e) => e.code === 11000);
    await assert.rejects(file('b.webp', { hash: 'h1' }), (e) => e.code === 11000);
    await file('c.webp');
    await file('d.webp');
    assert.equal(await Media.countDocuments(), 3);
  });

  test('mediaRefs finds the pages, entries and versions that use an image', async () => {
    const id = new mongoose.Types.ObjectId();
    await Page.create({ key: 'about', draft: { sections: [] }, mediaRefs: ['m1'] });
    await Entry.create({ collection: 'brands', slug: 'acme', draft: { data: {} }, mediaRefs: ['m1', 'm2'] });
    await Version.create({ docType: 'page', docId: id, snapshot: { sections: [] }, mediaRefs: ['m2'] });
    assert.equal(await Page.countDocuments({ mediaRefs: 'm1' }), 1);
    assert.equal(await Entry.countDocuments({ mediaRefs: 'm1' }), 1);
    assert.equal(await Version.countDocuments({ mediaRefs: 'm1' }), 0);
    assert.equal(await Version.countDocuments({ mediaRefs: 'm2' }), 1);
    const plan = await Page.find({ mediaRefs: 'm1' }).explain('queryPlanner');
    assert.match(JSON.stringify(plan.queryPlanner.winningPlan), /IXSCAN/);
  });

  test('versions only accept page or entry documents', async () => {
    await assert.rejects(
      Version.create({ docType: 'media', docId: new mongoose.Types.ObjectId(), snapshot: {} }),
      /not a valid enum value/,
    );
  });
});
