'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { whenIntroOpen } from '@/utils/intro';
import { HeroDots } from './HeroDots';
import { HeroSlide } from './HeroSlide';
import { PlayPause } from './PlayPause';
import { heroClasses as c } from './classes';
import { HERO_INTERVAL_MS, HERO_SWAP_MS, wrapIndex } from './utils';

// Story slideshow (legacy index.html, "Hero slideshow"): a fixed order, each slide with its own title
// and text. Advances every 6 s, pauses while the pointer or keyboard focus is on the hero, has a
// user pause/play toggle (paused by default under reduced motion), and, while the zipper intro covers
// the page, waits until it has opened. The photo changes at once; the text fades out, swaps, fades in.
export function HeroSlideshow({ slides }) {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [shown, setShown] = useState(0); // the slide whose text is on screen (lags `current` by the fade)
  const [swapping, setSwapping] = useState(false);
  const [held, setHeld] = useState(false);
  const [userPaused, setUserPaused] = useState(null); // null = follow reduced motion
  const [started, setStarted] = useState(false);
  const swapTimer = useRef(null);
  const paused = userPaused ?? reduce;

  const show = useCallback(
    (index) => {
      const next = wrapIndex(index, slides.length);
      setCurrent(next);
      setSwapping(true);
      clearTimeout(swapTimer.current);
      swapTimer.current = setTimeout(
        () => {
          setShown(next);
          setSwapping(false);
        },
        reduce ? 0 : HERO_SWAP_MS,
      );
    },
    [slides.length, reduce],
  );

  useEffect(() => whenIntroOpen(() => setStarted(true)), []);
  useEffect(() => () => clearTimeout(swapTimer.current), []);

  useEffect(() => {
    if (!started || held || paused) return undefined;
    const timer = setTimeout(() => show(current + 1), HERO_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [started, held, paused, current, show]);

  const slide = slides[shown];
  return (
    <div
      className={c.card}
      id="hero"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {slides.map((s, i) => (
        <HeroSlide key={s.id} slide={s} active={i === current} first={i === 0} />
      ))}
      <div className={c.content} data-swap={swapping ? '' : undefined}>
        <div className={c.glass}>
          <h1 className={c.title} id="heroTitle">
            {slide.titleLines.map((line, i) => (
              <span key={i}>
                {i > 0 && <br className={c.titleBreak} />}
                {i > 0 ? ` ${line}` : line}
              </span>
            ))}
          </h1>
          <p className={c.text} id="heroText">
            {slide.text}
          </p>
        </div>
      </div>
      <div className={c.ctrl}>
        <HeroDots slides={slides} current={current} onGo={show} />
        <PlayPause paused={paused} onToggle={() => setUserPaused(!paused)} />
      </div>
    </div>
  );
}
