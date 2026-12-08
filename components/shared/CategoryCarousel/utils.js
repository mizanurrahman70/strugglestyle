// Carousel maths as pure functions (design D10), ported from the legacy script in legacy/products.html
// ("Category carousel: an endless loop").

// The carousel starts with the 3rd category (Sweater) in the middle.
export const START_INDEX = 2;

// Offset of card `i` from the centre card `cur`, wrapped so the same number of cards sit on each side.
export function slotOf(i, cur, count) {
  const half = Math.floor(count / 2);
  let x = (i - cur) % count;
  if (x > half) x -= count;
  if (x < -half) x += count;
  return x;
}

// How many cards fit across: 5 on desktop, 3 on tablets, 1 on phones.
export const visibleCount = (width) => (width >= 860 ? 5 : width >= 520 ? 3 : 1);

// Card width so `count` cards fill the track. On short screens (several cards visible) it shrinks
// so the heading, cards and arrows all fit the first screen; `used` is the height of everything else.
export function cardWidth({ width, gap, count, innerHeight, used }) {
  const cw = (width - (count - 1) * gap) / count;
  return count > 1 ? Math.max(110, Math.min(cw, (innerHeight - used) / 1.66)) : cw;
}

// Height taken by the heading, arrows and the fixed paddings around the cards (legacy constants).
export const usedHeight = ({ headHeight, navHeight, headMargin, navMargin }) =>
  headHeight + navHeight + 130 + 90 + 84 + 40 + headMargin + navMargin;

export const stepIndex = (cur, delta, count) => (cur + delta + count) % count;

// A drag or swipe of more than 40px steps one card: left moves forward.
export const swipeStep = (dx) => (Math.abs(dx) > 40 ? (dx < 0 ? 1 : -1) : 0);

// Clip loading timings (legacy js/clip-loader.js).
export const CLIP_MAX_WAIT = 8000; // give up on a clip after this long
export const CLIP_GRACE = 1200; // after loadeddata, wait this long for canplaythrough
