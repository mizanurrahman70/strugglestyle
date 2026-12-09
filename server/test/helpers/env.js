// A complete, valid test environment. Tests override single variables to check validation.
export const SECRET = 'x'.repeat(32);

export const testEnv = (overrides = {}) => ({
  NODE_ENV: 'test',
  MONGODB_URI: 'mongodb://127.0.0.1:27017/strugglestyle-test?replicaSet=rs0',
  JWT_ACCESS_SECRET: SECRET,
  JWT_REFRESH_SECRET: SECRET,
  REVALIDATE_SECRET: SECRET,
  SITE_URL: 'http://localhost:3000',
  ...overrides,
});
