import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { createRevalidator } from '../src/services/revalidate.js';

const make = (responses, options = {}) => {
  const requests = [];
  const sleeps = [];
  const logs = [];
  const queue = [...responses];
  const revalidate = createRevalidator({
    siteUrl: 'https://site.example',
    secret: 'top-secret-value-for-tests-1234567890',
    fetchImpl: async (url, init) => {
      requests.push({ url, init });
      const next = queue.shift();
      if (next instanceof Error) throw next;
      return { ok: next >= 200 && next < 300, status: next };
    },
    sleep: async (ms) => sleeps.push(ms),
    log: { error: (m) => logs.push(m) },
    ...options,
  });
  return { revalidate, requests, sleeps, logs };
};

describe('revalidator', () => {
  test('posts the tags with the secret header', async () => {
    const { revalidate, requests } = make([200]);
    assert.equal(await revalidate(['page:home']), true);
    assert.equal(requests[0].url, 'https://site.example/api/revalidate');
    assert.equal(requests[0].init.method, 'POST');
    assert.equal(requests[0].init.headers['x-revalidate-secret'], 'top-secret-value-for-tests-1234567890');
    assert.deepEqual(JSON.parse(requests[0].init.body), { tags: ['page:home'] });
  });

  test('retries 3 times with growing delays, then logs and returns false', async () => {
    const { revalidate, requests, sleeps, logs } = make([503, 503, 503]);
    assert.equal(await revalidate(['page:home', 'page:about']), false);
    assert.equal(requests.length, 3);
    assert.deepEqual(sleeps, [500, 1000]);
    assert.equal(logs.length, 1);
    assert.match(logs[0], /page:home, page:about.*HTTP 503/);
  });

  test('succeeds on a later attempt, including after a network error', async () => {
    const { revalidate, requests } = make([new Error('ECONNREFUSED'), 502, 200]);
    assert.equal(await revalidate(['page:home']), true);
    assert.equal(requests.length, 3);
  });

  test('a wrong secret (401) is not retried', async () => {
    const { revalidate, requests, sleeps } = make([401]);
    assert.equal(await revalidate(['page:home']), false);
    assert.equal(requests.length, 1);
    assert.deepEqual(sleeps, []);
  });

  test('429 and 408 are retried', async () => {
    const { revalidate, requests } = make([429, 408, 200]);
    assert.equal(await revalidate(['page:home']), true);
    assert.equal(requests.length, 3);
  });

  test('a timeout is reported as one, and the secret never appears in the log', async () => {
    const timeout = Object.assign(new Error('The operation timed out'), { name: 'TimeoutError' });
    const { revalidate, logs } = make([timeout, timeout, timeout]);
    assert.equal(await revalidate(['page:home']), false);
    assert.match(logs[0], /timed out/);
    assert.doesNotMatch(logs.join(' '), /top-secret/);
  });
});
