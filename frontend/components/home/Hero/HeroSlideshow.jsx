'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { whenIntroOpen } from '@/utils/intro';
import { announceSelect, useEditorOpen } from '@/components/editor/sync';
import { HeroDots } from './HeroDots';
import { HeroSlide } from './HeroSlide';
import { PlayPause } from './PlayPause';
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

  // In the page editor: opening a slide in the side panel shows it (and stops the autoplay); choosing a slide
  // with the dots tells the panel.
  const root = useRef(null);
  useEditorOpen(root, 'slides', ({ index }) => {
    if (index >= slides.length || index === current) return;
    setUserPaused(true);
    show(index);
  });
  const choose = (i) => {
    show(i);
    announceSelect(root, 'slides', { index: wrapIndex(i, slides.length) });
  };

  useEffect(() => {
    if (!started || held || paused) return undefined;
    const timer = setTimeout(() => show(current + 1), HERO_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [started, held, paused, current, show]);

  const slide = slides[shown];
  return (
    <div
      className="relative h-auto min-h-[max(620px,100svh)] w-full overflow-hidden bg-[#1a1a1a] text-white phone:min-h-[100svh]"
      id="hero"
      ref={root}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      {slides.map((s, i) => (
        <HeroSlide key={s.id} slide={s} active={i === current} first={i === 0} load={i === 0 || started} />
      ))}
      <div
        className="group/content relative z-[2] flex min-h-[max(620px,100svh)] flex-col items-center justify-center px-[var(--edge)] pt-24 pb-24 text-center lt-960:pt-[84px] phone:min-h-[100svh] phone:px-4 phone:pt-[100px] phone:pb-[112px]"
        data-swap={swapping ? '' : undefined}
      >
        <div className="box-border flex max-w-full flex-col items-center gap-4 rounded-[28px] bg-[rgba(255,255,255,.08)] px-12 py-10 backdrop-blur-[1px] phone:rounded-[22px] phone:px-[22px] phone:py-7">
          <h1
            className="text-[clamp(34px,min(4.6vw,8vh),72px)] leading-[1.12] font-medium tracking-[-.015em] text-balance [overflow-wrap:break-word] text-white [text-shadow:0_1px_3px_rgba(0,0,0,.6),0_3px_16px_rgba(0,0,0,.5),0_8px_40px_rgba(0,0,0,.4)] [transition:opacity_.45s_ease,transform_.45s_ease] group-data-[swap]/content:[transform:translateY(8px)] group-data-[swap]/content:opacity-0 phone:text-[clamp(29px,8.6vw,40px)] phone:leading-[1.1]"
            id="heroTitle"
          >
            {slide.titleLines.map((line, i) => (
              <span key={i}>
                {i > 0 && <br className="phone:hidden" />}
                {i > 0 ? ` ${line}` : line}
              </span>
            ))}
          </h1>
          <p
            className="mx-auto max-w-[720px] text-[clamp(16px,1.3vw,19px)] font-normal text-pretty text-white [text-shadow:0_1px_3px_rgba(0,0,0,.75),0_2px_12px_rgba(0,0,0,.6),0_4px_28px_rgba(0,0,0,.45)] [transition:opacity_.45s_ease,transform_.45s_ease] group-data-[swap]/content:[transform:translateY(8px)] group-data-[swap]/content:opacity-0"
            id="heroText"
          >
            {slide.text}
          </p>
        </div>
      </div>
      <div data-editor-live className="absolute bottom-9 left-1/2 z-[3] flex [transform:translateX(-50%)] items-center gap-3 phone:bottom-6">
        <HeroDots slides={slides} current={current} onGo={choose} />
        <PlayPause paused={paused} onToggle={() => setUserPaused(!paused)} />
      </div>
    </div>
  );
}
