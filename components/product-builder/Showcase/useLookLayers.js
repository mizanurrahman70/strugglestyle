'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/utils/motion';

// The avatar keeps two image layers (design D8/D10). A new look loads into the hidden one and is brought in only
// once it has loaded, so the old look stays on screen meanwhile: a turn (garment change), a drape (fabric or
// colour change) or a plain fade. The layers are driven through refs and classes `on`, `enter` and `drape`,
// like the legacy script, so React never re-renders them. Returns the two refs to put on the <img> elements.
export function useLookLayers({ url, alt, mode }) {
  const first = useRef(null);
  const second = useRef(null);
  const layers = useRef(null); // [visible, hidden]
  const token = useRef(0);

  useEffect(() => {
    layers.current ??= [first.current, second.current];
    const [cur, next] = layers.current;
    const t = ++token.current;
    if (cur.getAttribute('src') === url) return;
    next.classList.remove('on', 'enter', 'drape');
    cur.classList.remove('drape');
    next.onload = () => {
      if (t !== token.current) return;
      next.alt = alt;
      cur.alt = '';
      layers.current = [next, cur];
      if (mode === 'drape' && !prefersReducedMotion()) {
        next.classList.add('drape', 'on');
        // animationend can be skipped (background tab), so a timer backs it up
        const done = () => {
          clearTimeout(timer);
          next.classList.remove('drape');
          if (layers.current[1] === cur) cur.classList.remove('on');
        };
        const timer = setTimeout(done, 1000);
        next.addEventListener('animationend', done, { once: true });
        return;
      }
      if (mode === 'turn' && !prefersReducedMotion()) {
        next.classList.add('enter');
        void next.offsetWidth;
        next.classList.remove('enter');
      }
      next.classList.add('on');
      cur.classList.remove('on');
    };
    next.src = url;
  }, [url, alt, mode]);

  return { first, second };
}
