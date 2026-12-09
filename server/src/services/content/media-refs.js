// Finds the uploaded images a piece of content uses, so "is this image in use?" is one indexed query (design D2).
// An image value is `{ mediaId, url, alt, ... }`; pictures that ship with the site have no mediaId and are skipped.

const MAX_DEPTH = 40;

/** @returns {string[]} The distinct media ids found anywhere inside `value`. */
export function collectMediaRefs(value) {
  const found = new Set();
  const visit = (node, depth) => {
    if (depth > MAX_DEPTH || node === null || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) visit(item, depth + 1);
      return;
    }
    if (typeof node.mediaId === 'string' && typeof node.url === 'string') found.add(node.mediaId);
    for (const child of Object.values(node)) visit(child, depth + 1);
  };
  visit(value, 0);
  return [...found];
}
