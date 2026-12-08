'use client';

import { useEffect, useRef } from 'react';

// Calls `callback` every `delay` ms; pass `delay = null` to pause. The latest callback is always
// used, so the timer doesn't restart when the callback changes.
export function useInterval(callback, delay) {
  const saved = useRef(callback);

  useEffect(() => {
    saved.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null || delay === undefined) return undefined;
    const id = setInterval(() => saved.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}
