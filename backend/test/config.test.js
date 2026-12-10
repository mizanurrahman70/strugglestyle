import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ConfigError, loadConfig } from '../src/config/env.js';
import { testEnv } from './helpers/env.js';

test('a complete environment loads with defaults filled in', () => {
  const c = loadConfig(testEnv());
  assert.equal(c.port, 4000);
  assert.equal(c.storageDriver, 'local');
  assert.deepEqual(c.allowedOrigins, ['http://localhost:3000']);
  assert.ok(Object.isFrozen(c));
});

test('a missing MONGODB_URI is reported by name', () => {
  const env = testEnv();
  delete env.MONGODB_URI;
  assert.throws(
    () => loadConfig(env),
    (err) => err instanceof ConfigError && /MONGODB_URI/.test(err.message),
  );
});

test('an empty MONGODB_URI counts as missing', () => {
  assert.throws(() => loadConfig(testEnv({ MONGODB_URI: '' })), /MONGODB_URI is required/);
});

test('every invalid variable is listed at once', () => {
  try {
    loadConfig({ NODE_ENV: 'test', MONGODB_URI: 'postgres://x', JWT_ACCESS_SECRET: 'short' });
    assert.fail('expected a ConfigError');
  } catch (err) {
    assert.ok(err instanceof ConfigError);
    for (const name of ['MONGODB_URI', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET', 'REVALIDATE_SECRET']) {
      assert.match(err.message, new RegExp(name));
    }
  }
});

test('ALLOWED_ORIGINS adds origins to the site origin, without duplicates or paths', () => {
  const c = loadConfig(
    testEnv({ ALLOWED_ORIGINS: 'https://staging.example.com/, http://localhost:3000', SITE_URL: 'http://localhost:3000/' }),
  );
  assert.deepEqual(c.allowedOrigins, ['http://localhost:3000', 'https://staging.example.com']);
  assert.equal(c.siteUrl, 'http://localhost:3000');
});

test('a non-URL origin is rejected', () => {
  assert.throws(() => loadConfig(testEnv({ ALLOWED_ORIGINS: 'not a url' })), /ALLOWED_ORIGINS/);
});
