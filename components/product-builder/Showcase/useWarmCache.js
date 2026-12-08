'use client';

import { useEffect, useRef } from 'react';

// Fetch each of the given image URLs once, ahead of time, so the next click shows its look at once.
export function useWarmCache(urls) {
  const warmed = useRef(new Set());
  const key = urls.join('|');
  useEffect(() => {
    key.split('|').forEach((url) => {
      if (!url || warmed.current.has(url)) return;
      warmed.current.add(url);
      new Image().src = url;
    });
  }, [key]);
}
