'use client';

import { useSyncExternalStore } from 'react';
import { REDUCED_MOTION_QUERY } from '@/utils/motion';

function subscribe(onChange) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

const getSnapshot = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getServerSnapshot = () => false;

// True when the visitor prefers reduced motion; follows changes live.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
