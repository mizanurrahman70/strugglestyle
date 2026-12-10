import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import { createRegistry, defineSection, exampleTabs, f, registry } from '@strugglestyle/sections';
import mongoose from 'mongoose';
import { Entry, Page, Version } from '../src/models/index.js';
import { createContentService } from '#modules/content/content.service.js';
import { getPublishedEntry, getPublishedPage } from '#modules/content/public-content.service.js';
import { startTestDatabase, steppingClock } from './helpers/db.js';

const slide = (title, extra = {}) => ({
  label: 'L',
  titleLines: [title],
  text: '',
  image: { url: '/images/heros/finished-garments.webp', alt: '', ...extra },
});
const hero = (id, title, extra) => ({ id, type: 'hero', v: 1, hidden: false, props: { slides: [slide(title, extra)] } });
const rejects422 = (promise) =>
  assert.rejects(promise, (err) => {
    assert.equal(err.status, 422);
    assert.equal(err.code, 'validation_failed');
    return true;
  });
const errorsOf = async (promise) => {
  try {
    await promise;
  } catch (err) {
    return Object.fromEntries(err.details.errors.map((e) => [e.path, e.message]));
  }
  assert.fail('expected a validation error');
};

describe('content service', () => {
  let db;
  let calls;
  let content;
  before(async () => {
    db = await startTestDatabase();
  });
  after(() => db.stop());
  beforeEach(async () => {
    await db.clear();
    calls = [];
    content = createContentService({ revalidate: async (tags) => (calls.push(tags), true), now: steppingClock() });
  });

  describe('draft save', () => {
    test('a page that was never touched is created empty on first use', async () => {
      const draft = await content.pages.getDraft('home');
      assert.deepEqual([draft.key, draft.sections, draft.rev, draft.published, draft.hasUnpublishedChanges], ['home', [], 1, null, true]);
      assert.equal(await Page.countDocuments({ key: 'home' }), 1);
      await content.pages.getDraft('home');
      assert.equal(await Page.countDocuments({ key: 'home' }), 1, 'a second read does not create another');
    });

    test('saving changes only the draft and bumps the rev', async () => {
      const saved = await content.pages.saveDraft(
        'home',
        { sections: [hero('a', 'One')], baseRev: 1 },
        { userId: new mongoose.Types.ObjectId() },
      );
      assert.equal(saved.rev, 2);
      assert.equal(saved.published, null);
      const draft = await content.pages.getDraft('home');
      assert.equal(draft.sections[0].props.slides[0].titleLines[0], 'One');
      await assert.rejects(getPublishedPage('home'), { status: 404 }, 'visitors still see nothing');
    });

    test('a stale rev is a conflict, and nothing is overwritten', async () => {
      await content.pages.saveDraft('home', { sections: [hero('a', 'Tab A')], baseRev: 1 });
      await assert.rejects(content.pages.saveDraft('home', { sections: [hero('a', 'Tab B')], baseRev: 1 }), (err) => {
        assert.equal(err.status, 409);
        assert.equal(err.code, 'conflict');
        assert.deepEqual(err.details, { currentRev: 2, baseRev: 1 });
        return true;
      });
      const draft = await content.pages.getDraft('home');
      assert.equal(draft.sections[0].props.slides[0].titleLines[0], 'Tab A');
      assert.equal(draft.rev, 2);
    });

    test('two saves with the same rev at once: exactly one wins', async () => {
      await content.pages.getDraft('home');
      const results = await Promise.allSettled(
        [1, 2, 3, 4].map((n) => content.pages.saveDraft('home', { sections: [hero('a', `T${n}`)], baseRev: 1 })),
      );
      assert.equal(results.filter((r) => r.status === 'fulfilled').length, 1);
      assert.deepEqual(
        results.filter((r) => r.status === 'rejected').map((r) => r.reason.status),
        [409, 409, 409],
      );
      assert.equal((await content.pages.getDraft('home')).rev, 2);
    });

    test('baseRev is required', async () => {
      for (const baseRev of [undefined, 0, -1, 1.5, '1']) {
        await assert.rejects(content.pages.saveDraft('home', { sections: [], baseRev }), { status: 400 }, String(baseRev));
      }
    });

    test('an unknown section type is rejected with a message naming the section', async () => {
      const bad = { id: 'x1', type: 'notARealSection', v: 1, props: {} };
      const errors = await errorsOf(content.pages.saveDraft('home', { sections: [hero('a', 'ok'), bad], baseRev: 1 }));
      assert.deepEqual(errors, { 'sections[1].type': 'Section "x1" has an unknown type "notARealSection"' });
      assert.equal((await content.pages.getDraft('home')).rev, 1, 'the failed save changed nothing');
    });

    test('invalid fields come back as paths into the section', async () => {
      const section = hero('a', 'x');
      section.props.slides[0].titleLines = [''];
      section.props.slides.push({ ...slide('y'), extra: 1 });
      const errors = await errorsOf(content.pages.saveDraft('home', { sections: [section], baseRev: 1 }));
      assert.deepEqual(errors, {
        'sections[0].props.slides[0].titleLines[0]': 'Required',
        'sections[0].props.slides[1].extra': 'Unknown field',
      });
    });

    test('a section must be allowed on the page, current, uniquely identified, and in the envelope shape', async () => {
      const wrongPage = await errorsOf(content.pages.saveDraft('about', { sections: [hero('a', 'x')], baseRev: 1 }));
      assert.deepEqual(wrongPage, { 'sections[0].type': 'Hero cannot be used on the about page' });
      const dup = await errorsOf(content.pages.saveDraft('home', { sections: [hero('a', 'x'), hero('a', 'y')], baseRev: 1 }));
      assert.deepEqual(dup, { 'sections[1].id': 'Duplicate section id "a"' });
      const old = { ...hero('a', 'x'), v: 99 }; // saved by newer code: cannot be upgraded, so it is refused
      assert.match((await errorsOf(content.pages.saveDraft('home', { sections: [old], baseRev: 1 })))['sections[0].v'], /Out of date/);
      const odd = { ...hero('a', 'x'), colour: 'red', id: 'bad id!' };
      assert.deepEqual(await errorsOf(content.pages.saveDraft('home', { sections: [odd], baseRev: 1 })), {
        'sections[0].colour': 'Unknown field',
        'sections[0].id': 'Must be an id of letters, digits, - and _',
      });
      assert.deepEqual(await errorsOf(content.pages.saveDraft('home', { sections: 'nope', baseRev: 1 })), {
        sections: 'Must be a list of sections',
      });
    });

    test('a page key that does not exist is 404', async () => {
      await assert.rejects(content.pages.getDraft('nope'), { status: 404 });
      await assert.rejects(content.pages.saveDraft('__proto__', { sections: [], baseRev: 1 }), { status: 404 });
    });

    test('text that looks like a Mongo field path or operator is stored as text', async () => {
      const section = hero('a', '$title');
      section.props.slides[0].text = '$$ROOT costs $100 and {"$set":1}';
      await content.pages.saveDraft('home', { sections: [section], baseRev: 1 });
      const stored = await Page.findOne({ key: 'home' }).lean();
      assert.equal(stored.draft.sections[0].props.slides[0].titleLines[0], '$title');
      assert.equal(stored.draft.sections[0].props.slides[0].text, '$$ROOT costs $100 and {"$set":1}');
    });
  });

  describe('publish', () => {
    test('publishing makes the public copy equal the draft', async () => {
      const sections = [hero('a', 'Live title'), hero('b', 'Second')];
      await content.pages.saveDraft('home', { sections, baseRev: 1 });
      const userId = new mongoose.Types.ObjectId();
      const result = await content.pages.publish('home', { userId });
      assert.equal(result.revalidated, true);
      assert.equal(result.publishedBy, String(userId));

      const live = await getPublishedPage('home');
      assert.deepEqual(live.sections, sections);
      assert.deepEqual(live.publishedAt, result.publishedAt);
      const draft = await content.pages.getDraft('home');
      assert.equal(draft.hasUnpublishedChanges, false);
      assert.equal(draft.published.publishedBy, String(userId));
    });

    test('editing after publishing leaves the live page unchanged until the next publish', async () => {
      await content.pages.saveDraft('home', { sections: [hero('a', 'v1')], baseRev: 1 });
      await content.pages.publish('home');
      await content.pages.saveDraft('home', { sections: [hero('a', 'v2')], baseRev: 2 });
      assert.equal((await getPublishedPage('home')).sections[0].props.slides[0].titleLines[0], 'v1');
      assert.equal((await content.pages.getDraft('home')).hasUnpublishedChanges, true);
      await content.pages.publish('home');
      assert.equal((await getPublishedPage('home')).sections[0].props.slides[0].titleLines[0], 'v2');
    });

    test('an invalid draft is refused and nothing changes', async () => {
      await content.pages.saveDraft('home', { sections: [hero('a', 'Good')], baseRev: 1 });
      await content.pages.publish('home');
      // A draft that no longer passes (for example after a registry change) is put straight into the database.
      const broken = hero('a', 'Broken');
      broken.props.slides[0].label = '';
      await Page.collection.updateOne({ key: 'home' }, { $set: { 'draft.sections': [broken] } });

      const errors = await errorsOf(content.pages.publish('home'));
      assert.deepEqual(errors, { 'sections[0].props.slides[0].label': 'Required' });
      assert.equal((await getPublishedPage('home')).sections[0].props.slides[0].titleLines[0], 'Good');
      assert.equal(await Version.countDocuments(), 1, 'no version was recorded for the refused publish');
      assert.equal(calls.length, 1, 'the website was not told');
    });

    test('a page that has no draft content yet publishes as an empty page', async () => {
      await content.pages.getDraft('about');
      await content.pages.publish('about');
      assert.deepEqual((await getPublishedPage('about')).sections, []);
    });

    test('the website is told which pages to refresh', async () => {
      await content.pages.saveDraft('home', { sections: [hero('a', 'x')], baseRev: 1 });
      await content.pages.publish('home');
      await content.pages.getDraft('settings');
      await content.pages.publish('settings');
      assert.deepEqual(calls, [['page:home'], ['page:settings']]);
    });

    test('a failed refresh does not undo the publish, and is reported', async () => {
      const failing = createContentService({ revalidate: async () => false, now: steppingClock() });
      await failing.pages.saveDraft('home', { sections: [hero('a', 'Still live')], baseRev: 1 });
      const result = await failing.pages.publish('home');
      assert.equal(result.revalidated, false);
      assert.equal((await getPublishedPage('home')).sections[0].props.slides[0].titleLines[0], 'Still live');
    });
  });

  describe('version history', () => {
    const publishN = async (n) => {
      for (let i = 1; i <= n; i += 1) {
        const rev = (await content.pages.getDraft('home')).rev;
        await content.pages.saveDraft('home', { sections: [hero('a', `Title ${i}`)], baseRev: rev });
        await content.pages.publish('home');
      }
    };

    test('history is capped at 20, keeping the newest', async () => {
      await publishN(23);
      const versions = await content.pages.versions('home');
      assert.equal(versions.length, 20);
      assert.equal(await Version.countDocuments(), 20, 'older versions are deleted, not just hidden');
      const kept = await Version.find({}).sort({ publishedAt: -1 }).lean();
      assert.equal(kept[0].snapshot.sections[0].props.slides[0].titleLines[0], 'Title 23');
      assert.equal(kept[19].snapshot.sections[0].props.slides[0].titleLines[0], 'Title 4');
      assert.deepEqual(Object.keys(versions[0]).sort(), ['id', 'publishedAt', 'publishedBy']);
    });

    test('each document has its own history', async () => {
      await publishN(2);
      await content.pages.getDraft('about');
      await content.pages.publish('about');
      assert.equal((await content.pages.versions('home')).length, 2);
      assert.equal((await content.pages.versions('about')).length, 1);
    });

    test('restoring a version puts it in the draft; the site changes only when it is published', async () => {
      await publishN(3);
      const [, , oldest] = await content.pages.versions('home');
      const restored = await content.pages.restore('home', oldest.id);
      assert.equal(restored.hasUnpublishedChanges, true);
      assert.equal((await content.pages.getDraft('home')).sections[0].props.slides[0].titleLines[0], 'Title 1');
      assert.equal((await getPublishedPage('home')).sections[0].props.slides[0].titleLines[0], 'Title 3');
      await content.pages.publish('home');
      assert.equal((await getPublishedPage('home')).sections[0].props.slides[0].titleLines[0], 'Title 1');
    });

    test("restoring a version that is not this page's, or not a version at all, is 404", async () => {
      await publishN(1);
      await content.pages.getDraft('about');
      await content.pages.publish('about');
      const [other] = await content.pages.versions('about');
      await assert.rejects(content.pages.restore('home', other.id), { status: 404 });
      await assert.rejects(content.pages.restore('home', 'not-an-id'), { status: 404 });
      await assert.rejects(content.pages.restore('home', String(new mongoose.Types.ObjectId())), { status: 404 });
    });

    test('discard resets the draft to the published copy, and needs one', async () => {
      await content.pages.saveDraft('home', { sections: [hero('a', 'Live')], baseRev: 1 });
      await assert.rejects(content.pages.discard('home'), { status: 409, code: 'no_published_copy' });
      await content.pages.publish('home');
      await content.pages.saveDraft('home', { sections: [hero('a', 'Unpublished edit')], baseRev: 2 });
      const discarded = await content.pages.discard('home');
      assert.equal(discarded.hasUnpublishedChanges, false);
      assert.equal(discarded.rev, 4, 'discard counts as a change, so another open editor gets a conflict');
      assert.equal((await content.pages.getDraft('home')).sections[0].props.slides[0].titleLines[0], 'Live');
    });
  });

  describe('schema versions', () => {
    test('stored sections are upgraded when read, and a save must use the current version', async () => {
      const v2 = defineSection({
        type: 'note',
        label: 'Note',
        version: 2,
        pages: ['home'],
        fields: { body: f.text({ required: true }) },
        migrations: { 2: ({ text }) => ({ body: text }) },
      });
      const svc = createContentService({ registry: createRegistry([v2]), now: steppingClock() });
      await svc.pages.getDraft('home');
      await Page.collection.updateOne(
        { key: 'home' },
        { $set: { 'draft.sections': [{ id: 'n', type: 'note', v: 1, props: { text: 'Hello' } }] } },
      );
      const draft = await svc.pages.getDraft('home');
      assert.deepEqual(draft.sections[0], { id: 'n', type: 'note', v: 2, props: { body: 'Hello' } });
      await svc.pages.saveDraft('home', { sections: draft.sections, baseRev: 1 });
      await svc.pages.publish('home');
      assert.equal((await Page.findOne({ key: 'home' }).lean()).published.sections[0].v, 2);
    });
  });

  describe('image usage', () => {
    const withImage = (mediaId) => hero('a', 'x', { mediaId });

    test('mediaRefs holds the images of both the draft and the published copy', async () => {
      await content.pages.saveDraft('home', { sections: [withImage('m1')], baseRev: 1 });
      await content.pages.publish('home');
      await content.pages.saveDraft('home', { sections: [withImage('m2')], baseRev: 2 });
      const page = await Page.findOne({ key: 'home' }).lean();
      assert.deepEqual([...page.draftRefs], ['m2']);
      assert.deepEqual([...page.publishedRefs], ['m1']);
      assert.deepEqual([...page.mediaRefs].sort(), ['m1', 'm2']);
      await content.pages.publish('home');
      assert.deepEqual([...(await Page.findOne({ key: 'home' }).lean()).mediaRefs], ['m2']);
      assert.equal(await Version.countDocuments({ mediaRefs: 'm1' }), 1, 'the older version still points at m1');
    });

    test('discard and restore keep the lists right', async () => {
      await content.pages.saveDraft('home', { sections: [withImage('m1')], baseRev: 1 });
      await content.pages.publish('home');
      await content.pages.saveDraft('home', { sections: [withImage('m2')], baseRev: 2 });
      await content.pages.discard('home');
      const page = await Page.findOne({ key: 'home' }).lean();
      assert.deepEqual([[...page.draftRefs], [...page.mediaRefs]], [['m1'], ['m1']]);
    });
  });

  describe('collection entries', () => {
    const cert = (name) => ({
      name,
      shortName: 'S',
      logo: { url: '/images/certs/bsci.webp', alt: '' },
      issuer: 'I',
      category: 'C',
      validUntil: 'V',
      renewing: false,
      colorMain: '#112233',
      colorAccent: '#445566',
    });

    test('create, edit, publish and read an entry through the public API', async () => {
      const created = await content.entries.create('certifications', { slug: 'bsci', data: cert('BSCI') });
      assert.deepEqual([created.slug, created.order, created.rev, created.published], ['bsci', 1, 1, null]);
      await assert.rejects(getPublishedEntry('certifications', 'bsci'), { status: 404 });

      await content.entries.saveDraft('certifications', 'bsci', { data: cert('BSCI v2'), baseRev: 1 });
      await content.entries.publish('certifications', 'bsci');
      assert.equal((await getPublishedEntry('certifications', 'bsci')).data.name, 'BSCI v2');
      assert.deepEqual(calls, [['collection:certifications', 'entry:certifications:bsci']]);
    });

    test('a slug already used in the collection is refused, naming the slug', async () => {
      await content.entries.create('certifications', { slug: 'bsci', data: cert('A') });
      await assert.rejects(content.entries.create('certifications', { slug: 'bsci', data: cert('B') }), (err) => {
        assert.equal(err.status, 409);
        assert.equal(err.code, 'slug_taken');
        assert.match(err.message, /"bsci"/);
        return true;
      });
      await content.entries.create('certifications', { slug: 'other', data: cert('C') });
      await assert.rejects(content.entries.saveDraft('certifications', 'other', { data: cert('C'), baseRev: 1, newSlug: 'bsci' }), {
        status: 409,
        code: 'slug_taken',
      });
      assert.equal(await Entry.countDocuments({ collection: 'certifications' }), 2);
    });

    test('entries are validated like sections, and new ones get the next order', async () => {
      const errors = await errorsOf(content.entries.create('certifications', { slug: 'x', data: { ...cert('X'), colorMain: 'red' } }));
      assert.deepEqual(errors, { colorMain: 'Use a colour like #1E8C45' });
      await content.entries.create('certifications', { slug: 'a', data: cert('A') });
      assert.equal((await content.entries.create('certifications', { slug: 'b', data: cert('B') })).order, 2);
      await rejects422(content.entries.create('certifications', { slug: 'Bad Slug', data: cert('C') }));
    });

    test('an entry can be renamed when its collection allows it, with a conflict check on rev', async () => {
      await content.entries.create('brands', { slug: 'old-name', data: { name: 'Old', logo: { url: '/a.png', alt: '' }, market: 'eu' } });
      await content.entries.saveDraft('brands', 'old-name', {
        data: { name: 'New', logo: { url: '/a.png', alt: '' }, market: 'eu' },
        baseRev: 1,
        newSlug: 'new-name',
      });
      await assert.rejects(content.entries.getDraft('brands', 'old-name'), { status: 404 });
      assert.equal((await content.entries.getDraft('brands', 'new-name')).rev, 2);
    });

    test('a locked slug cannot be changed and fixed collections cannot be added to or removed from', async () => {
      const category = { name: 'Denim', summary: 'S', image: { url: '/a.jpg', alt: '' } };
      await Entry.create({ collection: 'categories', slug: 'denim', order: 1, draft: { data: category } });
      await assert.rejects(content.entries.saveDraft('categories', 'denim', { data: category, baseRev: 1, newSlug: 'jeans' }), (err) => {
        assert.equal(err.status, 422);
        assert.deepEqual(err.details.errors, [{ path: 'slug', message: 'The slug cannot be changed' }]);
        return true;
      });
      assert.equal(
        (await content.entries.saveDraft('categories', 'denim', { data: { ...category, name: 'Denim 2' }, baseRev: 1 })).rev,
        2,
        'editing other fields is fine',
      );
      await assert.rejects(content.entries.create('markets', { slug: 'new', data: {} }), { status: 405 });
      await assert.rejects(content.entries.delete('markets', 'eu'), { status: 405 });
      await assert.rejects(content.entries.create('nope', { slug: 'a', data: {} }), { status: 404 });
    });

    test('a save from an editor opened before a section type was upgraded is migrated, not refused', async () => {
      const page = await content.pages.getDraft('products');
      const { ring: _r, panel: _p, ...v1 } = registry.get('lookbook').defaults();
      const stale = [{ id: 'lookbook', type: 'lookbook', v: 1, hidden: false, props: v1 }];
      const saved = await content.pages.saveDraft('products', { sections: stale, baseRev: page.rev });
      const after = await content.pages.getDraft('products');
      assert.equal(after.sections.find((s) => s.type === 'lookbook').v, 2);
      assert.ok(saved.rev > page.rev);
    });

    test('a draft stored under an older section version can be published, and is published upgraded', async () => {
      const { ring: _r, panel: _p, ...v1 } = registry.get('lookbook').defaults();
      await Page.collection.insertOne({
        key: 'products',
        draft: {
          sections: [{ id: 'lookbook', type: 'lookbook', v: 1, hidden: false, props: v1 }],
          rev: 1,
          updatedAt: new Date(),
          updatedBy: null,
        },
        published: null,
        draftRefs: [],
        publishedRefs: [],
        mediaRefs: [],
      });
      await content.pages.publish('products');
      const live = await getPublishedPage('products');
      assert.equal(live.sections[0].v, 2);
      assert.ok(live.sections[0].props.ring && live.sections[0].props.panel);
    });

    test('adding a product category creates its product page with the example builder; removing it removes the page', async () => {
      await assert.rejects(content.pages.getDraft('product-swimwear'), { status: 404 }, 'no category, no page');
      const card = (name) => ({ name, summary: 'S', image: { url: '/a.jpg', alt: '' }, clip: null });
      await content.entries.create('categories', { data: card('Denim') });
      await content.entries.create('categories', { data: card('Swimwear') }); // the slug comes from the name
      const page = await content.pages.getDraft('product-swimwear');
      assert.deepEqual(
        page.sections.map((s) => s.type),
        ['productBuilder', 'relatedLooks'],
      );
      assert.equal(page.sections[0].props.product, 'swimwear');
      assert.deepEqual(page.sections[0].props.collections, exampleTabs(), 'the example (Denim) collections');
      await content.pages.publish('product-swimwear');
      calls.length = 0;
      await content.entries.delete('categories', 'swimwear');
      assert.equal(await Page.countDocuments({ key: 'product-swimwear' }), 0);
      assert.ok(calls[0].includes('page:product-swimwear'), 'the page is refreshed away');
      await assert.rejects(getPublishedPage('product-swimwear'), { status: 404 });
      await assert.rejects(content.entries.delete('categories', 'denim'), { status: 409 }, 'the last category stays');
      assert.equal(await Page.countDocuments({ key: 'productDenim' }), 1, 'the first products keep their page keys');
    });

    test('deleting an entry removes its history and refreshes the site when it was live', async () => {
      await content.entries.create('certifications', { slug: 'gone', data: cert('Gone') });
      await content.entries.publish('certifications', 'gone');
      calls.length = 0;
      assert.deepEqual(await content.entries.delete('certifications', 'gone'), { deleted: true, revalidated: true });
      assert.deepEqual(calls, [['collection:certifications', 'entry:certifications:gone']]);
      assert.equal(await Entry.countDocuments(), 0);
      assert.equal(await Version.countDocuments(), 0);
      await assert.rejects(getPublishedEntry('certifications', 'gone'), { status: 404 });
    });

    test('the manage-items list shows drafts, titles and what is unpublished', async () => {
      await content.entries.create('certifications', { slug: 'a', data: cert('Alpha') });
      await content.entries.create('certifications', { slug: 'b', data: cert('Beta') });
      await content.entries.publish('certifications', 'b');
      const list = await content.entries.list('certifications');
      assert.deepEqual(
        list.map((e) => [e.slug, e.title, e.published !== null, e.hasUnpublishedChanges]),
        [
          ['a', 'Alpha', false, true],
          ['b', 'Beta', true, false],
        ],
      );
    });
  });
});
