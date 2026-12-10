// Creates an admin from the command line (spec admin-auth: no public sign-up).
//   npm run create-admin -- <username> [--name "Full Name"] [--password "..."]
// The password can also come from CREATE_ADMIN_PASSWORD, or be typed when asked.
import { createInterface } from 'node:readline/promises';
import { ConfigError, loadConfig } from '#config/env.js';
import { connectDatabase, DatabaseError, disconnectDatabase } from '#database/connect.js';
import { HttpError } from '#common/errors/http-error.js';
import '../models/index.js';
import { createAuthService } from '../services/auth/index.js';

function parseArgs(argv) {
  const out = { username: undefined, name: '', password: process.env.CREATE_ADMIN_PASSWORD };
  const rest = [...argv];
  while (rest.length) {
    const a = rest.shift();
    if (a === '--name') out.name = rest.shift() ?? '';
    else if (a === '--password') out.password = rest.shift();
    else if (!out.username) out.username = a;
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
if (!args.username) {
  console.error('Usage: npm run create-admin -- <username> [--name "Full Name"] [--password "..."]');
  process.exit(1);
}

try {
  const config = loadConfig();
  if (!args.password) {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    args.password = await rl.question('Password (12+ characters): ');
    rl.close();
  }
  await connectDatabase(config.mongodbUri);
  const admin = await createAuthService({ config }).createAdmin({ username: args.username, password: args.password, name: args.name });
  console.log(`Created admin "${admin.username}".`);
  await disconnectDatabase();
} catch (err) {
  if (err instanceof ConfigError || err instanceof DatabaseError || err instanceof HttpError) {
    console.error(err.message);
    await disconnectDatabase().catch(() => {});
    process.exit(1);
  }
  throw err;
}
