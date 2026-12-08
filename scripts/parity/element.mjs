// Compare one element (a section or component) on a legacy page and on the Next app, pixel for pixel.
// Usage:
//   node scripts/parity/element.mjs --legacy about.html --next /about \
//        --sel ".page-title" [--sel-next "#fx .page-title"] [--viewports 1440x800,375x700] [--hide ".x,.y"]
// Next must be running (`npm run build && npm start`). The legacy site is served here.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import { serveLegacy } from './serve-legacy.mjs';
import { diffImages } from './diff.mjs';

// Set PARITY_LEGACY_PORT to run alongside another parity run (it serves legacy on PARITY_LEGACY_PORT, boxes.mjs on +1).
const LEGACY_PORT = Number(process.env.PARITY_LEGACY_PORT || 8791);
const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? fallback : args[i + 1];
};
const legacyPath = opt('legacy');
const nextPath = opt('next');
const selLegacy = opt('sel');
const selNext = opt('sel-next', selLegacy);
const nextBase = opt('base', 'http://localhost:3000');
// The fixed header would overlap the element in screenshots (and is verified separately), so it is hidden.
const hide = ['header', opt('hide', '')].filter(Boolean).join(',');
const click = opt('click', '');
const tag = opt('tag', selLegacy.replace(/[^a-z0-9]+/gi, '_').slice(0, 30));
const viewports = opt('viewports', '1440x800,1440x700,1280x900,961x800,960x800,641x800,640x800,375x700')
  .split(',')
  .map((v) => v.split('x').map(Number));
if (!legacyPath || !nextPath || !selLegacy) throw new Error('--legacy, --next and --sel are required');

const out = resolve('scripts/parity/out');
mkdirSync(out, { recursive: true });
const server = await serveLegacy(resolve('legacy'), LEGACY_PORT);
const browser = await chromium.launch();

// Returns the element's fractional page offset (y mod 1). Pass it as `align` for the other page so both
// sit on the same sub-pixel grid; otherwise anti-aliasing differs even for identical layouts.
async function shoot(url, sel, width, height, file, align = null) {
  const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => sessionStorage.setItem('ss-intro-seen', '1'));
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
  await page.addStyleTag({
    content: `*,*::before,*::after{transition:none!important;animation:none!important;caret-color:transparent!important}${hide}{visibility:hidden!important}`,
  });
  await page.evaluate(async () => {
    document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
    document.querySelectorAll('video').forEach((v) => v.pause());
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
    await document.fonts.ready;
    const pending = [...document.images].filter((i) => !i.complete);
    await Promise.race([
      Promise.all(
        pending.map((i) => new Promise((r) => (i.addEventListener('load', r), i.addEventListener('error', r)))),
      ),
      new Promise((r) => setTimeout(r, 10000)),
    ]);
  });
  const el = page.locator(sel).first();
  const frac = await el.evaluate((e, a) => {
    const top = () => e.getBoundingClientRect().top + window.scrollY;
    if (a !== null) {
      e.style.marginTop = '0px';
      const need = (((a - (top() % 1)) % 1) + 1) % 1;
      e.style.marginTop = `${need}px`;
    }
    return top() % 1;
  }, align);
  await el.scrollIntoViewIfNeeded();
  if (click) {
    await el.locator(click).first().click();
    await page.waitForTimeout(100);
  }
  await page.waitForTimeout(150);
  // Crop to whole pixels inside the element, so whatever follows it on the page (a footer, another
  // section) can't bleed into a fractional last row.
  const box = await el.evaluate((e) => {
    const r = e.getBoundingClientRect();
    return { x: r.left + window.scrollX, y: r.top + window.scrollY, width: r.width, height: r.height };
  });
  await page.screenshot({
    path: file,
    fullPage: true,
    clip: {
      x: Math.ceil(box.x),
      y: Math.ceil(box.y),
      width: Math.floor(box.width),
      height: Math.floor(box.height) - 1,
    },
  });
  await ctx.close();
  return frac;
}

// A small pixel diff (under 1.5% of the area) counts as anti-aliasing noise only if the box comparison
// (scripts/parity/boxes.mjs: every leaf element's box, font and colour) finds no difference.
const NOISE = 0.015;
const boxesClean = (w, h) => {
  const out = execFileSync(
    'node',
    [
      'scripts/parity/boxes.mjs',
      '--legacy',
      legacyPath,
      '--next',
      nextPath,
      '--sel',
      selLegacy,
      '--sel-next',
      selNext,
      '--viewport',
      `${w}x${h}`,
    ],
    { encoding: 'utf8' },
  );
  const [, a, b] = out.match(/legacy leaves: (\d+), next leaves: (\d+)/);
  return a === b && !/^#\d+ /m.test(out);
};
let bad = 0;
for (const [w, h] of viewports) {
  const base = join(out, `el-${tag}-${w}x${h}`);
  const frac = await shoot(`http://localhost:${LEGACY_PORT}/${legacyPath}`, selLegacy, w, h, `${base}-legacy.png`);
  await shoot(nextBase + nextPath, selNext, w, h, `${base}-next.png`, frac);
  const r = diffImages(`${base}-legacy.png`, `${base}-next.png`, `${base}-diff.png`);
  const noise = r.changed > 0 && r.ratio < NOISE && (r.ratio < 0.0005 || boxesClean(w, h));
  if (r.changed && !noise) bad++;
  console.log(
    `${!r.changed ? 'OK  ' : noise ? 'AA  ' : 'DIFF'} ${w}x${h}  ${r.changed}px (${(r.ratio * 100).toFixed(2)}%)  ${r.sizes}`,
  );
}
await browser.close();
server.close();
console.log(bad ? `${bad}/${viewports.length} viewports differ` : `all ${viewports.length} viewports identical`);
process.exit(bad ? 1 : 0);
