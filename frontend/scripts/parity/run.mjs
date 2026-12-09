// Screenshot parity: legacy static site vs the Next.js app (spec: design-parity).
// Usage: node scripts/parity/run.mjs [--next http://localhost:3000] [--widths 375,1440] [route ...]
// Start the Next app first (`npm run build && npm start`). The legacy site is served here.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import { ROUTES, WIDTHS, slug } from './routes.mjs';
import { serveLegacy } from './serve-legacy.mjs';
import { newParityContext, capture } from './capture.mjs';
import { diffImages } from './diff.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args.splice(i, 2)[1];
};
const nextUrl = opt('--next', 'http://localhost:3000');
const widths = opt('--widths', WIDTHS.join(',')).split(',').map(Number);
const routes = args.length ? args : Object.keys(ROUTES);
const OK_RATIO = 0.001; // under 0.1% of pixels changed counts as a match (anti-aliasing noise)

const out = resolve('scripts/parity/out');
mkdirSync(out, { recursive: true });
const LEGACY_PORT = Number(process.env.PARITY_LEGACY_PORT) || 8799;
const server = await serveLegacy(resolve('legacy'), LEGACY_PORT);
const browser = await chromium.launch();
const results = [];

try {
  for (const width of widths) {
    const context = await newParityContext(browser, width);
    for (const route of routes) {
      if (!ROUTES[route]) throw new Error(`Unknown route ${route}. Known: ${Object.keys(ROUTES).join(' ')}`);
      const base = join(out, `${slug(route)}-${width}`);
      await capture(context, `http://localhost:${LEGACY_PORT}/${ROUTES[route]}`, `${base}-legacy.png`);
      await capture(context, nextUrl + route, `${base}-next.png`);
      const r = diffImages(`${base}-legacy.png`, `${base}-next.png`, `${base}-diff.png`);
      results.push({ route, width, ...r, file: `${slug(route)}-${width}`, pass: r.ratio < OK_RATIO });
      console.log(
        `${r.ratio < OK_RATIO ? 'PASS' : 'FAIL'} ${route} @${width}  ${(r.ratio * 100).toFixed(3)}%  ${r.sizes}`,
      );
    }
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

const rows = results
  .map(
    (r) =>
      `<tr class="${r.pass ? 'ok' : 'bad'}"><td>${r.route}</td><td>${r.width}</td><td>${(r.ratio * 100).toFixed(3)}%</td>` +
      `<td>${r.sizes}</td><td><a href="${r.file}-legacy.png">legacy</a> · <a href="${r.file}-next.png">next</a> · ` +
      `<a href="${r.file}-diff.png">diff</a></td></tr>`,
  )
  .join('');
writeFileSync(
  join(out, 'report.html'),
  `<!doctype html><meta charset="utf-8"><title>Parity report</title><style>body{font:14px system-ui;margin:24px}` +
    `td,th{padding:4px 10px;text-align:left}.ok{background:#e8f5e9}.bad{background:#ffebee}</style>` +
    `<h1>Parity report</h1><p>Match threshold: under ${OK_RATIO * 100}% of pixels changed.</p>` +
    `<table><tr><th>Route</th><th>Width</th><th>Changed</th><th>Sizes</th><th>Images</th></tr>${rows}</table>`,
);
const failed = results.filter((r) => !r.pass).length;
console.log(`\n${results.length - failed}/${results.length} match. Report: scripts/parity/out/report.html`);
process.exit(failed ? 1 : 0);
