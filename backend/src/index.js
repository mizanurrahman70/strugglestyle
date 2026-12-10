// Server entry point: validate the environment, connect to MongoDB, then listen.
// Any startup failure prints one clear message and exits with code 1.
import { createApp } from './app.js';
import { ConfigError, loadConfig } from '#config/env.js';
import './models/index.js';
import { createAuthService } from './services/auth/index.js';
import { createContentService } from '#modules/content/content.service.js';
import { createRevalidator } from '#integrations/revalidate.js';
import { createStorage } from '#integrations/storage/index.js';
import { connectDatabase, DatabaseError, disconnectDatabase, isDatabaseReady } from '#database/connect.js';

let config;
try {
  config = loadConfig();
} catch (err) {
  if (!(err instanceof ConfigError)) throw err;
  console.error(err.message);
  console.error('Copy backend/.env.example to backend/.env and fill it in (see backend/README.md).');
  process.exit(1);
}

try {
  await connectDatabase(config.mongodbUri);
} catch (err) {
  if (!(err instanceof DatabaseError)) throw err;
  console.error(err.message);
  process.exit(1);
}

const content = createContentService({ revalidate: createRevalidator({ siteUrl: config.siteUrl, secret: config.revalidateSecret }) });
const auth = createAuthService({ config });
await auth.bootstrapEnvAdmin(config.envAdmin, { isProduction: config.isProduction });
const app = createApp({ config, storage: createStorage(config), dbReady: isDatabaseReady, content, auth });
const server = app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port} (${config.env})`);
});

server.on('error', (err) => {
  console.error(`Could not start the API on port ${config.port}: ${err.message}`);
  process.exit(1);
});

const shutdown = (signal) => {
  console.log(`${signal} received, closing`);
  server.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 10_000).unref();
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
