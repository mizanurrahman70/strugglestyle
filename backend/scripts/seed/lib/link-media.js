// Copies the pictures a piece of content refers to into the media library and points the content at them
// (spec: cms-default-content, "Seed uploads media"). It walks the section or collection's own field definitions,
// so only real image fields are touched.
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import sharp from 'sharp';
import { imageValue } from '../../../src/services/media/store.js';

const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
};

/** Reads a file of frontend/public. Rejects with ENOENT when it does not exist. */
export const publicReader = (publicDir) => (path) => readFile(join(publicDir, path));

/**
 * @param {object} options
 * @param {ReturnType<import('../../../src/services/media/store.js').createMediaStore>} options.store
 * @param {(path: string) => Promise<Buffer>} options.read Reads a path inside frontend/public.
 */
export function createMediaLinker({ store, read }) {
  const report = { uploaded: 0, reused: 0, missing: [] };
  const cache = new Map(); // public path -> media record, so a file used ten times is read once

  async function load(path) {
    if (cache.has(path)) return cache.get(path);
    let result = null;
    try {
      const buffer = await read(path);
      const mime = MIME[extname(path).toLowerCase()];
      if (!mime) throw new Error(`unsupported file type ${extname(path)}`);
      const { width, height } = await sharp(buffer).metadata();
      const stored = await store.storeFile({ buffer, mime, width, height });
      stored.created ? (report.uploaded += 1) : (report.reused += 1);
      result = stored.media;
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
    }
    cache.set(path, result);
    return result;
  }

  /** `{ url: '/images/a.webp', alt }` -> a stored image value, or null (and reported) when the file is missing. */
  async function linkImage(image, where) {
    if (!image || image.mediaId || !image.url.startsWith('/') || image.url.startsWith('/cms/')) return image;
    const path = image.url.slice(1);
    const media = await load(path);
    if (!media) {
      if (!report.missing.some((m) => m.path === path && m.where === where)) report.missing.push({ path, where });
      return null;
    }
    await store.setAlt(media, image.alt);
    return imageValue(media, image.alt);
  }

  /** Links every image inside `value`, which is described by `fields` (a definition's field map). */
  async function linkAll(fields, value, where) {
    const out = { ...value };
    for (const [key, field] of Object.entries(fields)) {
      const here = `${where}.${key}`;
      const v = value?.[key];
      if (v === undefined || v === null) continue;
      if (field.kind === 'image') out[key] = await linkImage(v, here);
      else if (field.kind === 'group') out[key] = await linkAll(field.fields, v, here);
      else if (field.kind === 'repeater') out[key] = await Promise.all(v.map((item, i) => linkAll(field.item, item, `${here}[${i}]`)));
    }
    return out;
  }

  return { linkAll, report };
}
