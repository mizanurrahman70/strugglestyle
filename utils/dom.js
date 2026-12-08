// Small DOM helpers for client components (only call from effects and event handlers).

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

// Read a CSS custom property from an element as a number (legacy: parseFloat(getComputedStyle(el)
// .getPropertyValue('--gap')) || fallback).
export function cssNumber(el, name, fallback = 0) {
  if (!el) return fallback;
  const v = parseFloat(getComputedStyle(el).getPropertyValue(name));
  return Number.isFinite(v) ? v : fallback;
}

// Scroll an element into view, smooth unless the visitor prefers reduced motion.
export function scrollIntoViewRespectingMotion(el, reduced, block = 'start') {
  el?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block });
}
