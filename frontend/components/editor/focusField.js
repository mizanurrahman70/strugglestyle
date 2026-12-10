import { elementsFor } from './fieldPathMatch';

const norm = (t) => (t ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
const PANEL = 'aside[aria-label="Section settings"]';

// The address an <img> shows, as a plain path: next/image's /_next/image?url=... and absolute addresses are unwrapped.
const srcKey = (img) => {
  let src = img?.getAttribute?.('src') ?? '';
  try {
    const u = new URL(src, window.location.href);
    src = u.pathname === '/_next/image' ? u.searchParams.get('url') ?? '' : u.origin === window.location.origin ? u.pathname + u.search : src;
  } catch { /* keep as is */ }
  return norm(src);
};

// The picture a click landed on (the image itself, or a card/icon wrapper that holds exactly one).
const imageOf = (el) => {
  if (!el) return null;
  if (el.tagName === 'IMG') return el;
  const imgs = el.querySelectorAll?.('img, svg image');
  return imgs?.length === 1 ? imgs[0] : null;
};

// What identifies the clicked thing: its text, or, for a picture, its address (falling back to its alt text).
export const clickedText = (el) => {
  const text = norm(el?.innerText ?? el?.textContent);
  if (text.length >= 2 && text.length <= 300) return text;
  const img = imageOf(el);
  return img ? srcKey(img) || norm(img.getAttribute('alt')) : '';
};

const SKIP = 'aside[aria-label="Section settings"], [data-editor-chrome]';

// The elements on the page (inside the section) that show this field's value: matching text, or pictures with this address/alt.
export function findOnPage(value, root) {
  const v = norm(value);
  if (v.length < 2 || !root) return [];
  const out = [];
  for (const el of root.querySelectorAll('img, *')) {
    if (el.closest(SKIP)) continue;
    if (el.tagName === 'IMG') {
      if (srcKey(el) === v || (v.length >= 8 && srcKey(el).endsWith(v)) || norm(el.getAttribute('alt')) === v) out.push(el.parentElement ?? el);
    } else if (!el.children.length && norm(el.textContent) === v) out.push(el);
    if (out.length >= 6) break;
  }
  return out;
}

let boxes = [];
let frame = 0;
const clearBoxes = () => {
  boxes.forEach((b) => b.box.remove());
  boxes = [];
  cancelAnimationFrame(frame);
  window.removeEventListener('scroll', place, true);
  window.removeEventListener('resize', place);
};
function place() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    boxes.forEach(({ el, box }) => {
      const r = el.getBoundingClientRect();
      Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    });
  });
}

/**
 * Outlines whatever on the page shows `field` (cleared with `unhighlight`): the elements that name its path (data-field),
 * else the elements that show its value.
 */
export function highlight(field) {
  clearBoxes();
  const root = document.querySelector('[data-selected]') ?? document.querySelector('footer');
  const path = field.closest?.('[data-path]')?.dataset.path;
  const byPath = field.closest?.('[data-items]') ? [] : elementsFor(path, root).filter((el) => el.getClientRects().length > 0);
  const els = byPath.length ? byPath : findOnPage(field.value, root);
  if (!els.length) return;
  boxes = els.map((el) => {
    const box = document.createElement('div');
    box.setAttribute('data-editor-chrome', '');
    box.style.cssText = 'position:fixed;z-index:9000;pointer-events:none;outline:1px dashed #2563eb;outline-offset:1px';
    document.body.appendChild(box);
    return { el, box };
  });
  const first = els[0].getBoundingClientRect();
  if (first.bottom < 120 || first.top > window.innerHeight - 40) els[0].scrollIntoView({ block: 'center', behavior: 'smooth' });
  place();
  window.addEventListener('scroll', place, true);
  window.addEventListener('resize', place);
}
export const unhighlight = clearBoxes;

const matches = (value, text) => {
  const v = norm(value);
  return v === text ? 2 : v && ((text.length >= 20 && v.includes(text)) || (v.length >= 8 && text.includes(v))) ? 1 : 0;
};

const fieldsIn = (root) => [...root.querySelectorAll('input[type="text"], input:not([type]), textarea')];

// The panel field (outside the "Manage items" lists when `outside`) that holds the clicked text.
export function findField(text, { outside = false } = {}) {
  const fields = fieldsIn(document.querySelector(PANEL) ?? document).filter((el) => !outside || !el.closest('[data-items]'));
  return fields.find((el) => matches(el.value, text) === 2) ?? fields.find((el) => matches(el.value, text) === 1) ?? null;
}

// Focuses that field. The panel may still be opening, so it looks a few times.
export function focusField(text, { tries = 8, outside = false } = {}) {
  let n = 0;
  const attempt = () => {
    const el = findField(text, { outside });
    if (el) {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
    } else if (++n < tries) setTimeout(attempt, 80);
  };
  setTimeout(attempt, 30);
}

/** Does any text in this entry's data match the clicked text? Returns 0 (no), 1 (contains) or 2 (same). */
export function entryMatch(data, text) {
  let best = 0;
  const walk = (v) => {
    if (typeof v === 'string') best = Math.max(best, matches(v, text));
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(data);
  return best;
}
