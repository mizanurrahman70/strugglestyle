// Reads and validates the server's environment once at startup (design D1, D8).
// A missing or malformed variable stops the server with a message naming every bad variable.
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const SERVER_ROOT = fileURLToPath(new URL('../../', import.meta.url));

const secret = (name) =>
  z.string({ error: `${name} is required` }).min(32, `${name} must be at least 32 characters (use: openssl rand -base64 48)`);

const originList = z
  .string()
  .transform((s) =>
    s
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean),
  )
  .pipe(z.array(z.url({ protocol: /^https?$/, error: 'ALLOWED_ORIGINS must be a comma-separated list of URLs' })));

const schema = z
  .object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),
    MONGODB_URI: z
      .string({ error: 'MONGODB_URI is required (for example mongodb://127.0.0.1:27017/strugglestyle?replicaSet=rs0)' })
      .regex(/^mongodb(\+srv)?:\/\//, 'MONGODB_URI must start with mongodb:// or mongodb+srv://'),
    JWT_ACCESS_SECRET: secret('JWT_ACCESS_SECRET'),
    JWT_REFRESH_SECRET: secret('JWT_REFRESH_SECRET'),
    REVALIDATE_SECRET: secret('REVALIDATE_SECRET'),
    SITE_URL: z.url({ protocol: /^https?$/, error: 'SITE_URL must be the website URL' }).default('http://localhost:3000'),
    ALLOWED_ORIGINS: originList.optional(),
    STORAGE_DRIVER: z.enum(['local', 's3']).default('local'),
    UPLOADS_DIR: z.string().min(1).optional(),
    // The first admin, created on start when missing (spec admin-auth). Set both or neither.
    DEV_ADMIN_USERNAME: z.string().min(3, 'DEV_ADMIN_USERNAME must be at least 3 characters').optional(),
    DEV_ADMIN_PASSWORD: z.string().min(1).optional(),
  })
  .refine((c) => Boolean(c.DEV_ADMIN_USERNAME) === Boolean(c.DEV_ADMIN_PASSWORD), {
    message: 'DEV_ADMIN_USERNAME and DEV_ADMIN_PASSWORD must be set together',
  });

export class ConfigError extends Error {
  constructor(issues) {
    super(`Invalid server environment:\n${issues.map((i) => `  - ${i}`).join('\n')}`);
    this.name = 'ConfigError';
    this.issues = issues;
  }
}

/**
 * Validates `env` (default `process.env`) and returns a frozen config object.
 * Empty strings count as missing, so `MONGODB_URI=` in a .env file is reported like an absent one.
 */
export function loadConfig(env = process.env) {
  const input = Object.fromEntries(Object.entries(env).filter(([, v]) => v !== ''));
  const result = schema.safeParse(input);
  if (!result.success) {
    throw new ConfigError(result.error.issues.map((i) => i.message));
  }
  const c = result.data;
  return Object.freeze({
    env: c.NODE_ENV,
    isProduction: c.NODE_ENV === 'production',
    port: c.PORT,
    mongodbUri: c.MONGODB_URI,
    jwtAccessSecret: c.JWT_ACCESS_SECRET,
    jwtRefreshSecret: c.JWT_REFRESH_SECRET,
    revalidateSecret: c.REVALIDATE_SECRET,
    siteUrl: c.SITE_URL.replace(/\/$/, ''),
    // The site itself is always allowed; extra origins (a staging site, for example) come from ALLOWED_ORIGINS.
    allowedOrigins: Object.freeze([...new Set([new URL(c.SITE_URL).origin, ...(c.ALLOWED_ORIGINS ?? []).map((o) => new URL(o).origin)])]),
    // The admin created from the environment on start, or null.
    envAdmin: c.DEV_ADMIN_USERNAME ? Object.freeze({ username: c.DEV_ADMIN_USERNAME, password: c.DEV_ADMIN_PASSWORD }) : null,
    storageDriver: c.STORAGE_DRIVER,
    // Relative paths are resolved from the server folder, so the result does not depend on where it was started.
    uploadsDir: resolve(SERVER_ROOT, c.UPLOADS_DIR ?? 'uploads'),
  });
}
