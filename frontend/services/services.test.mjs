import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getSiteSettings, getPageSeo } from './settings/index.js';

test('site settings carry the legacy contact details', async () => {
  const s = await getSiteSettings();
  assert.equal(s.contact.email, 'info@strugglestyle.net');
  assert.equal(s.contact.phoneHref, 'tel:+12675368321');
  assert.equal(s.contact.whatsappHref, 'https://wa.me/12675368321');
  assert.deepEqual(
    s.nav.map((n) => n.label),
    ['Home', 'Products', 'Manufacturing', 'Sustainability', 'About', 'News'],
  );
  assert.equal(s.social.length, 4);
  assert.equal(s.offices.length, 3);
});

test('page SEO matches legacy titles and falls back to the default description', async () => {
  assert.equal((await getPageSeo('about')).title, 'About Us | Struggle Style');
  assert.match((await getPageSeo('products')).description, /^Struggle Style manufactures lingerie/);
  await assert.rejects(() => getPageSeo('nope'));
});

test('metadata helpers return the legacy title, description and theme colours', async () => {
  const { buildMetadata, buildViewport } = await import('./seo/index.js');
  const m = await buildMetadata('productWoven');
  assert.equal(m.title, 'Woven | Struggle Style');
  assert.match(m.description, /^Build a woven look/);
  assert.equal((await buildMetadata('home')).title, 'Struggle Style | Responsible Apparel Manufacturing');
  assert.equal((await buildViewport('home')).themeColor, '#2B241C');
  assert.equal((await buildViewport('productDenim')).themeColor, '#11402A');
  assert.equal((await buildViewport('about')).themeColor, '#2B241C');
});

test('every page SEO entry equals the legacy <title> and meta description', async () => {
  const { readFileSync } = await import('node:fs');
  const { getPageSeo } = await import('./settings.js');
  const head = (file) => {
    const html = readFileSync(new URL(`../legacy/${file}`, import.meta.url), 'utf8');
    return {
      title: html.match(/<title>([^<]*)<\/title>/)[1],
      description: html.match(/<meta name="description" content="([^"]*)"/)[1],
    };
  };
  const pages = {
    home: 'index.html',
    products: 'products.html',
    manufacturing: 'manufacturing.html',
    news: 'news.html',
    quote: 'quote.html',
    about: 'about.html',
    sustainability: 'sustainability.html',
    article: 'article.html',
    productDenim: 'products/denim.html',
    productWoven: 'products/woven.html',
  };
  for (const [key, file] of Object.entries(pages)) {
    const legacy = head(file);
    const ours = await getPageSeo(key);
    assert.equal(ours.title, legacy.title, `${key} title`);
    assert.equal(ours.description, legacy.description, `${key} description`);
  }
});
