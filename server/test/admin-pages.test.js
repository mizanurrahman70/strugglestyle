// The draft routes the editor calls: mounted only with DEV_ADMIN_BYPASS, never in production.
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { isDatabaseReady } from '../src/db/connect.js';
import { createContentService } from '../src/services/content/index.js';
import { startTestDatabase } from './helpers/db.js';
import { testEnv } from './helpers/env.js';
import { serve } from './helpers/http.js';

const quiet = { error() {}, warn() {} };

describe('admin page routes', () => {
  let db;
  let open;
  let closed;
  let tags;
  before(async () => {
    db = await startTestDatabase();
    tags = [];
    const content = createContentService({ revalidate: async (t) => (tags.push(t), true) });
    const config = (extra) => loadConfig(testEnv(extra));
    open = await serve(createApp({ config: config({ DEV_ADMIN_BYPASS: 'true' }), dbReady: isDatabaseReady, content, log: quiet }));
    closed = await serve(createApp({ config: config({}), dbReady: isDatabaseReady, content, log: quiet }));
  });
  after(async () => {
    await open.close();
    await closed.close();
    await db.stop();
  });
  const json = (srv, path, method = 'GET', body) =>
    srv.request(path, { method, headers: { 'content-type': 'application/json' }, body: body && JSON.stringify(body) });

  test('are not mounted without the bypass: the draft is not public', async () => {
    assert.equal((await json(closed, '/pages/home/draft')).status, 404);
    assert.equal((await json(closed, '/pages/home/draft', 'PATCH', { sections: [], baseRev: 1 })).status, 404);
  });

  test('the bypass is ignored in production', () => {
    const config = loadConfig(testEnv({ NODE_ENV: 'production', DEV_ADMIN_BYPASS: 'true' }));
    assert.equal(config.devAdminBypass, false);
  });

  test('read a draft, save it with its rev, refuse a stale rev, publish', async () => {
    const draft = await (await json(open, '/pages/home/draft')).json();
    assert.equal(draft.key, 'home');
    assert.ok(Number.isInteger(draft.rev));
    const sections = [{ id: 'proof', type: 'proofStats', v: 1, hidden: false, props: { stats: [{ icon: 'globe', value: '1', label: 'One' }] } }];
    const saved = await json(open, '/pages/home/draft', 'PATCH', { sections, baseRev: draft.rev });
    assert.equal(saved.status, 200, JSON.stringify(await saved.clone().json()));
    assert.equal((await saved.json()).rev, draft.rev + 1);
    assert.equal((await json(open, '/pages/home/draft', 'PATCH', { sections, baseRev: draft.rev })).status, 409);
    const invalid = await json(open, '/pages/home/draft', 'PATCH', { sections: [{ ...sections[0], props: { stats: [] } }], baseRev: draft.rev + 1 });
    assert.equal(invalid.status, 422);
    assert.equal((await json(open, '/pages/home/draft', 'PATCH', { baseRev: 1 })).status, 400);
    assert.equal((await json(open, '/pages/home')).status, 404, 'still unpublished');
    assert.equal((await json(open, '/pages/home/publish', 'POST')).status, 200);
    assert.equal((await (await json(open, '/pages/home')).json()).sections[0].id, 'proof');
    assert.deepEqual(tags.at(-1), ['page:home']);
  });
});
