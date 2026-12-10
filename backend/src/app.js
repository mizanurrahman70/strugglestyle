// Builds the Express app without starting it, so tests can mount it on a random port (design D1).
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { requireAdmin, requireCsrf } from './middleware/auth.js';
import { rejectUnsafeKeys } from '#common/middleware/reject-unsafe-keys.js';
import { errorHandler, notFound } from '#common/middleware/error-handler.js';
import { authRouter } from './routes/auth.js';
import { collectionsRouter } from './routes/collections.js';
import { adminCollectionsRouter } from './routes/admin-collections.js';
import { adminPagesRouter } from './routes/admin-pages.js';
import { pagesRouter } from './routes/pages.js';
import { healthRouter } from './routes/health.js';

export const JSON_LIMIT = '1mb';

/**
 * @param {object} options
 * @param {ReturnType<import('#config/env.js').loadConfig>} options.config
 * @param {{ handler?: import('express').RequestHandler }} [options.storage] Storage driver; its files are served at /uploads.
 * @param {() => boolean} [options.dbReady] Reports whether MongoDB is connected, for /health.
 * @param {ReturnType<import('./services/content/index.js').createContentService>} [options.content] The content service the admin routes use (they are mounted when `auth` is also given).
 * @param {ReturnType<import('./services/auth/index.js').createAuthService>} [options.auth] Mounts /auth when given.
 * @param {{ limit?: number, windowMs?: number }} [options.rateLimit] Login rate limit (tests shorten it).
 * @param {Pick<Console, 'error'>} [options.log]
 * @param {(app: import('express').Express) => void} [options.mount] Adds routes ahead of the 404 handler (tests).
 */
export function createApp({ config, dbReady, storage, content, auth, rateLimit, log = console, mount }) {
  const app = express();
  app.disable('x-powered-by');
  // The site forwards /cms requests from a private address, so take the client IP from X-Forwarded-For only for those (rate limiting).
  app.set('trust proxy', 'loopback, linklocal, uniquelocal');

  // The API serves JSON and uploaded files only, so the strictest helmet defaults apply.
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'same-site' } }));

  // Browsers normally reach the API through the site's own /cms rewrite (same origin, design D5).
  // Direct cross-origin calls with credentials are allowed only from configured origins.
  app.use(
    cors({
      origin: (origin, done) => done(null, !origin || config.allowedOrigins.includes(origin)),
      credentials: true,
    }),
  );

  if (storage?.handler) app.use('/uploads', storage.handler);

  app.use(express.json({ limit: JSON_LIMIT }));
  app.use(cookieParser());
  app.use(rejectUnsafeKeys());

  app.use(healthRouter({ dbReady }));
  if (auth) app.use('/auth', authRouter({ auth, config, rateLimit }));
  // Admin routes come first so `/pages/:key/draft` is not taken by the public `/pages/:key`.
  if (auth && content) {
    const guard = [requireAdmin(auth), requireCsrf(config)];
    app.use('/pages', adminPagesRouter(content, guard));
    app.use('/collections', adminCollectionsRouter(content, guard));
  }
  app.use('/pages', pagesRouter());
  app.use('/collections', collectionsRouter());
  mount?.(app);

  app.use(notFound);
  app.use(errorHandler(config, log));
  return app;
}
