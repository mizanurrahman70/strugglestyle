// Local content must equal the legacy content (spec: content-data-layer). Parsed from legacy/ at test time.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { getHeroSlides, getProofStats } from './home/index.js';
import { getBrands, getCategories, getCertifications, getMarkets, getSwatches } from './catalog/index.js';
import { getStories } from './news/index.js';

const index = readFileSync(new URL('../legacy/index.html', import.meta.url), 'utf8');
const news = readFileSync(new URL('../legacy/news.html', import.meta.url), 'utf8');
const all = (re, s = index) => [...s.matchAll(re)].map((m) => m[1]);
const publicFile = (url) => existsSync(new URL(`../public/${url}`, import.meta.url));

test('hero slides: same order, labels and texts', async () => {
  const slides = await getHeroSlides();
  assert.deepEqual(
    slides.map((s) => s.label),
    all(/class="slide[^"]*" data-label="([^"]+)"/g),
  );
  assert.deepEqual(
    slides.map((s) => s.text),
    all(/data-text="([^"]+)"/g),
  );
  assert.deepEqual(
    slides.map((s) => s.titleLines.join('<br> ')),
    all(/data-title="([^"]+)"/g),
  );
  for (const s of slides) assert.ok(publicFile(s.image.url) && publicFile(s.mobileImage.url), s.image.url);
});

test('proof stats match the legacy band', async () => {
  const stats = await getProofStats();
  assert.deepEqual(
    stats.map((s) => s.value),
    all(/<div><strong>([^<]+)<\/strong>/g),
  );
});

test('brands: same names, markets and order as legacy BRANDS; every logo file exists', async () => {
  const block = index.slice(index.indexOf('const BRANDS = ['), index.indexOf('];', index.indexOf('const BRANDS = [')));
  const legacy = [...block.matchAll(/\[(['"])(.+?)\1, (?:\d+|'[\w-]+'), '(\w+)'\]/g)].map((m) => [m[2], m[3]]);
  const brands = await getBrands();
  assert.equal(brands.length, 20);
  assert.deepEqual(
    brands.map((b) => [b.name, b.market]),
    legacy,
  );
  for (const b of brands) assert.ok(publicFile(b.logo.url), b.logo.url);
  assert.deepEqual(
    (await getMarkets()).map((m) => m.id),
    all(/class="mpill" data-m="(\w+)"/g),
  );
});

test('certifications: same names and order as legacy CERTS', async () => {
  const certs = await getCertifications();
  assert.deepEqual(
    certs.map((c) => c.name),
    all(/\{name: '([^']+)', short:/g),
  );
  for (const c of certs) assert.ok(publicFile(c.logo.url), c.logo.url);
});

test('swatches: same codes and order as legacy SWATCHES; every colourway photo exists', async () => {
  const sw = await getSwatches();
  assert.deepEqual(
    sw.map((s) => s.code),
    all(/\{code: '([^']+)'/g),
  );
  for (const s of sw)
    for (const [colour] of s.colors) {
      const file = `images/swatches/${s.code.toLowerCase()}-${colour.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`;
      assert.ok(publicFile(file), file);
    }
});

test('categories: same names as the legacy cards, and every card has a clip that exists', async () => {
  const cats = await getCategories();
  assert.deepEqual(
    cats.map((c) => c.name),
    all(/<div class="cat-info"><div><h3>([^<]+)<\/h3>/g),
  );
  for (const c of cats) assert.ok(c.clip && publicFile(c.clip.url), `${c.name} clip`);
  assert.equal(cats.find((c) => c.slug === 'lingerie').clip.placeholder, true);
});

test('stories: titles, tags and dates match the home and news cards', async () => {
  const stories = await getStories();
  assert.deepEqual(
    stories.map((s) => s.title),
    all(/<h3>([^<]+)<\/h3>\s*<p class="news-desc">/g),
  );
  assert.deepEqual(
    stories.map((s) => s.teaser),
    all(/<p class="post-desc">([^<]+)<\/p>/g, news),
  );
  assert.deepEqual(
    stories.map((s) => s.slug),
    all(/href="article\.html\?story=([\w-]+)" class="post/g, news),
  );
  for (const s of stories) assert.ok(publicFile(s.cardImage.url) && publicFile(s.homeImage.url));
});
