'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { KIT_KEY, parseKit } from './utils';

// The swatch kit, persisted in localStorage `ss-kit` (legacy key). Read through useSyncExternalStore so
// the server render and hydration see an empty kit and the saved one appears right after, with no
// effect-driven state. `latest` also keeps the kit when localStorage is unavailable (private mode).
const listeners = new Set();
let latest = null;

const read = () => {
  try {
    return latest ?? window.localStorage.getItem(KIT_KEY);
  } catch {
    return latest;
  }
};
const subscribe = (callback) => {
  listeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
};

export function useKit(swatches) {
  const raw = useSyncExternalStore(subscribe, read, () => null);
  const kit = useMemo(() => parseKit(raw, swatches), [raw, swatches]);
  const setKit = useCallback((next) => {
    latest = JSON.stringify(next);
    try {
      window.localStorage.setItem(KIT_KEY, latest);
    } catch {
      /* storage unavailable: the in-memory copy still works for this visit */
    }
    listeners.forEach((l) => l());
  }, []);
  return [kit, setKit];
}
