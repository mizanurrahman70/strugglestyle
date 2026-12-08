// FactorySlider logic as pure functions (design D10), ported from the legacy slider script.

// Wrap an index into 0..count-1 (the slider loops).
export const wrapIndex = (i, count) => ((i % count) + count) % count;

// Slide direction: +1 moves forward (next), -1 back. Going from the last slide to the first counts
// as forward, and from the first to the last as back.
export function slideDirection(cur, next, count) {
  const forward = next > cur || (cur === count - 1 && next === 0);
  return forward && !(cur === 0 && next === count - 1) ? 1 : -1;
}

// Arrow keys page the slider; anything else is ignored.
export const keyStep = (key) => ({ ArrowLeft: -1, ArrowRight: 1 })[key] ?? 0;

// Horizontal travel (px) of the leaving and the entering slide.
export const SLIDE_SHIFT = 28;
export const LEAVE_MS = 250;
export const ENTER_MS = 520;
