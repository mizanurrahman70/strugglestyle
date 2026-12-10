// Matching field paths to page elements. No React here, so it can be tested on its own (fieldPaths.test.mjs).

/** The list item a path belongs to: `collections[0].garments[1].moq` -> `collections[0].garments[1]` ('' for none). */
export const itemOf = (path) => {
  const end = path.lastIndexOf(']');
  return end < 0 ? '' : path.slice(0, end + 1);
};

/** The page elements that show the field at `path`, or another field of the same list item. Empty when none. */
export function elementsFor(path, root) {
  if (!path || !root) return [];
  const item = itemOf(path);
  return [...root.querySelectorAll('[data-field]')].filter((el) => {
    const field = el.dataset.field;
    if (field === path) return true;
    return item !== '' && itemOf(field) === item;
  });
}
