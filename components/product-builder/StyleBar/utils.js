// Style bar helpers (design D10), ported from the legacy denim script.

// Legacy placeholder: the real styles are repeated so the bar can be judged with many styles. Set to 1 to show each once.
export const STYLE_REPEAT = 4;

export const tabsOf = (styles, repeat = STYLE_REPEAT) =>
  Array.from({ length: styles.length * repeat }, (_, i) => styles[i % styles.length]);

// The tab a URL hash such as "#skirt" selects: the first tab of that style, or the first tab.
export const tabForHash = (styles, hash) =>
  Math.max(
    0,
    styles.findIndex((s) => s.id === hash.replace(/^#/, '')),
  );

// Arrow keys move between tabs (radio group, wrapping); Home and End jump to the ends. Null for any other key.
export function tabAfterKey(key, current, count) {
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  if (key === 'ArrowRight') return (current + 1) % count;
  if (key === 'ArrowLeft') return (current - 1 + count) % count;
  return null;
}
