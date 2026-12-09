'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { syncRevalidateWebhook, EVENTS } = require('./revalidate');

const fake = (rows = []) => {
  const calls = [];
  const store = {
    findWebhooks: async () => rows,
    createWebhook: async (d) => (calls.push(['create', d]), { id: '1', ...d }),
    updateWebhook: async (id, d) => (calls.push(['update', id, d]), { id, ...d }),
  };
  return { calls, log: { info: () => {} }, get: (name) => (name === 'webhookStore' ? store : undefined) };
};
const env = { SITE_URL: 'http://site.test/', STRAPI_REVALIDATE_SECRET: 's' };

test('creates the webhook for publish, unpublish, delete and media update', async () => {
  const s = fake();
  await syncRevalidateWebhook(s, env);
  assert.equal(s.calls.length, 1);
  const [, d] = s.calls[0];
  assert.equal(d.url, 'http://site.test/api/revalidate');
  assert.deepEqual(d.headers, { 'x-revalidate-secret': 's' });
  assert.deepEqual(d.events, EVENTS);
});

test('does nothing without SITE_URL or the secret', async () => {
  const s = fake();
  assert.equal(await syncRevalidateWebhook(s, { SITE_URL: 'http://x' }), null);
  assert.equal(await syncRevalidateWebhook(s, { STRAPI_REVALIDATE_SECRET: 's' }), null);
  assert.equal(s.calls.length, 0);
});

test('a second start with the same settings changes nothing; a changed secret updates it', async () => {
  const row = { id: '7', name: 'Revalidate site', url: 'http://site.test/api/revalidate', headers: { 'x-revalidate-secret': 's' }, events: EVENTS, isEnabled: true };
  const same = fake([row]);
  await syncRevalidateWebhook(same, env);
  assert.equal(same.calls.length, 0);
  const changed = fake([row]);
  await syncRevalidateWebhook(changed, { ...env, STRAPI_REVALIDATE_SECRET: 'new' });
  assert.deepEqual(changed.calls.map((c) => c[0]), ['update']);
  assert.equal(changed.calls[0][1], '7');
});
