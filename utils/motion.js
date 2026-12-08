// Reduced-motion check shared by the hero, carousels, count-ups and reveal (legacy:
// `matchMedia('(prefers-reduced-motion: reduce)').matches`). Safe to call during server rendering.
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

// Legacy count-up easing: ease-out cubic, 1 - (1 - p)^3.
export function easeOutCubic(p) {
  return 1 - Math.pow(1 - p, 3);
}
