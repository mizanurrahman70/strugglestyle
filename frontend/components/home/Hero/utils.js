// Hero slideshow timing and index maths (legacy index.html: show(), schedule()).
export const HERO_INTERVAL_MS = 6000;
export const HERO_SWAP_MS = 450;

// Wraps in both directions, like `(i + slides.length) % slides.length`.
export const wrapIndex = (i, count) => ((i % count) + count) % count;

// Pause label pair used by the play/pause button.
export const pauseLabel = (paused) => (paused ? 'Play slideshow' : 'Pause slideshow');
