import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { after, before, describe, test } from 'node:test';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { HttpError } from '../src/lib/http-error.js';
import { testEnv } from './helpers/env.js';
import { serve } from './helpers/http.js';

const quietLog = { error() {} };

describe('HTTP basics', () => {
  let srv;
  before(async () => {
    srv = await serve(createApp({ config: loadConfig(testEnv()), log: quietLog }));
  });
  after(() => srv.close());

  test('GET /health answers 200 with security headers and no x-powered-by', async () => {
    const res = await srv.request('/health');
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { status: 'ok', db: 'unchecked' });
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(res.headers.get('content-security-policy'));
    assert.equal(res.headers.get('x-powered-by'), null);
    assert.equal(res.headers.get('cache-control'), 'no-store');
  });

  test('an unknown route answers a JSON 404', async () => {
    const res = await srv.request('/nope');
    assert.equal(res.status, 404);
    assert.equal((await res.json()).error.code, 'not_found');
  });

  test('a body over 1 MB answers 413', async () => {
    const res = await srv.request('/health', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ x: 'a'.repeat(1024 * 1024 + 1) }),
    });
    assert.equal(res.status, 413);
    assert.equal((await res.json()).error.code, 'payload_too_large');
  });

  test('malformed JSON answers 400', async () => {
    const res = await srv.request('/health', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{"a":',
    });
    assert.equal(res.status, 400);
    assert.equal((await res.json()).error.code, 'invalid_json');
  });

  test('CORS allows the site origin with credentials and refuses others', async () => {
    const ok = await srv.request('/health', { headers: { origin: 'http://localhost:3000' } });
    assert.equal(ok.headers.get('access-control-allow-origin'), 'http://localhost:3000');
    assert.equal(ok.headers.get('access-control-allow-credentials'), 'true');

    const evil = await srv.request('/health', {
      method: 'OPTIONS',
      headers: { origin: 'https://evil.example', 'access-control-request-method': 'POST' },
    });
    assert.equal(evil.headers.get('access-control-allow-origin'), null);
  });
});

describe('error handler', () => {
  const withThrowingRoute = (config, error) =>
    serve(
      createApp({
        config,
        log: quietLog,
        mount: (app) =>
          app.get('/boom', () => {
            throw error;
          }),
      }),
    );

  test('an internal error hides its stack in production', async () => {
    const srv = await withThrowingRoute(loadConfig(testEnv({ NODE_ENV: 'production' })), new Error('db password is hunter2'));
    const res = await srv.request('/boom');
    const text = await res.text();
    await srv.close();
    assert.equal(res.status, 500);
    assert.deepEqual(JSON.parse(text), { error: { code: 'internal_error', message: 'Something went wrong' } });
    assert.doesNotMatch(text, /hunter2|at /);
  });

  test('an internal error shows debug details outside production', async () => {
    const srv = await withThrowingRoute(loadConfig(testEnv()), new Error('kaboom'));
    const body = await (await srv.request('/boom')).json();
    await srv.close();
    assert.equal(body.error.debug.message, 'kaboom');
  });

  test('an HttpError keeps its status, code and details', async () => {
    const err = new HttpError(409, 'conflict', 'Draft changed', { rev: 3 });
    const srv = await withThrowingRoute(loadConfig(testEnv({ NODE_ENV: 'production' })), err);
    const res = await srv.request('/boom');
    const body = await res.json();
    await srv.close();
    assert.equal(res.status, 409);
    assert.deepEqual(body, { error: { code: 'conflict', message: 'Draft changed', details: { rev: 3 } } });
  });
});

describe('startup', () => {
  test('starting without MONGODB_URI exits 1 and names it', () => {
    const entry = fileURLToPath(new URL('../src/index.js', import.meta.url));
    const env = testEnv();
    delete env.MONGODB_URI;
    const run = spawnSync(process.execPath, [entry], { env: { PATH: process.env.PATH, ...env }, encoding: 'utf8' });
    assert.equal(run.status, 1);
    assert.match(run.stderr, /MONGODB_URI is required/);
  });
});
