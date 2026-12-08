// Fails when a hand-written source file exceeds the project's 250-line limit.
// ESLint's max-lines covers JS/JSX; this also covers CSS (design D11).
// Usage: node scripts/check-lines.mjs [dir ...]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const MAX = 250;
const ROOTS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['app', 'components', 'hooks', 'services', 'utils', 'styles'];
const EXT = /\.(css|js|jsx|mjs)$/;

function* walk(dir) {
  let entries;
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of entries) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (EXT.test(name)) yield path;
  }
}

const over = [];
for (const root of ROOTS) {
  for (const file of walk(root)) {
    const text = readFileSync(file, 'utf8');
    const lines = text.endsWith('\n') ? text.split('\n').length - 1 : text.split('\n').length;
    if (lines > MAX) over.push(`${relative(process.cwd(), file)}: ${lines} lines`);
  }
}

if (over.length) {
  console.error(`Files over ${MAX} lines:\n  ${over.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-lines: all files under ${ROOTS.join(', ')} are within ${MAX} lines`);
