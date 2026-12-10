import assert from 'node:assert/strict';
import { access, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { createStorage } from '../src/services/storage/index.js';
import { createLocalStorage } from '../src/services/storage/local.js';
import { testEnv } from './helpers/env.js';
import { serve } from './helpers/http.js';

const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  );

describe('local storage driver', () => {
  let dir;
  let storage;
  before(async () => {
    dir = await mkdtemp(join(tmpdir(), 'ss-uploads-'));
    storage = createLocalStorage({ dir });
  });
  after(() => rm(dir, { recursive: true, force: true }));

  test('put writes the bytes and returns the key and a root-relative url', async () => {
    const data = Buffer.from('hello');
    const result = await storage.put('2026/12/abc123.webp', data);
    assert.deepEqual(result, { key: '2026/12/abc123.webp', url: '/cms/uploads/2026/12/abc123.webp' });
    assert.deepEqual(await readFile(join(dir, '2026/12/abc123.webp')), data);
  });

  test('urlFor builds the url without touching the disk', () => {
    assert.equal(storage.urlFor('a/b.png'), '/cms/uploads/a/b.png');
  });

  test('put replaces an existing file and leaves no temporary files', async () => {
    await storage.put('same.txt', Buffer.from('one'));
    await storage.put('same.txt', Buffer.from('two'));
    assert.equal(await readFile(join(dir, 'same.txt'), 'utf8'), 'two');
    assert.deepEqual(
      (await readdir(dir)).filter((n) => n.endsWith('.tmp')),
      [],
    );
  });

  test('delete removes the file, and deleting a missing file is not an error', async () => {
    await storage.put('gone.txt', Buffer.from('x'));
    await storage.delete('gone.txt');
    assert.equal(await exists(join(dir, 'gone.txt')), false);
    await storage.delete('gone.txt');
    await storage.delete('never/existed.txt');
  });

  test('keys that could leave the folder or confuse a path are refused', async () => {
    const bad = ['../x', 'a/../../x', '/etc/passwd', 'a\\b', 'a//b', '.hidden', 'a/.hidden', 'a b', 'a\0b', '', 'x'.repeat(201), 42, null];
    for (const key of bad) {
      await assert.rejects(storage.put(key, Buffer.from('x')), TypeError, `put ${JSON.stringify(key)}`);
      await assert.rejects(storage.delete(key), TypeError, `delete ${JSON.stringify(key)}`);
      assert.throws(() => storage.urlFor(key), TypeError, `urlFor ${JSON.stringify(key)}`);
    }
  });

  test('put needs bytes', async () => {
    await assert.rejects(storage.put('x.txt', 'a string'), /Buffer or Uint8Array/);
  });
});

describe('serving /uploads', () => {
  let dir;
  let srv;
  before(async () => {
    dir = await mkdtemp(join(tmpdir(), 'ss-serve-'));
    const storage = createLocalStorage({ dir });
    await storage.put('2026/12/pic.svg', Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'));
    await writeFile(join(dir, '.secret'), 'hidden');
    srv = await serve(createApp({ config: loadConfig(testEnv()), storage, log: { error() {} } }));
  });
  after(async () => {
    await srv.close();
    await rm(dir, { recursive: true, force: true });
  });

  test('serves a stored file with safe headers and long caching', async () => {
    const res = await srv.request('/uploads/2026/12/pic.svg');
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.match(res.headers.get('content-security-policy'), /sandbox/);
    assert.match(res.headers.get('cache-control'), /max-age=31536000.*immutable/);
    assert.match(await res.text(), /<svg/);
  });

  test('a missing file answers the JSON 404', async () => {
    const res = await srv.request('/uploads/nope.png');
    assert.equal(res.status, 404);
    assert.equal((await res.json()).error.code, 'not_found');
  });

  test('no directory listing, no dotfiles, no path traversal', async () => {
    for (const path of ['/uploads/', '/uploads/2026', '/uploads/.secret', '/uploads/%2e%2e/package.json', '/uploads/..%2fpackage.json']) {
      const res = await srv.request(path);
      assert.equal(res.status === 200 && (await res.text()).includes('hidden'), false, path);
      assert.notEqual(res.status, 200, path);
    }
  });
});

describe('createStorage', () => {
  test('local is the default and uses the configured folder', () => {
    const config = loadConfig(testEnv({ UPLOADS_DIR: '/var/data/uploads' }));
    const storage = createStorage(config);
    assert.equal(storage.driver, 'local');
    assert.equal(config.uploadsDir, '/var/data/uploads');
  });

  test('the default folder is backend/uploads wherever the server is started', () => {
    assert.match(loadConfig(testEnv()).uploadsDir, /backend[\\/]uploads$/);
  });

  test('s3 is not available yet and fails at startup with a clear message', () => {
    assert.throws(() => createStorage(loadConfig(testEnv({ STORAGE_DRIVER: 's3' }))), /s3 is not implemented/);
  });
});
