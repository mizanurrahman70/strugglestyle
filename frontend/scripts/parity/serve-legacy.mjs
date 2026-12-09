// Minimal static server for the legacy site (follows its asset symlinks into public/).
// Images that were optimized for the new site had their originals moved to image-originals/
// (scripts/assets/images/optimize_images.mjs); the legacy pages still ask for the originals.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, relative, resolve } from 'node:path';

const ORIGINALS = resolve(import.meta.dirname, '../../image-originals');

// The file to send: the legacy copy, or the moved original if the legacy one is gone.
function locate(root, file) {
  if (existsSync(file)) return file;
  const original = join(ORIGINALS, relative(root, file));
  return original.startsWith(ORIGINALS) && existsSync(original) ? original : file;
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
};

export function serveLegacy(root, port) {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const file = normalize(join(root, path.endsWith('/') ? path + 'index.html' : path));
    if (!file.startsWith(normalize(root))) return res.writeHead(403).end();
    const found = locate(root, file);
    try {
      const { size } = statSync(found);
      res.writeHead(200, {
        'content-type': TYPES[extname(file)] || 'application/octet-stream',
        'content-length': size,
      });
      createReadStream(found).pipe(res);
    } catch {
      res.writeHead(404).end('not found');
    }
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}
