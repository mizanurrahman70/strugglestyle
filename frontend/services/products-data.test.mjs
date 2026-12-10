// The product-builder catalogue and lookbook must equal the legacy objects (spec: content-data-layer).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { getLookbook, getProductBuilder } from './products/index.js';

const read = (f) => readFileSync(new URL(`../legacy/${f}`, import.meta.url), 'utf8');
const evalLiteral = (src, name) => {
  const start = src.indexOf(`const ${name} = `) + `const ${name} = `.length;
  const end = name === 'WOVEN' ? src.indexOf('\n  };', start) + 4 : src.indexOf('];', start) + 1;
  return JSON.parse(JSON.stringify(vm.runInNewContext(`(${src.slice(start, end)})`)));
};
const publicFile = (url) => existsSync(new URL(`../public/${url}`, import.meta.url));

// The only intended changes: paths for the new routes.
const route = (s) =>
  s
    .replace('../images/', 'images/')
    .replace(/^woven\/looks\//, 'products/woven/looks/')
    .replace('../quote.html', '/quote')
    .replace(/^(\w+)\.html$/, '/products/$1');

test('woven catalogue deep-equals legacy WOVEN (paths rewritten for the new routes)', async () => {
  const legacy = JSON.parse(JSON.stringify(evalLiteral(read('products/woven.html'), 'WOVEN')));
  legacy.look = route(legacy.look);
  legacy.swatch = route(legacy.swatch);
  legacy.quoteUrl = route(legacy.quoteUrl);
  legacy.related = legacy.related.map((r) => ({ ...r, photo: route(r.photo), alt: route(r.alt), href: route(r.href) }));
  const { slug, name, category, seoKey, styles, ...ours } = await getProductBuilder('woven');
  assert.deepEqual(JSON.parse(JSON.stringify(ours)), legacy);
  for (const st of styles) assert.ok(publicFile(st.thumb), st.thumb); // sub-collections added after the legacy copy
  assert.deepEqual([slug, name, category, seoKey], ['woven', 'Woven', 'Woven', 'productWoven']);
});

test('denim page: same catalogue (legacy copy) plus its style bar', async () => {
  const denimLegacy = read('products/denim.html');
  const woven = await getProductBuilder('woven');
  const denim = await getProductBuilder('denim');
  assert.deepEqual(denim.garments, woven.garments);
  assert.deepEqual(
    denim.styles.map(({ id, label, top, bottom }) => ({ id, label, top, bottom })),
    evalLiteral(denimLegacy, 'STYLES').map(({ id, label, top, bottom }) => ({ id, label, top, bottom })),
  );
  for (const s of denim.styles) assert.ok(publicFile(s.thumb), s.thumb);
  assert.equal(await getProductBuilder('no-such-page'), null);
});

test('every look render the builder can request exists', async () => {
  const b = await getProductBuilder('woven');
  const tops = b.garments.filter((g) => g.type !== 'bottom');
  const bottoms = b.garments.filter((g) => g.type === 'bottom');
  for (const f of b.fabrics)
    for (const [c] of f.colours) {
      for (const t of tops)
        for (const bt of t.type === 'full' ? [] : bottoms) {
          const url = b.look
            .replace('{first}', t.id)
            .replace('{second}', bt.id)
            .replace('{fabric}', f.id)
            .replace('{colour}', c);
          assert.ok(publicFile(url), url);
        }
      assert.ok(publicFile(b.swatch.replace('{fabric}', f.id).replace('{colour}', c)));
    }
});

test('lookbook: same looks, pieces and images as legacy LOOKS', async () => {
  const legacy = evalLiteral(read('products.html'), 'LOOKS');
  const looks = await getLookbook();
  assert.equal(looks.length, legacy.length);
  looks.forEach((l, i) => {
    assert.equal(l.name, legacy[i].name);
    assert.equal(l.category, legacy[i].cat);
    assert.equal(l.code, `SS-L${String(i + 1).padStart(2, '0')}`);
    assert.deepEqual(
      l.pieces.map((p) => [p.swatch.replace('images/', ''), p.name, p.detail, p.moq]),
      legacy[i].items,
    );
    assert.ok(publicFile(l.image.url));
  });
});

// --- Collection tabs ----------------------------------------------------------------------
import { getCollections } from './products/index.js';
import { productBuilders } from '../data/productBuilder.js';

const shape = (styles) => styles.map(({ id, label, top, bottom, details }) => ({ id, label, top, bottom, details: details.map((d) => d.alt) }));
const localShape = (slug) => shape(productBuilders[slug].styles.map((s) => ({ ...s, details: s.details ?? [] })));

test('denim detail photos exist, in order, each with alt text', () => {
  const [jacket, skirt] = productBuilders.denim.styles;
  assert.deepEqual(jacket.details.map((d) => d.url), ['detail', 'hem', 'placket', 'wash'].map((n) => `products/denim/${n}.webp`));
  assert.deepEqual(skirt.details.map((d) => d.url), ['belt', 'hem', 'panels', 'vest'].map((n) => `products/denim/skirt/${n}.webp`));
  for (const d of [...jacket.details, ...skirt.details]) {
    assert.ok(publicFile(d.url), d.url);
    assert.ok(d.alt, d.url);
  }
});

test('collection tabs come from the local styles, details as media', async () => {
  const styles = await getCollections('denim');
  assert.deepEqual(shape(styles), localShape('denim'));
  assert.equal(styles[0].details[0].url, 'products/denim/detail.webp');
  assert.deepEqual((await getCollections('woven'))[0].details, []);
  assert.deepEqual((await getProductBuilder('denim')).styles, styles);
});

test('an unknown slug has no product page', async () => {
  assert.equal(await getProductBuilder('outerwear'), null);
});
