// Tells the website to refresh cached pages after a publish (design D10). It retries with backoff and never throws:
// a failed call is logged and reported as `false`, because the publish itself has already happened and the
// website's own 300 s revalidate window is the backstop.
import { setTimeout as sleepFor } from 'node:timers/promises';

/**
 * @param {object} options
 * @param {string} options.siteUrl The website's public URL.
 * @param {string} options.secret Sent as `x-revalidate-secret`.
 * @param {typeof fetch} [options.fetchImpl]
 * @param {(ms: number) => Promise<unknown>} [options.sleep]
 * @param {Pick<Console, 'error'>} [options.log]
 */
export function createRevalidator({
  siteUrl,
  secret,
  fetchImpl = fetch,
  sleep = sleepFor,
  log = console,
  attempts = 3,
  backoffMs = 500,
  timeoutMs = 15000,
}) {
  return async function revalidate(tags) {
    let failure = 'no attempt made';
    for (let attempt = 1; attempt <= attempts; attempt += 1) {
      try {
        const res = await fetchImpl(`${siteUrl}/api/revalidate`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-revalidate-secret': secret },
          body: JSON.stringify({ tags }),
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (res.ok) return true;
        failure = `HTTP ${res.status}`;
        // A client error such as 401 (wrong secret) will not fix itself, except for "timeout" and "slow down".
        if (res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429) break;
      } catch (err) {
        failure = err.name === 'TimeoutError' ? 'timed out' : err.message;
      }
      if (attempt < attempts) await sleep(backoffMs * 2 ** (attempt - 1));
    }
    log.error(`[revalidate] could not refresh ${tags.join(', ')}: ${failure}`);
    return false;
  };
}
