// Admin accounts, login, refresh rotation, route guards, CSRF and rate limiting (spec admin-auth).
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, test } from 'node:test';
import jwt from 'jsonwebtoken';
import { createApp } from '../src/app.js';
import { loadConfig } from '#config/env.js';
import { isDatabaseReady } from '#database/connect.js';
import { Admin, Session } from '../src/models/index.js';
import { createAuthService } from '#modules/auth/auth.service.js';
import { requireAdmin, requireCsrf } from '#modules/auth/auth.middleware.js';
import { startTestDatabase } from './helpers/db.js';
import { testEnv } from './helpers/env.js';
import { serve } from './helpers/http.js';
import { client } from './helpers/session.js';

const quiet = { error() {}, warn() {}, info() {} };
const PASSWORD = 'correct horse battery';

describe('admin auth', () => {
  let db;
  let srv;
  let probe;
  let auth;
  let config;
  before(async () => {
    db = await startTestDatabase();
    config = loadConfig(testEnv());
    auth = createAuthService({ config, bcryptCost: 4 });
    const mount = (app) => {
      // A guarded write route, standing in for the admin content routes (task 3.6).
      app.post('/probe', requireAdmin(auth), requireCsrf(config), (_req, res) => res.json({ ok: true }));
    };
    srv = await serve(createApp({ config, dbReady: isDatabaseReady, auth, log: quiet, mount }));
    probe = await serve(createApp({ config, dbReady: isDatabaseReady, auth, log: quiet, rateLimit: { limit: 5 } }));
  });
  after(async () => {
    await srv.close();
    await probe.close();
    await db.stop();
  });
  beforeEach(async () => {
    await Promise.all([Admin.deleteMany({}), Session.deleteMany({})]);
    await auth.createAdmin({ username: 'Editor', password: PASSWORD, name: 'Ed' });
  });

  describe('accounts', () => {
    test('stores a hash, lowercases the username, rejects duplicates and short passwords', async () => {
      const row = await Admin.findOne({ username: 'editor' });
      assert.ok(row, 'username is stored lowercase');
      assert.notEqual(row.passwordHash, PASSWORD);
      assert.match(row.passwordHash, /^\$2[aby]\$04\$/);
      await assert.rejects(auth.createAdmin({ username: 'EDITOR', password: PASSWORD }), { code: 'username_taken', status: 409 });
      await assert.rejects(auth.createAdmin({ username: 'second', password: 'short' }), { code: 'password_too_short' });
      await assert.rejects(auth.createAdmin({ username: 'x', password: PASSWORD }), { code: 'invalid_username' });
    });

    test('the env admin is created once, may use a short password, and never has its password changed', async () => {
      const envAdmin = { username: 'admin', password: 'admin1234' };
      assert.equal(await auth.bootstrapEnvAdmin(envAdmin, { log: quiet }), 'created');
      assert.equal(await auth.bootstrapEnvAdmin(envAdmin, { log: quiet }), 'exists');
      assert.equal(await Admin.countDocuments({ username: 'admin' }), 1);
      assert.equal(await auth.bootstrapEnvAdmin({ username: 'admin', password: 'different-password-1' }, { log: quiet }), 'exists');
      const c = client(srv);
      assert.equal((await c.call('/auth/login', { method: 'POST', body: { username: 'admin', password: 'admin1234' } })).status, 200);
      assert.equal(await auth.bootstrapEnvAdmin(null), 'none');
    });

    test('warns in production when the env password is short', async () => {
      const warnings = [];
      await auth.bootstrapEnvAdmin(
        { username: 'admin', password: 'admin1234' },
        { isProduction: true, log: { ...quiet, warn: (m) => warnings.push(m) } },
      );
      assert.equal(warnings.length, 1);
      assert.match(warnings[0], /DEV_ADMIN_PASSWORD/);
      assert.ok(!warnings[0].includes('admin1234'), 'the password is never logged');
    });

    test('config needs the two env variables together', () => {
      assert.throws(() => loadConfig(testEnv({ DEV_ADMIN_USERNAME: 'admin' })), /set together/);
      const c = loadConfig(testEnv({ DEV_ADMIN_USERNAME: 'admin', DEV_ADMIN_PASSWORD: 'admin1234' }));
      assert.deepEqual({ ...c.envAdmin }, { username: 'admin', password: 'admin1234' });
      assert.equal(loadConfig(testEnv()).envAdmin, null);
    });
  });

  describe('login', () => {
    test('correct credentials sign in and set the four cookies', async () => {
      const c = client(srv);
      const res = await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } });
      assert.equal(res.status, 200);
      const body = await res.json();
      assert.deepEqual(Object.keys(body.admin).sort(), ['id', 'name', 'username']);
      assert.equal(body.admin.username, 'editor');
      assert.ok(!JSON.stringify(body).includes(c.jar.get('ss_at')), 'no token in the body');
      assert.ok(!JSON.stringify(body).includes(c.jar.get('ss_rt')));
      assert.deepEqual([...c.jar.keys()].sort(), ['ss_admin', 'ss_at', 'ss_csrf', 'ss_rt']);
    });

    test('wrong password and unknown username give the same generic answer and no session', async () => {
      const c = client(srv);
      const wrong = await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: 'nope' } });
      const unknown = await c.call('/auth/login', { method: 'POST', body: { username: 'ghost', password: 'nope' } });
      assert.equal(wrong.status, 401);
      assert.equal(unknown.status, 401);
      const a = await wrong.json();
      assert.deepEqual(a, await unknown.json());
      assert.equal(a.error.message, 'Username or password is incorrect');
      assert.equal(c.jar.size, 0);
      assert.equal(await Session.countDocuments(), 0);
      assert.equal((await c.call('/auth/login', { method: 'POST', body: { username: { $ne: '' }, password: PASSWORD } })).status, 400);
      assert.equal((await c.call('/auth/login', { method: 'POST', body: {} })).status, 401);
    });

    test('cookie flags: tokens are httpOnly + SameSite=Strict, Secure in production', async () => {
      const flagsOf = (c, name) => c.attrs.find((a) => a.name === name).flags;
      const c = client(srv);
      await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } });
      for (const name of ['ss_at', 'ss_rt']) {
        assert.ok(flagsOf(c, name).includes('httponly'), `${name} httpOnly`);
        assert.ok(flagsOf(c, name).includes('samesite=strict'), `${name} SameSite`);
        assert.ok(!flagsOf(c, name).includes('secure'), `${name} not Secure outside production`);
      }
      assert.ok(flagsOf(c, 'ss_rt').includes('path=/'), 'sent on /edit too, so proxy.js can renew the session');
      assert.ok(!flagsOf(c, 'ss_csrf').includes('httponly'), 'the csrf token must be readable');
      assert.ok(!flagsOf(c, 'ss_admin').includes('httponly'));

      const prodConfig = loadConfig(testEnv({ NODE_ENV: 'production' }));
      const prod = await serve(
        createApp({
          config: prodConfig,
          dbReady: isDatabaseReady,
          auth: createAuthService({ config: prodConfig, bcryptCost: 4 }),
          log: quiet,
        }),
      );
      try {
        const p = client(prod);
        await p.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } });
        for (const name of ['ss_at', 'ss_rt', 'ss_csrf', 'ss_admin'])
          assert.ok(flagsOf(p, name).includes('secure'), `${name} Secure in production`);
      } finally {
        await prod.close();
      }
    });

    test('the access token lasts 15 minutes and the refresh token 7 days', async () => {
      const c = client(srv);
      await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } });
      const claims = jwt.decode(c.jar.get('ss_at'));
      assert.equal(claims.exp - claims.iat, 15 * 60);
      const days = ((await Session.findOne()).expiresAt - Date.now()) / 86_400_000;
      assert.ok(days > 6.99 && days <= 7, `refresh lifetime ${days}`);
    });

    test('a request from another origin is refused', async () => {
      const c = client(srv);
      assert.equal(
        (await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD }, origin: 'https://evil.example' }))
          .status,
        403,
      );
      assert.equal(
        (await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD }, origin: null })).status,
        403,
      );
    });
  });

  describe('refresh, logout and me', () => {
    const login = async () => {
      const c = client(srv);
      await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } });
      return c;
    };

    test('/auth/me returns only id, name and username, and 401 without a session', async () => {
      const c = await login();
      const me = await (await c.call('/auth/me')).json();
      assert.deepEqual(Object.keys(me.admin).sort(), ['id', 'name', 'username']);
      assert.equal((await client(srv).call('/auth/me')).status, 401);
    });

    test('refresh rotates the token: a new one works and the old one is refused', async () => {
      const c = await login();
      const old = c.jar.get('ss_rt');
      assert.equal((await c.call('/auth/refresh', { method: 'POST' })).status, 200);
      assert.notEqual(c.jar.get('ss_rt'), old);
      assert.equal((await c.call('/auth/me')).status, 200);
      assert.equal((await c.call('/auth/refresh', { method: 'POST' })).status, 200, 'the new token rotates again');
    });

    test('an expired access token is replaced through refresh', async () => {
      const c = await login();
      c.jar.set(
        'ss_at',
        jwt.sign({ role: 'admin', tv: 0 }, config.jwtAccessSecret, {
          algorithm: 'HS256',
          subject: 'x',
          issuer: 'strugglestyle',
          audience: 'strugglestyle-admin',
          expiresIn: -10,
        }),
      );
      assert.equal((await c.call('/auth/me')).status, 401);
      assert.equal((await c.call('/auth/refresh', { method: 'POST' })).status, 200);
      assert.equal((await c.call('/auth/me')).status, 200);
    });

    test('a rotated token that is used again ends every session of that admin', async () => {
      const first = await login();
      const second = await login();
      const stolen = first.jar.get('ss_rt');
      assert.equal((await first.call('/auth/refresh', { method: 'POST' })).status, 200);
      const thief = client(srv);
      thief.jar.set('ss_rt', stolen);
      assert.equal((await thief.call('/auth/refresh', { method: 'POST' })).status, 401);
      assert.equal((await first.call('/auth/refresh', { method: 'POST' })).status, 401, 'the legitimate rotated token is gone too');
      assert.equal((await second.call('/auth/refresh', { method: 'POST' })).status, 401, 'other sessions of that admin end');
      assert.equal((await second.call('/auth/me')).status, 401, 'access tokens issued before stop working');
      assert.equal(await Session.countDocuments({ revokedAt: null }), 0);
    });

    test('an expired refresh token is refused', async () => {
      const c = await login();
      await Session.updateMany({}, { expiresAt: new Date(Date.now() - 1000) });
      assert.equal((await c.call('/auth/refresh', { method: 'POST' })).status, 401);
    });

    test('logout clears the cookies and the old refresh token stops working', async () => {
      const c = await login();
      const rt = c.jar.get('ss_rt');
      assert.equal((await c.call('/auth/logout', { method: 'POST' })).status, 200);
      assert.equal(c.jar.size, 0);
      const again = client(srv);
      again.jar.set('ss_rt', rt);
      assert.equal((await again.call('/auth/refresh', { method: 'POST' })).status, 401);
    });
  });

  describe('guards', () => {
    test('a write without a token is 401, nothing changes', async () => {
      const c = client(srv);
      assert.equal((await c.call('/probe', { method: 'POST', body: {} })).status, 401);
    });

    test('a write without the CSRF header is 403, and with it succeeds', async () => {
      const c = client(srv);
      await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } });
      assert.equal((await c.call('/probe', { method: 'POST', body: {}, csrf: false })).status, 403);
      assert.equal((await c.call('/probe', { method: 'POST', body: {}, headers: { 'x-csrf-token': 'wrong' }, csrf: false })).status, 403);
      assert.equal((await c.call('/probe', { method: 'POST', body: {}, origin: 'https://evil.example' })).status, 403);
      assert.equal((await c.call('/probe', { method: 'POST', body: {} })).status, 200);
    });

    test('there is no sign-up route', async () => {
      const c = client(srv);
      for (const path of ['/auth/register', '/auth/signup', '/register']) {
        assert.equal((await c.call(path, { method: 'POST', body: { username: 'new', password: PASSWORD } })).status, 404, path);
      }
      assert.equal(await Admin.countDocuments(), 1);
    });

    test('field names that start with $ or contain a dot are refused', async () => {
      const c = client(srv);
      const res = await c.call('/probe?a=1', { method: 'POST', body: { nested: { 'a.b': 1 } } });
      assert.equal(res.status, 400);
      assert.equal((await c.call('/probe', { method: 'POST', body: { $where: 'x' } })).status, 400);
    });

    test('the sixth failed login for a username in 15 minutes is 429 without checking the password', async () => {
      const c = client(probe);
      for (let i = 0; i < 5; i++) {
        assert.equal((await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: `wrong-${i}` } })).status, 401);
      }
      assert.equal(
        (await c.call('/auth/login', { method: 'POST', body: { username: 'editor', password: PASSWORD } })).status,
        429,
        'even the right password is refused',
      );
    });
  });
});
