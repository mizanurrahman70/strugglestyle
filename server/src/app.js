// Builds the Express app without starting it, so tests can mount it on a random port (design D1).
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler, notFound } from './middleware/error.js';
import { collectionsRouter } from './routes/collections.js';
import { adminCollectionsRouter } from './routes/admin-collections.js';
import { adminPagesRouter } from './routes/admin-pages.js';
import { pagesRouter } from './routes/pages.js';
import { healthRouter } from './routes/health.js';

export const JSON_LIMIT = '1mb';

/**
 * @param {object} options
 * @param {ReturnType<import('./config/env.js').loadConfig>} options.config
 * @param {{ handler?: import('express').RequestHandler }} [options.storage] Storage driver; its files are served at /uploads.
 * @param {() => boolean} [options.dbReady] Reports whether MongoDB is connected, for /health.
 * @param {ReturnType<import('./services/content/index.js').createContentService>} [options.content] The content service the admin routes use.
 * @param {Pick<Console, 'error'>} [options.log]
 * @param {(app: import('express').Express) => void} [options.mount] Adds routes ahead of the 404 handler (tests).
 */
export function createApp({ config, dbReady, storage, content, log = console, mount }) {
  const app = express();
  app.disable('x-powered-by');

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

  app.use(healthRouter({ dbReady }));
  // Admin routes come first so `/pages/:key/draft` is not taken by the public `/pages/:key`.
  if (config.devAdminBypass && content) {
    log.warn?.('[auth] DEV_ADMIN_BYPASS is on: the admin routes are open. Development only.');
    app.use('/pages', adminPagesRouter(content));
    app.use('/collections', adminCollectionsRouter(content));
  }
  app.use('/pages', pagesRouter());
  app.use('/collections', collectionsRouter());
  mount?.(app);

  app.use(notFound);
  app.use(errorHandler(config, log));
  return app;
}
