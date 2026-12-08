'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ENTER_MS, LEAVE_MS, slideDirection, wrapIndex } from './utils';

// Slider state, ported from the legacy two-slide script. `cur` follows the dots at once; `shown` is
// the panel actually on screen, which lags behind while the old one fades out (`leaving`) and then
// slides in (`entering`). With reduced motion, or when a click lands mid-transition, it switches
// immediately.
export function useFactorySlider(count, initial) {
  const [state, setState] = useState({ cur: initial, shown: initial, phase: 'idle', dir: 1 });
  const latest = useRef(state);
  const timer = useRef(0);
  const reduced = useReducedMotion();

  const update = useCallback((next) => {
    latest.current = next;
    setState(next);
  }, []);

  const go = useCallback(
    (i) => {
      const next = wrapIndex(i, count);
      const { cur, shown } = latest.current;
      if (next === cur) return;
      const dir = slideDirection(cur, next, count);
      clearTimeout(timer.current);
      if (reduced || shown !== cur) {
        update({ cur: next, shown: next, phase: 'idle', dir });
        return;
      }
      update({ cur: next, shown, phase: 'leaving', dir });
      timer.current = setTimeout(() => {
        update({ cur: next, shown: next, phase: 'entering', dir });
        timer.current = setTimeout(() => update({ ...latest.current, phase: 'idle' }), ENTER_MS);
      }, LEAVE_MS);
    },
    [count, reduced, update],
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  return { ...state, go };
}
