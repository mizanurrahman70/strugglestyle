'use client';

import { useEffect, useRef, useState } from 'react';
import { announceSelect, useEditorOpen } from '@/components/editor/sync';
import { ArrowLeftIcon } from '@/components/ui/icons/ArrowLeftIcon';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { InLookPanel } from './InLookPanel';
import { LookCard } from './LookCard';
import { useLookRing } from './useLookRing';
import { counterParts } from './utils';

// The 360° stage: the ring of looks (drag, swipe, arrows, click), the outlined category word, the counter
// and the side panel. Everything that moves lives in useLookRing.
export function LookRing({ looks, ring, panel }) {
  const count = looks.length;
  const { ringRef, spinRef, itemRefs, front, go, selectLook, ringProps } = useLookRing(count);
  const root = useRef(null);
  // Editor only: a look opened in the side panel turns to the middle; the arrows and a click on a side look
  // open that look in the panel. Nothing listens on the public site.
  useEditorOpen(root, 'looks', ({ slug }) => {
    const index = looks.findIndex((l) => l.id === slug);
    if (index >= 0) selectLook(index);
  });
  const step = (direction) => {
    go(direction);
    announceSelect(root, 'looks', { slug: looks[(front - direction + count) % count].id });
  };
  const pick = (index) => {
    selectLook(index);
    announceSelect(root, 'looks', { slug: looks[index].id });
  };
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
    <div ref={root} className="grid h-[680px] rv grid-cols-[minmax(0,1fr)_clamp(380px,26vw,460px)] border-y border-border bg-[radial-gradient(80%_80%_at_50%_30%,#FFFFFF_0%,#F5F1E9_60%,#EAE3D6_100%)] lt-1180:h-auto lt-1180:grid-cols-1 gt-1180:h-[max(500px,calc(100svh-84px))] gt-1180:max-h-[1100px]">
      <div className="relative isolate z-0 overflow-hidden [--cx:50%] lt-1180:h-[540px] gt-1180:[--lw:clamp(140px,calc((100svh-84px)*.27),340px)]">
        <div
          className={`${'pointer-events-none absolute inset-x-0 top-[46%] z-0 [transform:translateY(-50%)] text-center font-head text-[clamp(90px,12vw,190px)] leading-[1] font-black tracking-[-.04em] whitespace-nowrap text-transparent [-webkit-text-stroke:1.5px_rgba(43,36,28,.13)] [transition:opacity_.4s]'} ${swapping ? 'opacity-0' : ''}`}
          aria-hidden="true"
        >
          {word}
        </div>
        <div
          className="absolute inset-0 cursor-grab touch-pan-y outline-none select-none data-[dragging=true]:cursor-grabbing phone:h-[500px]"
          ref={ringRef}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Lookbook"
          {...ringProps}
        >
          <div
            className={
              "absolute bottom-[6%] left-[var(--cx)] z-[1] aspect-[1/.22] w-[96%] [transform:translateX(-50%)] rounded-[50%] bg-[radial-gradient(closest-side,#FFFFFF_0%,#F2EDE3_70%,#E6DDCC_100%)] shadow-[0_30px_60px_-20px_rgba(43,36,28,.25),inset_0_-10px_30px_rgba(43,36,28,.08)] before:absolute before:inset-[12%] before:rounded-[50%] before:border before:border-dashed before:border-[rgba(43,36,28,.16)] before:content-[''] after:absolute after:inset-[30%] after:rounded-[50%] after:border after:border-solid after:border-[rgba(43,36,28,.08)] after:content-['']"
            }
            aria-hidden="true"
          >
            <i
              className="absolute inset-0 rounded-[50%] bg-[conic-gradient(from_var(--spin,0deg),transparent_0_20deg,rgba(140,107,39,.10)_30deg,transparent_60deg_200deg,rgba(140,107,39,.07)_210deg,transparent_240deg)]"
              ref={spinRef}
            />
          </div>
          {looks.map((item, index) => (
            <LookCard
              key={item.id}
              look={item}
              front={index === front}
              cardRef={(el) => {
                itemRefs.current[index] = el;
              }}
              onSelect={() => pick(index)}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-5 z-[300]">
          <div
            className={`${'pr-7 pl-[max(28px,calc((100vw_-_var(--max))_/_2_+_32px))]'} ${'flex items-center justify-between'}`}
          >
            <span className="flex items-center gap-[10px] text-[13px] font-semibold text-muted">
              <i className="grid size-10 [animation:nudge_2.4s_ease-in-out_infinite] place-items-center rounded-full border border-border bg-white [&_svg]:size-[18px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4" />
                </svg>
              </i>
              {ring.dragHint}
            </span>
            <div className="flex items-center gap-[10px]">
              <span className="mr-[6px] font-head text-[15px] font-semibold text-muted [font-variant-numeric:tabular-nums] [&_b]:text-text">
                <b>{current}</b> / {total}
              </span>
              <button
                type="button"
                className="grid size-[50px] place-items-center rounded-full border-0 bg-green-100 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white [&_svg]:size-[18px]"
                aria-label={ring.prev}
                data-editor-live
                onClick={() => step(1)}
              >
                <ArrowLeftIcon strokeWidth="2" />
              </button>
              <button
                type="button"
                className="grid size-[50px] place-items-center rounded-full border-0 bg-green-100 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white [&_svg]:size-[18px]"
                aria-label={ring.next}
                data-editor-live
                onClick={() => step(-1)}
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
      <InLookPanel look={look} index={front} count={count} panel={panel} />
    </div>
  );
}
