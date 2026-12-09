'use strict';

const NAME = 'Revalidate site';
const EVENTS = ['entry.publish', 'entry.unpublish', 'entry.delete', 'media.update'];

/**
 * Registers (or updates) the webhook that tells the Next.js site to refresh its cache (design D7).
 * Needs SITE_URL and STRAPI_REVALIDATE_SECRET; without them it does nothing and says so.
 * Idempotent: found by name, so a restart never adds a second one.
 */
async function syncRevalidateWebhook(strapi, env = process.env) {
  const siteUrl = (env.SITE_URL || '').replace(/\/+$/, '');
  const secret = env.STRAPI_REVALIDATE_SECRET;
  if (!siteUrl || !secret) {
    strapi.log.info('Revalidate webhook skipped: set SITE_URL and STRAPI_REVALIDATE_SECRET to enable it.');
    return null;
  }
  const data = {
    name: NAME,
    url: `${siteUrl}/api/revalidate`,
    headers: { 'x-revalidate-secret': secret },
    events: EVENTS,
    isEnabled: true,
  };
  const store = strapi.get('webhookStore');
  const existing = (await store.findWebhooks()).find((w) => w.name === NAME);
  if (!existing) {
    strapi.log.info(`Revalidate webhook created for ${data.url}`);
    return store.createWebhook(data);
  }
  const same =
    existing.url === data.url &&
    existing.headers?.['x-revalidate-secret'] === secret &&
    existing.isEnabled &&
    [...existing.events].sort().join() === [...EVENTS].sort().join();
  if (same) return existing;
  strapi.log.info(`Revalidate webhook updated for ${data.url}`);
  return store.updateWebhook(existing.id, data);
}

module.exports = { syncRevalidateWebhook, NAME, EVENTS };
