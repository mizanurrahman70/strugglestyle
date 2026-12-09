// BrandReach logic as pure functions (design D10), ported from the legacy filter scripts.

// Pill click: choosing the active market again (other than "All") resets to "all".
export const nextFilter = (current, clicked) => (current === clicked && clicked !== 'all' ? 'all' : clicked);

// Rows for the Home "Trusted by brands" marquee: the full list, then the same list reversed for
// the second row. Each row loops through one hidden copy that keeps its alt text (legacy).
export function homeRows(brands) {
  const item = (b) => ({ key: b.id, market: b.market, logo: b.logo });
  return [
    { items: brands.map(item), reversed: false, visibleRepeat: false, hiddenCopies: 1, hiddenAlt: true },
    { items: [...brands].reverse().map(item), reversed: true, visibleRepeat: false, hiddenCopies: 1, hiddenAlt: true },
  ];
}

// Rows for the Manufacturing "Our partners" marquee: two different lists, the second scrolling the
// other way. Copies for screen readers carry empty alt text (legacy).
export function partnerRows(rows) {
  return rows.map((row, i) => ({
    items: row.items.map((p, k) => ({ key: `${i}-${k}`, market: p.country, logo: p.logo })),
    reversed: i === 1,
    visibleRepeat: row.visibleRepeat,
    hiddenCopies: row.hiddenCopies,
    hiddenAlt: false,
  }));
}

// Apply a filter to the server-rendered marquee. Marks which logos match and reports how many
// matching logos are on screen (not in the reversed row or a hidden copy). These are plain DOM
// writes on nodes React never re-renders, so they are safe.
export function applyFilter(root, market) {
  root.toggleAttribute('data-filtered', market !== 'all');
  let shown = 0;
  root.querySelectorAll('[data-m]').forEach((el) => {
    const on = el.dataset.m === market;
    el.toggleAttribute('data-match', on);
    if (on && !el.closest('[data-rev],[aria-hidden]')) shown++;
  });
  return shown;
}
