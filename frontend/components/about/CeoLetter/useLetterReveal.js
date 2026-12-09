'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { REVEAL_WAIT, revealAction } from './utils';

const subscribeNever = () => () => {};

// Drives the paragraph-by-paragraph reveal. `ready` is false on the server and during hydration, then true once the script runs (until then every
// paragraph is shown, so the letter reads fine without JavaScript); `count` is how many of the
// `total` later paragraphs are revealed. Scroll position is read from the DOM: each paragraph's
// previous sibling is what the reader has to scroll past.
export function useLetterReveal(total) {
  const ready = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const [count, setCount] = useState(0);
  const items = useRef([]);
  const latest = useRef(0);
  const wait = useRef(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let timer = 0;
    const bottomOf = (i) => items.current[i]?.previousElementSibling?.getBoundingClientRect().bottom ?? 0;
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > lastY.current;
      lastY.current = y;
      if (wait.current) return;
      const n = latest.current;
      const action = revealAction({
        down,
        scrollY: y,
        viewH: window.innerHeight,
        hasHidden: n < total,
        hasShown: n > 0,
        nextBottom: bottomOf(n),
        lastBottom: bottomOf(n - 1),
      });
      if (!action) return;
      latest.current = n + (action === 'show' ? 1 : -1);
      setCount(latest.current);
      wait.current = true;
      timer = setTimeout(() => (wait.current = false), REVEAL_WAIT);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
    };
  }, [total]);

  return { ready, count, items };
}
