'use client';

import { useEffect, useRef, useState } from 'react';
import { easeOutCubic, prefersReducedMotion } from '@/utils/motion';

const DURATION = 1400;

// A whole number that counts up from 0 once it is 60% in view (legacy [data-count]): 1.4 s, ease-out
// cubic, and no animation with reduced motion (it jumps straight to the final value).
export function CountUp({ value }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const duration = prefersReducedMotion() ? 0 : DURATION;
        const t0 = performance.now();
        const step = (t) => {
          const p = duration ? Math.min(1, (t - t0) / duration) : 1;
          setShown(Math.round(value * easeOutCubic(p)));
          if (p < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{shown}</span>;
}
