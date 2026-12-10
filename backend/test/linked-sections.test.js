// Linked sections (design D13): Home shows the process flow that belongs to the Manufacturing page.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import { createRegistry, defaultProps, defineSection, f, registry } from '@strugglestyle/sections';
import { Page } from '../src/models/index.js';
import { createContentService } from '#modules/content/content.service.js';
import { getPublishedPage } from '#modules/content/public-content.service.js';
import { startTestDatabase, steppingClock } from './helpers/db.js';

const own = (id, title, type = 'processFlow') => {
  const props = defaultProps(registry.get(type));
  if (type === 'processFlow') props.intro = { ...props.intro, title };
  return { id, type, v: 1, hidden: false, props };
};
const link = (id, page, sectionId, extra = {}) => ({ id, type: 'processFlow', hidden: false, link: { page, sectionId }, ...extra });
const errorsOf = async (promise) => {
  try {
    await promise;
  } catch (err) {
    return Object.fromEntries(err.details.errors.map((e) => [e.path, e.message]));
  }
  assert.fail('expected a validation error');
};
const titleOf = (section) => section.props.intro.title;

describe('linked sections', () => {
  let db;
  let calls;
  let content;
  let save;
  before(async () => {
    db = await startTestDatabase();
  });
  after(() => db.stop());
  beforeEach(async () => {
    await db.clear();
    calls = [];
    content = createContentService({ revalidate: async (tags) => (calls.push(tags), true), now: steppingClock() });
    // Saves a page's sections with whatever rev it has now.
    save = async (key, sections) => content.pages.saveDraft(key, { sections, baseRev: (await content.pages.getDraft(key)).rev });
  });

  /** Manufacturing owns the process; Home links to it. Both drafts saved, neither published. */
  const setup = async ({ homeSections } = {}) => {
    await save('manufacturing', [own('m-proc', 'Process (draft)')]);
    await save('home', homeSections ?? [link('h-proc', 'manufacturing', 'm-proc')]);
  };
  const publishAll = async () => {
    await content.pages.publish('manufacturing');
    await content.pages.publish('home');
    calls.length = 0;
  };

  describe('saving a link', () => {
    test('a link to a section that exists on another page is accepted and stored without content', async () => {
      await setup();
      const stored = await Page.findOne({ key: 'home' }).lean();
      assert.deepEqual(stored.draft.sections[0], link('h-proc', 'manufacturing', 'm-proc'));
    });

    test('a link needs its source to exist, and says which page was searched', async () => {
      await content.pages.getDraft('manufacturing');
      assert.deepEqual(await errorsOf(save('home', [link('h', 'manufacturing', 'm-proc')])), {
        'sections[0].link': 'Section "m-proc" was not found on the Manufacturing page',
      });
    });

    test('a page cannot link to itself, or to a page that does not exist', async () => {
      assert.deepEqual(await errorsOf(save('home', [link('h', 'home', 'x')])), {
        'sections[0].link.page': 'A page cannot link to its own sections',
      });
      assert.deepEqual(await errorsOf(save('home', [link('h', 'nowhere', 'x')])), { 'sections[0].link.page': 'Must be a page' });
      assert.deepEqual(await errorsOf(save('home', [link('h', '__proto__', 'x')])), { 'sections[0].link.page': 'Must be a page' });
    });

    test('a malformed link is refused', async () => {
      const bad = (l) => errorsOf(save('home', [{ id: 'h', type: 'processFlow', link: l }]));
      assert.deepEqual(await bad('manufacturing'), { 'sections[0].link': 'Must say which page and section to show' });
      assert.deepEqual(await bad({ page: 'manufacturing' }), { 'sections[0].link.sectionId': 'Must be a section id' });
      assert.deepEqual(await bad({ page: 'manufacturing', sectionId: { $ne: 1 } }), {
        'sections[0].link.sectionId': 'Must be a section id',
      });
      assert.deepEqual(await bad({ page: 'manufacturing', sectionId: 'a', extra: 1 }), {
        'sections[0].link.extra': 'Unknown field',
        'sections[0].link': 'Section "a" was not found on the Manufacturing page',
      });
    });

    test('a link to a link is refused: link to the original', async () => {
      await setup();
      assert.deepEqual(await errorsOf(save('manufacturing', [own('m-proc', 'x'), link('m-copy', 'home', 'h-proc')])), {
        'sections[1].link': 'That section is itself a link. Link to the original instead',
      });
    });

    test('the linking section must be the same type as the source', async () => {
      await save('manufacturing', [own('m-proc', 'x')]);
      const wrong = { id: 'h', type: 'categories', hidden: false, link: { page: 'manufacturing', sectionId: 'm-proc' } };
      assert.deepEqual(await errorsOf(save('home', [wrong])), { 'sections[0].type': 'That section is a processFlow, not a categories' });
    });

    test('only linkable types can be linked to', async () => {
      const note = defineSection({ type: 'note', label: 'Note', version: 1, pages: ['home', 'about'], fields: { body: f.text() } });
      const svc = createContentService({ registry: createRegistry([note]), now: steppingClock() });
      await svc.pages.saveDraft('about', { sections: [{ id: 'n', type: 'note', v: 1, props: { body: 'x' } }], baseRev: 1 });
      const errors = await errorsOf(
        svc.pages.saveDraft('home', { sections: [{ id: 'h', type: 'note', link: { page: 'about', sectionId: 'n' } }], baseRev: 1 }),
      );
      assert.deepEqual(errors, { 'sections[0].type': 'Note sections cannot be linked' });
    });

    test('a linked section carries no props or version of its own', async () => {
      await save('manufacturing', [own('m-proc', 'x')]);
      const withProps = { ...link('h', 'manufacturing', 'm-proc'), props: {}, v: 1 };
      assert.deepEqual(await errorsOf(save('home', [withProps])), {
        'sections[0].props': 'A linked section has no content of its own',
        'sections[0].v': 'A linked section has no content of its own',
      });
    });

    test('display settings belong to the linking page, and are checked', async () => {
      await save('manufacturing', [own('m-proc', 'x')]);
      await save('home', [link('h', 'manufacturing', 'm-proc', { display: { mode: 'home' } })]);
      assert.deepEqual(await errorsOf(save('home', [link('h', 'manufacturing', 'm-proc', { display: { mode: 'huge' } })])), {
        'sections[0].display.mode': 'Choose one of the options',
      });
      assert.deepEqual(await errorsOf(save('home', [link('h', 'manufacturing', 'm-proc', { display: { colour: 'red' } })])), {
        'sections[0].display.colour': 'Unknown field',
      });
    });

    test('a linking page can hide, move or remove its link freely', async () => {
      await setup({ homeSections: [link('h-proc', 'manufacturing', 'm-proc', { hidden: true })] });
      await save('home', []);
      assert.equal((await content.pages.getDraft('home')).sections.length, 0);
    });
  });

  describe('reading', () => {
    test('the public home page shows the published content of the Manufacturing section', async () => {
      await setup();
      await publishAll();
      const home = await getPublishedPage('home');
      assert.equal(titleOf(home.sections[0]), 'Process (draft)');
      assert.deepEqual([home.sections[0].id, home.sections[0].type, home.sections[0].v], ['h-proc', 'processFlow', 1]);
      assert.deepEqual(home.sections[0].link, { page: 'manufacturing', sectionId: 'm-proc' });
    });

    test('a link carries its own hidden flag and display settings through', async () => {
      await setup({ homeSections: [link('h-proc', 'manufacturing', 'm-proc', { hidden: true, display: { mode: 'home' } })] });
      await publishAll();
      const [section] = (await getPublishedPage('home')).sections;
      assert.deepEqual([section.hidden, section.display], [true, { mode: 'home' }]);
    });

    test('the editor sees the source draft, and visitors keep the published copy until the source is published', async () => {
      await setup();
      await publishAll();
      await save('manufacturing', [own('m-proc', 'New title, not live yet')]);

      const draft = await content.pages.getDraft('home');
      assert.deepEqual(
        draft.sections[0],
        link('h-proc', 'manufacturing', 'm-proc'),
        'sections are returned as stored, so they can be saved back unchanged',
      );
      assert.equal(titleOf(draft.resolvedSections[0]), 'New title, not live yet');
      assert.equal(titleOf((await getPublishedPage('home')).sections[0]), 'Process (draft)');

      await content.pages.saveDraft('home', { sections: draft.sections, baseRev: draft.rev });
      await content.pages.publish('manufacturing');
      assert.equal(titleOf((await getPublishedPage('home')).sections[0]), 'New title, not live yet');
    });

    test('a home page cannot go live before the section it links to is live', async () => {
      await setup();
      assert.deepEqual(await errorsOf(content.pages.publish('home')), {
        'sections[0].link': 'Publish the Manufacturing page first: this section is not live there yet',
      });
      await assert.rejects(getPublishedPage('home'), { status: 404 });
    });

    test('a section whose source has gone is left out of the public page, and marked broken in the editor', async () => {
      await setup({ homeSections: [own('h-own', 'Home own'), link('h-proc', 'manufacturing', 'm-proc')] });
      await publishAll();
      // The source disappears behind the service's back (for example by hand in the database).
      await Page.collection.updateOne({ key: 'manufacturing' }, { $set: { 'published.sections': [], 'draft.sections': [] } });
      assert.deepEqual(
        (await getPublishedPage('home')).sections.map((s) => s.id),
        ['h-own'],
      );
      const draft = await content.pages.getDraft('home');
      assert.deepEqual(
        draft.resolvedSections.map((s) => [s.id, s.linkBroken ?? false]),
        [
          ['h-own', false],
          ['h-proc', true],
        ],
      );
    });

    test('content saved under an older version of the source is upgraded before it is shown', async () => {
      const v2 = defineSection({
        type: 'flow',
        label: 'Flow',
        version: 2,
        pages: ['home', 'manufacturing'],
        linkable: true,
        fields: { body: f.text({ required: true }) },
        migrations: { 2: ({ text }) => ({ body: text }) },
      });
      const svc = createContentService({ registry: createRegistry([v2]), now: steppingClock() });
      await svc.pages.getDraft('manufacturing');
      await Page.collection.updateOne(
        { key: 'manufacturing' },
        { $set: { 'draft.sections': [{ id: 'm', type: 'flow', v: 1, props: { text: 'old shape' } }] } },
      );
      const draft = await svc.pages.getDraft('home');
      await svc.pages.saveDraft('home', {
        sections: [{ id: 'h', type: 'flow', link: { page: 'manufacturing', sectionId: 'm' } }],
        baseRev: draft.rev,
      });
      const view = await svc.pages.getDraft('home');
      assert.deepEqual([view.resolvedSections[0].v, view.resolvedSections[0].props], [2, { body: 'old shape' }]);
    });
  });

  describe('publishing the source', () => {
    test('refreshes the source page and every page that shows it', async () => {
      await setup();
      await publishAll();
      await save('manufacturing', [own('m-proc', 'Changed')]);
      await content.pages.publish('manufacturing');
      assert.deepEqual(calls, [['page:manufacturing', 'page:home']]);
    });

    test('does not refresh a page that only links in its draft', async () => {
      await setup();
      await content.pages.publish('manufacturing');
      assert.deepEqual(calls, [['page:manufacturing']]);
    });

    test('publishing the linking page refreshes only itself', async () => {
      await setup();
      await content.pages.publish('manufacturing');
      calls.length = 0;
      await content.pages.publish('home');
      assert.deepEqual(calls, [['page:home']]);
    });
  });

  describe('a linked section cannot be removed or turned into a link', () => {
    const refused = async (promise, { pages = 'Home', copy } = {}) => {
      await assert.rejects(promise, (err) => {
        assert.equal(err.status, 409);
        assert.equal(err.code, 'section_linked');
        assert.match(err.message, new RegExp(`used by the ${pages} page`));
        if (copy) assert.equal(err.details.links[0].copy, copy);
        return true;
      });
    };

    test('removing the source section while the Home draft links to it is refused, naming Home', async () => {
      await setup();
      const before = await content.pages.getDraft('manufacturing');
      await refused(content.pages.saveDraft('manufacturing', { sections: [], baseRev: before.rev }), { copy: 'draft' });
      const after = await content.pages.getDraft('manufacturing');
      assert.deepEqual([after.rev, after.sections.length], [before.rev, 1], 'nothing changed');
    });

    test('the error says which link and which section', async () => {
      await setup();
      const rev = (await content.pages.getDraft('manufacturing')).rev;
      await assert.rejects(content.pages.saveDraft('manufacturing', { sections: [], baseRev: rev }), (err) => {
        assert.deepEqual(err.details.links, [{ page: 'home', sectionId: 'h-proc', targetId: 'm-proc', copy: 'draft' }]);
        return true;
      });
    });

    test('moving or editing the source section is fine', async () => {
      await setup();
      await save('manufacturing', [own('m-other', 'Other'), own('m-proc', 'Edited and moved')]);
      assert.equal((await content.pages.getDraft('manufacturing')).sections[1].id, 'm-proc');
    });

    test('a live link counts even after the Home draft has dropped it', async () => {
      await setup();
      await publishAll();
      await save('home', []);
      await refused(save('manufacturing', []), { copy: 'published' });
      await content.pages.publish('home');
      await save('manufacturing', []);
      assert.equal((await content.pages.getDraft('manufacturing')).sections.length, 0, 'allowed once Home no longer links to it');
    });

    test('discard and restore are held to the same rule', async () => {
      await content.pages.getDraft('manufacturing');
      await content.pages.publish('manufacturing'); // published: no sections
      await setup();
      await refused(content.pages.discard('manufacturing'));
      const [version] = await content.pages.versions('manufacturing');
      await refused(content.pages.restore('manufacturing', version.id));
    });

    test('the source section cannot be replaced by a link of its own', async () => {
      await setup({ homeSections: [own('h-own', 'Home own'), link('h-proc', 'manufacturing', 'm-proc')] });
      const rev = (await content.pages.getDraft('manufacturing')).rev;
      await refused(content.pages.saveDraft('manufacturing', { sections: [link('m-proc', 'home', 'h-own')], baseRev: rev }));
    });
  });
});
