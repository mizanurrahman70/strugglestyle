'use client';

import { useEffect, useState } from 'react';
import { ArrowLeftIcon } from '@/components/ui/icons/ArrowLeftIcon';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { InLookPanel } from './InLookPanel';
import { LookCard } from './LookCard';
import { lookbookClasses as c } from './classes';
import { useLookRing } from './useLookRing';
import { counterParts } from './utils';

// The 360° stage: the ring of looks (drag, swipe, arrows, click), the outlined category word, the counter
// and the side panel. Everything that moves lives in useLookRing.
export function LookRing({ looks }) {
  const count = looks.length;
  const { ringRef, spinRef, itemRefs, front, go, selectLook, ringProps } = useLookRing(count);
  const look = looks[front];
  const [word, setWord] = useState(looks[0].category);
  const swapping = word !== look.category;

  // The word fades out while it differs from the front look's category, then changes after 220 ms (legacy: .swap).
  useEffect(() => {
    if (word === look.category) return undefined;
    const timer = setTimeout(() => setWord(look.category), 220);
    return () => clearTimeout(timer);
  }, [word, look.category]);

  const [current, total] = counterParts(front, count);
  return (
    <div className={c.stage}>
      <div className={c.left}>
        <div className={`${c.word} ${swapping ? c.wordSwap : ''}`} aria-hidden="true">
          {word}
        </div>
        <div
          className={c.ring}
          ref={ringRef}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Lookbook"
          {...ringProps}
        >
          <div className={c.platform} aria-hidden="true">
            <i className={c.spin} ref={spinRef} />
          </div>
          {looks.map((item, index) => (
            <LookCard
              key={item.id}
              look={item}
              front={index === front}
              cardRef={(el) => {
                itemRefs.current[index] = el;
              }}
              onSelect={() => selectLook(index)}
            />
          ))}
        </div>
        <div className={c.ui}>
          <div className={`${c.pad} ${c.uiRow}`}>
            <span className={c.hint}>
              <i className={c.hintIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4" />
                </svg>
              </i>
              Drag to rotate
            </span>
            <div className={c.nav}>
              <span className={c.count}>
                <b>{current}</b> / {total}
              </span>
              <button type="button" className={c.navButton} aria-label="Previous look" onClick={() => go(1)}>
                <ArrowLeftIcon strokeWidth="2" />
              </button>
              <button type="button" className={c.navButton} aria-label="Next look" onClick={() => go(-1)}>
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
      <InLookPanel look={look} index={front} count={count} />
    </div>
  );
}
