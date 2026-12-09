// Bridge to the intro preloader (public/scripts/intro.js, loaded before first paint on the home page).
// Client components call this to keep the zipper closed until something is ready (legacy:
// ssPreloader.hold(promise), used by the category carousel's clip). It never waits past the script's
// own 8 s limit, and is a no-op on every page where the intro doesn't run.
export function holdIntro(promise) {
  if (typeof window === 'undefined') return;
  window.ssPreloader?.hold(promise);
}

// Runs `callback` once the intro has opened (immediately if it isn't showing). Legacy: the
// `ss:revealed` event, plus the `ss-intro` class on <html> while the intro is up.
export function whenIntroOpen(callback) {
  if (typeof document === 'undefined') return () => {};
  if (!document.documentElement.classList.contains('ss-intro')) {
    callback();
    return () => {};
  }
  const handler = () => callback();
  window.addEventListener('ss:revealed', handler, { once: true });
  return () => window.removeEventListener('ss:revealed', handler);
}
