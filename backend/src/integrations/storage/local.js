// Local-disk storage driver (design D11). Files live under `dir` and are served by Express at `/uploads/*`;
// the site reaches them through its `/cms` rewrite, so stored URLs are root-relative: `/cms/uploads/<key>`.
import { randomBytes } from 'node:crypto';
import { mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import express from 'express';
import { assertValidKey } from '#integrations/storage/keys.js';

/**
 * @param {object} options
 * @param {string} options.dir Absolute folder that holds the files.
 * @param {string} [options.publicPath] URL prefix the website uses to reach the files.
 */
export function createLocalStorage({ dir, publicPath = '/cms/uploads' }) {
  const root = resolve(dir);

  function pathFor(key) {
    assertValidKey(key);
    const file = resolve(root, key);
    // Defence in depth: assertValidKey already refuses `..`, but the resolved path must still be inside root.
    if (!file.startsWith(root + sep)) throw new TypeError(`Invalid storage key: ${JSON.stringify(key)}`);
    return file;
  }

  return {
    driver: 'local',

    /** Stores bytes under `key` (replacing any file with that key) and returns `{ key, url }`. */
    async put(key, data) {
      const file = pathFor(key);
      if (!(data instanceof Uint8Array)) throw new TypeError('put() needs a Buffer or Uint8Array');
      await mkdir(dirname(file), { recursive: true });
      // Write to a temporary name and rename, so a reader never sees a half-written file.
      const tmp = `${file}.${randomBytes(6).toString('hex')}.tmp`;
      try {
        await writeFile(tmp, data, { flag: 'wx' });
        await rename(tmp, file);
      } catch (err) {
        await rm(tmp, { force: true });
        throw err;
      }
      return { key, url: this.urlFor(key) };
    },

    /** Removes the file. A file that is already gone is not an error. */
    async delete(key) {
      await rm(pathFor(key), { force: true });
    },

    /** The root-relative URL stored in content for `key`. */
    urlFor(key) {
      assertValidKey(key);
      return `${publicPath}/${key}`;
    },

    /** Express handler for `GET /uploads/*`. Keys are content-addressed, so files are cached for a year. */
    handler: express.static(root, {
      index: false,
      dotfiles: 'ignore',
      redirect: false,
      immutable: true,
      maxAge: '365d',
      setHeaders(res) {
        // An uploaded file must never run as a page: no sniffing, and a sandboxing CSP blocks scripts inside SVG.
        res.set('X-Content-Type-Options', 'nosniff');
        res.set('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox");
      },
    }),
  };
}
