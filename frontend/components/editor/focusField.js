const norm = (t) => (t ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
const PANEL = 'aside[aria-label="Section settings"]';

export const clickedText = (el) => {
  const text = norm(el?.innerText ?? el?.textContent);
  return text.length >= 2 && text.length <= 300 ? text : '';
};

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
