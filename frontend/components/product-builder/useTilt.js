'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/utils/motion';

// The showcase scene and the recommendation cards lean toward the pointer (legacy `tilt`). `el` listens,
// `target` gets --rx/--ry, and `el` is marked data-tilting while the pointer moves so the transition tightens.
// Only on hover devices without reduced motion. `paused` (the look is zoomed) clears the lean and stops it.
export function useTilt({ elRef, targetRef, degrees, paused = false }) {
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) return;
    delete elRef.current?.dataset.tilting;
    ['--rx', '--ry'].forEach((v) => targetRef.current?.style.removeProperty(v));
  }, [paused, elRef, targetRef]);

  useEffect(() => {
    const el = elRef.current;
    const target = targetRef.current;
    if (!el || !target || !matchMedia('(hover: hover)').matches || prefersReducedMotion()) return undefined;
    const onMove = (e) => {
      if (pausedRef.current) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.dataset.tilting = 'true';
      target.style.setProperty('--rx', `${(0.5 - y) * degrees}deg`);
      target.style.setProperty('--ry', `${(x - 0.5) * degrees}deg`);
    };
    const onLeave = () => {
      delete el.dataset.tilting;
      ['--rx', '--ry'].forEach((v) => target.style.removeProperty(v));
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [elRef, targetRef, degrees]);
}
