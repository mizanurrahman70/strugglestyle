import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { mergeCookieHeader, parseSetCookies, PRIVATE_HEADERS, safeNext } from './adminSession.js';

describe('safeNext', () => {
  test('keeps a path on this site, with its query', () => {
    assert.equal(safeNext('/edit/about'), '/edit/about');
    assert.equal(safeNext('/edit/news?story=x#top'), '/edit/news?story=x#top');
  });
  test('falls back to /edit for anything that could leave the site or loop', () => {
    for (const bad of [undefined, null, '', 'edit', '//evil.example', 'https://evil.example', '/\\evil.example', '/login', '/login?next=/edit', '/a\nb', ['/edit']]) {
      assert.equal(safeNext(bad), '/edit', String(bad));
    }
  });
});

describe('cookies after a refresh', () => {
  const lines = ['ss_at=NEW; Path=/; HttpOnly; SameSite=Strict', 'ss_rt=RT2; Path=/; HttpOnly', 'ss_csrf=C2; Path=/'];
  test('parses names and values and ignores the attributes', () => {
    assert.deepEqual(parseSetCookies(lines), [{ name: 'ss_at', value: 'NEW' }, { name: 'ss_rt', value: 'RT2' }, { name: 'ss_csrf', value: 'C2' }]);
  });
  test('new values replace old ones and other cookies stay', () => {
    assert.equal(mergeCookieHeader('ss_at=OLD; theme=dark; ss_rt=RT1', lines), 'ss_at=NEW; theme=dark; ss_rt=RT2; ss_csrf=C2');
  });
  test('a cleared cookie is dropped, and no cookie header at all still works', () => {
    assert.equal(mergeCookieHeader('ss_at=OLD; ss_rt=RT1', ['ss_at=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT']), 'ss_rt=RT1');
    assert.equal(mergeCookieHeader(null, lines), 'ss_at=NEW; ss_rt=RT2; ss_csrf=C2');
  });
});

test('private pages are marked noindex and never cached', () => {
  assert.equal(PRIVATE_HEADERS['X-Robots-Tag'], 'noindex, nofollow, noarchive');
  assert.equal(PRIVATE_HEADERS['Cache-Control'], 'no-store');
});
