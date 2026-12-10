// Stores one file in the media library: content-addressed, so the same bytes are stored once (design D11).
// The upload route (task 5.1) adds content sniffing, EXIF removal and SVG sanitising in front of this; the seed
// uses it directly for the pictures that ship with the site.
import { createHash } from 'node:crypto';
import { Media } from '../../models/media.js';

const EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
  'video/mp4': 'mp4',
};

export const extensionFor = (mime) => EXTENSIONS[mime] ?? null;

/**
 * @param {object} options
 * @param {{ put: Function, urlFor: Function }} options.storage A storage driver.
 * @param {() => Date} [options.now]
 */
export function createMediaStore({ storage }) {
  /**
   * Stores `buffer` unless a file with the same content exists, and returns the media record.
   * The first non-empty alt text becomes the library's alt text for the file.
   * @returns {Promise<{ media: object, created: boolean }>}
   */
  async function storeFile({ buffer, mime, width = null, height = null, alt = '', uploadedBy = null }) {
    const ext = extensionFor(mime);
    if (!ext) throw new TypeError(`Unsupported media type: ${mime}`);
    const hash = createHash('sha256').update(buffer).digest('hex');

    const existing = await Media.findOne({ hash }).lean();
    if (existing) return { media: existing, created: false };

    const key = `${hash.slice(0, 2)}/${hash}.${ext}`;
    const { url } = await storage.put(key, buffer);
    try {
      const doc = await Media.create({ key, url, mime, size: buffer.length, width, height, alt, hash, uploadedBy });
      return { media: doc.toObject(), created: true };
    } catch (err) {
      // Two uploads of the same bytes at once: the other one won, use its record.
      if (err.code === 11000) return { media: await Media.findOne({ hash }).lean(), created: false };
      throw err;
    }
  }

  /** Gives a file alt text in the library when it has none yet. Never replaces text an admin wrote. */
  async function setAlt(media, alt) {
    if (!alt || media.alt) return;
    await Media.updateOne({ _id: media._id, alt: '' }, { $set: { alt } });
    media.alt = alt;
  }

  return { storeFile, setAlt };
}

/** The value an image field stores for a media record (design D2: denormalised so reads need no join). */
export const imageValue = (media, alt = media.alt ?? '') => ({
  mediaId: String(media._id),
  url: media.url,
  alt,
  ...(media.width ? { width: media.width } : {}),
  ...(media.height ? { height: media.height } : {}),
});
