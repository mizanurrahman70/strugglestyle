// Seeds MongoDB with the site's current content. Usage: npm run seed [-- --reset]
//   (no flag)  create what is missing and leave existing pages and entries alone
//   --reset    write the seed content over existing pages and entries (their old versions stay in history)
import { fileURLToPath } from 'node:url';
import { ConfigError, loadConfig } from '../src/config/env.js';
import { connectDatabase, DatabaseError, disconnectDatabase } from '../src/db/connect.js';
import '../src/models/index.js';
import { createStorage } from '../src/services/storage/index.js';
import { publicReader } from './seed/lib/link-media.js';
import { loadData } from './seed/lib/load-data.js';
import { runSeed, SEED_DATA_FILES, summarize } from './seed/run.js';

const PUBLIC_DIR = fileURLToPath(new URL('../../frontend/public/', import.meta.url));
const reset = process.argv.includes('--reset');

try {
  const config = loadConfig();
  await connectDatabase(config.mongodbUri);
  console.log(`Seeding${reset ? ' (reset: overwriting existing content)' : ''}...`);
  const report = await runSeed({
    data: await loadData(SEED_DATA_FILES),
    storage: createStorage(config),
    read: publicReader(PUBLIC_DIR),
    reset,
    log: console.log,
  });
  console.log(summarize(report));
  if (report.failed.length || report.media.missing.length) process.exitCode = 1;
} catch (err) {
  if (!(err instanceof ConfigError || err instanceof DatabaseError)) throw err;
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await disconnectDatabase();
}
