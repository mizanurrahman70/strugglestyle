// CEO letter reveal logic as a pure function (design D10), ported from the legacy `ceoNext`.
// Scrolling down shows the next hidden paragraph once the reader has scrolled past the visible text
// (and is at least 200px down); scrolling up hides the last shown one again.

// Pause between reveals, in ms.
export const REVEAL_WAIT = 500;

// Returns 'show', 'hide' or null. `nextBottom` / `lastBottom` are the viewport-relative bottoms of the
// element before the next hidden paragraph and before the last shown one.
export function revealAction({ down, scrollY, viewH, hasHidden, hasShown, nextBottom, lastBottom }) {
  if (down && hasHidden) {
    if (scrollY < 200 || nextBottom > viewH * 0.35) return null;
    return 'show';
  }
  if (!down && hasShown) {
    if (lastBottom < viewH * 0.6) return null;
    return 'hide';
  }
  return null;
}
