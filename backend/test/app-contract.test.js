// Pins HTTP behavior of the admin routes that no other test checks: the exact 400 / 405 answers and route order.
// Written before the module restructure so the refactor is checked against behavior that already passes.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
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

describe('admin route contract', () => {
  let db;
  let srv;
  let admin;
  before(async () => {
    db = await startTestDatabase();
    const config = loadConfig(testEnv());
    const auth = createAuthService({ config, bcryptCost: 4 });
    await auth.createAdmin({ username: 'editor', password: PASSWORD });
    const content = createContentService({ revalidate: async () => true });
    srv = await serve(createApp({ config, dbReady: isDatabaseReady, content, auth, log: quiet }));
  });
  after(async () => {
    await srv.close();
    await db.stop();
  });
  beforeEach(async () => {
    await db.clear();
    admin = client(srv);
    assert.equal((await admin.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } })).status, 200);
  });

  const expectError = async (res, status, code, message) => {
    assert.equal(res.status, status);
    const { error } = await res.json();
    assert.equal(error.code, code);
    if (message) assert.equal(error.message, message);
    return error;
  };

  test('saving a page draft whose sections are not a list is 400 "sections must be a list"', async () => {
    for (const sections of [undefined, null, 'x', {}]) {
      const res = await admin.call('/pages/home/draft', { method: 'PATCH', body: { sections, baseRev: 1 } });
      await expectError(res, 400, 'invalid_request', 'sections must be a list');
    }
  });

  test('creating a collection entry with data that is not an object is 400 "data must be an object"', async () => {
    for (const data of ['x', null, [], 5]) {
      const res = await admin.call('/collections/news', { method: 'POST', body: { slug: 'x', data } });
      await expectError(res, 400, 'invalid_request', 'data must be an object');
    }
  });

  test('saving a collection draft needs data to be an object, otherwise 400 "data must be an object"', async () => {
    for (const body of [{ baseRev: 1 }, { data: 'x', baseRev: 1 }, { data: null, baseRev: 1 }, { data: [], baseRev: 1 }]) {
      const res = await admin.call('/collections/news/x/draft', { method: 'PATCH', body });
      await expectError(res, 400, 'invalid_request', 'data must be an object');
    }
  });

  test('DELETE /pages/:key is 405 with Allow: GET, PATCH, POST', async () => {
    const res = await admin.call('/pages/home', { method: 'DELETE' });
    await expectError(res, 405, 'method_not_allowed', 'Pages cannot be deleted');
    assert.equal(res.headers.get('allow'), 'GET, PATCH, POST');
  });

  test('GET /pages/:key/draft reaches the admin route, never the public /pages/:key', async () => {
    const res = await admin.call('/pages/home/draft');
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.key, 'home');
    assert.ok('rev' in body, 'a draft answer carries its rev');
    // Signed out, the same path is 401, not a public 404.
    await expectError(await client(srv).call('/pages/home/draft'), 401, 'unauthorized');
  });

  test('an unknown route is the JSON 404, and a malformed body is the JSON 400', async () => {
    await expectError(await admin.call('/nope'), 404, 'not_found');
    const res = await srv.request('/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json', origin: 'http://localhost:3000' },
      body: '{bad',
    });
    await expectError(res, 400, 'invalid_json');
  });
});
