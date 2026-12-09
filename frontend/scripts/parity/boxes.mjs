// Locate where two renderings diverge: compare the box, font and colour of every leaf element
// (an element with no element children) inside a root element, in document order.
// Usage: node scripts/parity/boxes.mjs --legacy about.html --next /fx/x --sel ".po-cta" [--sel-next "..."] [--viewport 1440x800]
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { serveLegacy } from './serve-legacy.mjs';

const args = process.argv.slice(2);
const opt = (n, f) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : f);
const [w, h] = opt('viewport', '1440x800').split('x').map(Number);
const sel = opt('sel');
const selNext = opt('sel-next', sel);
const LEGACY_PORT = Number(process.env.PARITY_LEGACY_PORT || 8791) + 1;
const server = await serveLegacy(resolve('legacy'), LEGACY_PORT);
const browser = await chromium.launch();

async function dump(url, selector) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  await ctx.addInitScript(() => sessionStorage.setItem('ss-intro-seen', '1'));
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.addStyleTag({ content: '*{transition:none!important;animation:none!important}' });
  await page.evaluate(() => document.querySelectorAll('.rv').forEach((e) => e.classList.add('in')));
  await page.evaluate(() => document.fonts.ready);
  const rows = await page.evaluate((s) => {
    const root = document.querySelector(s);
    const r0 = root.getBoundingClientRect();
    const props = [
      'font-size',
      'font-weight',
      'line-height',
      'letter-spacing',
      'color',
      'background-color',
      'padding',
      'margin',
      'border-radius',
      'display',
      'opacity',
      'transform',
      'will-change',
      'text-wrap',
      'text-rendering',
      'word-spacing',
      'font-family',
      'text-align',
      'white-space',
    ];
    return [...root.querySelectorAll('*')]
      .filter((e) => !e.children.length || e.tagName === 'A')
      .map((e) => {
        const r = e.getBoundingClientRect(),
          c = getComputedStyle(e);
        return {
          name: `${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0].slice(0, 18) : ''} "${(e.textContent || '').trim().slice(0, 24)}"`,
          box: [r.x - r0.x, r.y - r0.y, r.width, r.height].map((n) => Math.round(n * 10) / 10),
          css: Object.fromEntries(props.map((p) => [p, c.getPropertyValue(p)])),
        };
      })
      .filter((r) => r.box[2] > 0 || r.box[3] > 0) // elements hidden with display:none have no box
      .concat([{ name: 'ROOT', box: [0, 0, r0.width, r0.height].map((n) => Math.round(n * 10) / 10), css: {} }]);
  }, selector);
  await ctx.close();
  return rows;
}

const L = await dump(`http://localhost:${LEGACY_PORT}/${opt('legacy')}`, sel);
const N = await dump(`http://localhost:3000${opt('next')}`, selNext);
console.log(`legacy leaves: ${L.length}, next leaves: ${N.length}`);
let shown = 0;
for (let i = 0; i < Math.max(L.length, N.length) && shown < 12; i++) {
  const a = L[i],
    b = N[i];
  if (!a || !b) {
    console.log(`#${i} only in ${a ? 'legacy' : 'next'}: ${(a || b).name}`);
    shown++;
    continue;
  }
  // Hidden on both sides (zero-size) is not a difference; "50%" and "rounded-full" are the same circle.
  const zero = (r) => r.box[2] === 0 && r.box[3] === 0;
  if (zero(a) && zero(b)) continue;
  const norm = (v) => (v === '50%' || parseFloat(v) > 1e6 ? 'round' : v);
  const diffs = [];
  if (JSON.stringify(a.box) !== JSON.stringify(b.box)) diffs.push(`box ${a.box} -> ${b.box}`);
  for (const k of Object.keys(a.css))
    if (norm(a.css[k]) !== norm(b.css[k])) diffs.push(`${k}: ${a.css[k]} -> ${b.css[k]}`);
  if (diffs.length) {
    console.log(`#${i} ${a.name}\n    ${diffs.join('\n    ')}`);
    shown++;
  }
}
await browser.close();
server.close();
