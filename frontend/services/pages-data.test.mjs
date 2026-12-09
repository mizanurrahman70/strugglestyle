// Manufacturing, About, Sustainability and News content must match the legacy pages (spec: content-data-layer).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { getFactories, getMfgIntro, getPartners, getProcess } from './manufacturing/index.js';
import { getAbout } from './company/index.js';
import { getSustainability } from './sustainability/index.js';
import { getStory } from './news/index.js';

const read = (f) => readFileSync(new URL(`../legacy/${f}`, import.meta.url), 'utf8');
const plain = (s) =>
  s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&rsquo;/g, '’')
    .replace(/&middot;/g, '·')
    .replace(/\s+/g, ' ')
    .trim();
const publicFile = (url) => existsSync(new URL(`../public/${url}`, import.meta.url));
const manufacturing = read('manufacturing.html');

test('process: eight steps with the legacy titles, texts and sign-off lines', async () => {
  const { steps } = await getProcess('manufacturing');
  assert.equal(steps.length, 8);
  const titles = [...manufacturing.matchAll(/<article class="po-panel"[\s\S]*?<h3>(.*?)<\/h3>/g)].map((m) =>
    plain(m[1]),
  );
  assert.deepEqual(
    steps.map((s) => s.title),
    titles,
  );
  const texts = [...manufacturing.matchAll(/<\/span>\s*<h3>.*?<\/h3>\s*<p>(.*?)<\/p>/g)].map((m) => plain(m[1]));
  assert.deepEqual(
    steps.map((s) => s.text),
    texts,
  );
  for (const s of [...steps, ...(await getProcess('home')).steps]) {
    assert.equal(s.does.length, 3);
    assert.ok(publicFile(s.image.url) && (!s.node.image || publicFile(s.node.image)), `step ${s.id}`);
  }
});

test('process step 8 photo: Home keeps shipping1.jpg, Manufacturing uses shipping.png (user decision)', async () => {
  assert.match(read('index.html'), /heros\/shipping1\.jpg/);
  const home = await getProcess('home');
  const mfg = await getProcess('manufacturing');
  assert.equal(home.steps[7].image.url, 'images/heros/shipping1.jpg');
  assert.ok(publicFile(home.steps[7].image.url), 'Home step 8 photo must exist');
  assert.equal(mfg.steps[7].image.url, 'images/heros/shipping.png');
});

test('partners: both marquee rows match legacy (counts, countries, files)', async () => {
  const { rows, countries } = await getPartners();
  assert.deepEqual(
    rows.map((r) => r.items.length),
    [6, 8],
  );
  for (const r of rows) for (const p of r.items) assert.ok(publicFile(p.logo.url), p.logo.url);
  const legacyCountries = [...manufacturing.matchAll(/class="mpill" data-m="(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(
    countries.map((c) => c.id),
    legacyCountries,
  );
  for (const c of countries) for (const f of c.flags) assert.ok(publicFile(`images/flags/${f}.png`), f);
});

test('factories and capacity figures match legacy', async () => {
  const { factories } = await getFactories();
  assert.deepEqual(
    factories.map((f) => f.title),
    [...manufacturing.matchAll(/<div class="gl-card">\s*<h3>(.*?)<\/h3>/g)].map((m) => plain(m[1])),
  );
  assert.equal(factories[1].certLogos.length, 7);
  for (const l of factories[1].certLogos) assert.ok(publicFile(l.url));
  const mfg = await getMfgIntro();
  assert.equal(mfg.text, plain(manufacturing.match(/<p class="mfg-text">([\s\S]*?)<\/p>/)[1]));
});

test('about: title, letter and team match legacy', async () => {
  const about = read('about.html');
  const a = await getAbout();
  assert.equal(a.title.map((p) => p.text).join(''), plain(about.match(/<h1>(.*?)<\/h1>/)[1]));
  const letter = [
    ...about.matchAll(/<p class="(?:first|ceo-read)?">?|<div class="ceo-letter">([\s\S]*?)<div class="ceo-sign">/g),
  ];
  const paragraphs = plain(about.match(/<div class="ceo-letter">([\s\S]*?)<\/div>\s*<div class="ceo-sign">/)[1]);
  assert.equal(
    a.ceo.letter
      .map((l) => l.text + (l.emphasis ?? ''))
      .join(' ')
      .replace(/\s+/g, ' '),
    paragraphs,
  );
  assert.equal(letter.length > 0, true);
  assert.equal(a.team.members.length, 2);
  assert.equal(a.locations.offices.length, 3);
  assert.deepEqual(
    a.team.members.map((m) => m.email),
    [...about.matchAll(/mailto:([\w@.]+)"/g)]
      .map((m) => m[1])
      .filter((e) => e.startsWith('d') || e.startsWith('k'))
      .slice(0, 2),
  );
  for (const m of a.team.members) assert.ok(publicFile(m.photo.url));
});

test('sustainability: five sections with the legacy headings and checks', async () => {
  const sus = read('sustainability.html');
  const { sections, intro } = await getSustainability();
  assert.deepEqual(
    sections.map((s) => s.title),
    [...sus.matchAll(/<h2 id="\w+-title">(.*?)<\/h2>/g)].map((m) => plain(m[1])),
  );
  assert.deepEqual(
    sections.map((s) => s.checks.length),
    [3, 3, 3, 3, 4],
  );
  assert.deepEqual(
    sections.map((s) => s.flip),
    [false, true, false, true, false],
  );
  assert.deepEqual(
    intro.focus.map((f) => f.title),
    [...sus.matchAll(/<a href="#\w+"><i>[\s\S]*?<b>(.*?)<\/b>/g)].map((m) => plain(m[1])),
  );
  const allChecks = sections.flatMap((s) => s.checks.map(([b, r]) => `${b}${r}`));
  const legacyChecks = [
    ...sus.slice(0, sus.indexOf('<footer')).matchAll(/<li><svg[\s\S]*?<\/svg><span>(.*?)<\/span><\/li>/g),
  ].map((m) => plain(m[1]));
  assert.deepEqual(allChecks, legacyChecks);
  for (const s of sections) assert.ok(publicFile(s.image.url));
});

test('story bodies: paragraphs and headings equal legacy article templates', async () => {
  const art = read('article.html');
  for (const slug of ['denim-finishing', 'cotton-choices', 'buyer-guide', 'quality-checks']) {
    const tpl = art.match(new RegExp(`<template data-story="${slug}">([\\s\\S]*?)</template>`))[1];
    const copy = tpl.match(/<article class="story-copy">([\s\S]*?)<a href/)[1];
    const legacy = [...copy.matchAll(/<(h2|p)>([\s\S]*?)<\/\1>/g)].map((m) => plain(m[2]));
    const story = await getStory(slug);
    const ours = story.body.map((b) =>
      b.children
        .map((c) => c.text)
        .join('')
        .replace(/\s+/g, ' ')
        .trim(),
    );
    assert.deepEqual(ours, legacy, slug);
    assert.equal(story.title, plain(tpl.match(/<h1[^>]*>(.*?)<\/h1>/)[1]));
    assert.equal(story.figure.caption, plain(tpl.match(/<figcaption>(.*?)<\/figcaption>/)[1]));
  }
  assert.equal(await getStory('nope'), null);
});
