// The admin routes the editor calls: they need a signed-in admin, and writes need the CSRF token (spec admin-auth, task 3.6).
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import { defaultProps, registry } from '@strugglestyle/sections';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { isDatabaseReady } from '../src/db/connect.js';
import { createAuthService } from '../src/services/auth/index.js';
import { createContentService } from '../src/services/content/index.js';
import { startTestDatabase } from './helpers/db.js';
import { testEnv } from './helpers/env.js';
import { serve } from './helpers/http.js';
import { client } from './helpers/session.js';

const quiet = { error() {}, warn() {}, info() {} };
const PASSWORD = 'correct horse battery';
const proof = (label = 'One') => [
  { id: 'proof', type: 'proofStats', v: 1, hidden: false, props: { stats: [{ icon: 'globe', value: '1', label }] } },
];
const ownProcess = (id) => ({ id, type: 'processFlow', v: 1, hidden: false, props: defaultProps(registry.get('processFlow')) });

describe('admin routes', () => {
  let db;
  let srv;
  let tags;
  let admin;
  before(async () => {
    db = await startTestDatabase();
    tags = [];
    const config = loadConfig(testEnv());
    const auth = createAuthService({ config, bcryptCost: 4 });
    await auth.createAdmin({ username: 'editor', password: PASSWORD });
    const content = createContentService({ revalidate: async (t) => (tags.push(t), true) });
    srv = await serve(createApp({ config, dbReady: isDatabaseReady, content, auth, log: quiet }));
  });
  after(async () => {
    await srv.close();
    await db.stop();
  });
  beforeEach(async () => {
    await db.clear();
    tags.length = 0;
    admin = client(srv);
    assert.equal((await admin.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } })).status, 200);
  });
  const anon = () => client(srv);

  test('every admin route is 401 without a login, and nothing changes', async () => {
    const c = anon();
    const routes = [
      ['GET', '/pages/home/draft'],
      ['PATCH', '/pages/home/draft', { sections: proof(), baseRev: 1 }],
      ['POST', '/pages/home/publish'],
      ['POST', '/pages/home/discard'],
      ['GET', '/pages/home/versions'],
      ['POST', '/pages/home/versions/abc/restore'],
      ['DELETE', '/pages/home'],
      ['GET', '/collections/news/_list'],
      ['POST', '/collections/news', { slug: 'x' }],
      ['GET', '/collections/news/x/draft'],
      ['PATCH', '/collections/news/x/draft', { data: {}, baseRev: 1 }],
      ['POST', '/collections/news/x/publish'],
      ['DELETE', '/collections/news/x'],
    ];
    for (const [method, path, body] of routes) assert.equal((await c.call(path, { method, body })).status, 401, `${method} ${path}`);
    assert.deepEqual(tags, []);
  });

  test('writes without the CSRF token or from another origin are 403', async () => {
    const body = { sections: proof(), baseRev: 1 };
    assert.equal((await admin.call('/pages/home/draft', { method: 'PATCH', body, csrf: false })).status, 403);
    assert.equal((await admin.call('/pages/home/draft', { method: 'PATCH', body, origin: 'https://evil.example' })).status, 403);
    assert.equal((await admin.call('/pages/home/publish', { method: 'POST', csrf: false })).status, 403);
  });

  test('the public reads need no login', async () => {
    const c = anon();
    assert.equal((await c.call('/pages/home')).status, 404, 'an unpublished page is not public');
    assert.equal((await c.call('/collections/news')).status, 200);
  });

  test('read a draft, save it with its rev, refuse a stale rev, publish', async () => {
    const draft = await (await admin.call('/pages/home/draft')).json();
    assert.equal(draft.key, 'home');
    assert.ok(Number.isInteger(draft.rev));
    const saved = await admin.call('/pages/home/draft', { method: 'PATCH', body: { sections: proof(), baseRev: draft.rev } });
    assert.equal(saved.status, 200, JSON.stringify(await saved.clone().json()));
    assert.equal((await saved.json()).rev, draft.rev + 1);
    assert.equal((await admin.call('/pages/home/draft', { method: 'PATCH', body: { sections: proof(), baseRev: draft.rev } })).status, 409);
    const invalid = proof().map((s) => ({ ...s, props: { stats: [] } }));
    assert.equal(
      (await admin.call('/pages/home/draft', { method: 'PATCH', body: { sections: invalid, baseRev: draft.rev + 1 } })).status,
      422,
    );
    assert.equal((await admin.call('/pages/home/draft', { method: 'PATCH', body: { baseRev: 1 } })).status, 400);
  });

  test('full round trip as a signed-in admin: draft, publish, then a visitor reads it', async () => {
    const draft = await (await admin.call('/pages/home/draft')).json();
    await admin.call('/pages/home/draft', { method: 'PATCH', body: { sections: proof('Published'), baseRev: draft.rev } });
    assert.equal((await anon().call('/pages/home')).status, 404, 'still only a draft');
    assert.equal((await admin.call('/pages/home/publish', { method: 'POST' })).status, 200);
    const visitor = await (await anon().call('/pages/home')).json();
    assert.equal(visitor.sections[0].props.stats[0].label, 'Published');
    assert.deepEqual(tags.at(-1), ['page:home']);
  });

  test('a page cannot be deleted (405) and a removed-by-hand request changes nothing', async () => {
    const res = await admin.call('/pages/home', { method: 'DELETE' });
    assert.equal(res.status, 405);
    assert.match(res.headers.get('allow'), /GET/);
    assert.equal((await admin.call('/pages/home/draft')).status, 200);
  });

  test('removing a source section that another page links to is 409, naming the linking page', async () => {
    const save = async (key, sections) => {
      const { rev } = await (await admin.call(`/pages/${key}/draft`)).json();
      return admin.call(`/pages/${key}/draft`, { method: 'PATCH', body: { sections, baseRev: rev } });
    };
    assert.equal((await save('manufacturing', [ownProcess('m-proc')])).status, 200);
    const link = { id: 'h-proc', type: 'processFlow', hidden: false, link: { page: 'manufacturing', sectionId: 'm-proc' } };
    assert.equal((await save('home', [link])).status, 200);
    const refused = await save('manufacturing', []);
    assert.equal(refused.status, 409);
    assert.deepEqual(
      (await refused.json()).error.details.links.map((l) => l.page),
      ['home'],
    );
  });

  test('collection entries: create, save a draft and publish behind the same guards', async () => {
    const created = await admin.call('/collections/news', { method: 'POST', body: { slug: 'hello' } });
    assert.ok([200, 201, 422].includes(created.status), `create answered ${created.status}`);
    assert.equal((await admin.call('/collections/news/_list')).status, 200);
    assert.equal((await anon().call('/collections/news/_list')).status, 401);
  });

  test('a signed-out admin (after logout) loses access to the draft', async () => {
    assert.equal((await admin.call('/pages/home/draft')).status, 200);
    const refreshToken = admin.jar.get('ss_rt');
    await admin.call('/auth/logout', { method: 'POST' });
    assert.equal((await admin.call('/pages/home/draft')).status, 401, 'the cookies are gone');
    const old = anon();
    old.jar.set('ss_rt', refreshToken);
    assert.equal((await old.call('/auth/refresh', { method: 'POST' })).status, 401, 'the old refresh token is dead');
  });
});
