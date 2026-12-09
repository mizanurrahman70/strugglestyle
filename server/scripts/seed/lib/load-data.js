// Loads the site's content files (frontend/data/*.js), the source of the seed.
// They import 'server-only', which Node accepts only with `--conditions=react-server` (the seed and test scripts set it).
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const DATA_DIR = fileURLToPath(new URL('../../../../frontend/data/', import.meta.url));

/** @param {string[]} names File names without extension, for example ['home', 'categories']. */
export async function loadData(names) {
  const entries = await Promise.all(
    names.map(async (name) => [name, await import(pathToFileURL(join(DATA_DIR, `${name}.js`)).href)]),
  );
  return Object.fromEntries(entries);
}
