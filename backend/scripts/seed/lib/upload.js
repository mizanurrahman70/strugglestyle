'use strict';
const fs = require('node:fs');
const path = require('node:path');

const MIME = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

// Uploads each source path once. The Media Library file's `name` IS the source path
// (for example images/brands/hm.png), so a re-run finds it again and reuses it (design D5).
// All I/O is injected so the dedupe and missing-file rules can be unit tested.
function createUploader({ publicDir, findByName, upload, updateAlt = async () => {}, log = console.warn, exists = fs.existsSync, stat = fs.statSync }) {
  const cache = new Map(); // path -> file id | null
  const missing = new Set();
  const emptyAlt = new Set(); // sources whose file has no alt text yet

  async function get(src, alt = '') {
    // Alt text belongs to the Media Library file, so one image used twice keeps one alt.
    // The first non-empty alt wins over an empty one.
    if (cache.has(src)) {
      const id = cache.get(src);
      if (id && alt && emptyAlt.delete(src)) await updateAlt(id, alt);
      return id;
    }
    const filepath = path.join(publicDir, src);
    let id = null;
    const found = await findByName(src);
    if (found) {
      id = found.id;
      if (!found.alternativeText) {
        if (alt) await updateAlt(id, alt);
        else emptyAlt.add(src);
      }
    } else if (!exists(filepath)) {
      missing.add(src);
      log(`[seed] missing file, field left empty: ${src}`);
    } else {
      const ext = path.extname(src).toLowerCase();
      const file = await upload({
        name: src,
        alternativeText: alt,
        filepath,
        originalFilename: path.basename(src),
        mimetype: MIME[ext] || 'application/octet-stream',
        size: stat(filepath).size,
      });
      id = file.id;
      if (!alt) emptyAlt.add(src);
    }
    cache.set(src, id);
    return id;
  }

  return { get, missing };
}

module.exports = { createUploader };
