'use client';

import { useLayoutEffect } from 'react';

// Holds the slide area at the height of its tallest panel so the arrows and dots never move
// (legacy `fit`). Every panel is briefly un-hidden to measure it. These are plain style writes on a
// node React gives no `style`, and the `hidden` flags are put straight back, so nothing re-renders.
export function useStageHeight(slidesRef) {
  useLayoutEffect(() => {
    const slides = slidesRef.current;
    if (!slides) return undefined;
    const fit = () => {
      slides.style.minHeight = '';
      let max = 0;
      for (const panel of slides.children) {
        const wasHidden = panel.hidden;
        panel.hidden = false;
        max = Math.max(max, panel.offsetHeight);
        panel.hidden = wasHidden;
      }
      slides.style.minHeight = `${max}px`;
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    document.fonts?.ready.then(fit);
    return () => {
      window.removeEventListener('resize', fit);
      window.removeEventListener('load', fit);
    };
  }, [slidesRef]);
}
