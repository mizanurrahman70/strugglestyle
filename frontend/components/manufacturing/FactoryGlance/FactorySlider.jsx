'use client';

import { useRef } from 'react';
import { ArrowLeftIcon } from '@/components/ui/icons/ArrowLeftIcon';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { cn } from '@/utils/cn';
import { announceSelect, useEditorOpen } from '@/components/editor/sync';
import { FactoryPanel } from './FactoryPanel';
import { SliderDots } from './SliderDots';
import { keyStep } from './utils';
import { useFactorySlider } from './useFactorySlider';
import { useStageHeight } from './useStageHeight';

const iconProps = { strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round' };

// The two-slide factory carousel: arrows either side, a dot pager below, no autoplay. Left/Right
// keys page it while focus is inside. It opens on the last factory, as legacy does.
export function FactorySlider({ factories, label }) {
  const slidesRef = useRef(null);
  const { cur, shown, phase, dir, go } = useFactorySlider(factories.length, factories.length - 1);
  useStageHeight(slidesRef);

  // In the page editor, opening a factory in the side panel shows it; paging here opens it in the panel.
  const root = useRef(null);
  useEditorOpen(root, 'factories', ({ index }) => index < factories.length && go(index));
  const page = (i) => {
    go(i);
    announceSelect(root, 'factories', { index: ((i % factories.length) + factories.length) % factories.length });
  };

  const onKeyDown = (e) => {
    const step = keyStep(e.key);
    if (!step) return;
    e.preventDefault();
    page(cur + step);
  };

  return (
    <div
      className={
        "grid grid-cols-[48px_minmax(0,1fr)_48px] gap-x-7 [grid-template-areas:'prev_slides_next'_'._dots_.'] phone:gap-x-3 phone:[grid-template-areas:'slides_slides_slides'_'prev_dots_next']"
      }
      ref={root}
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      <button
        type="button"
        className={cn(
          'grid size-12 place-items-center self-center rounded-full border-0 bg-green-100 text-green-800 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 phone:mt-8 [&_svg]:size-5',
          '[grid-area:prev]',
        )}
        data-editor-live
        aria-label="Previous factory"
        onClick={() => page(cur - 1)}
      >
        <ArrowLeftIcon {...iconProps} />
      </button>
      <div className="rv [grid-area:slides]" ref={slidesRef} aria-live="polite">
        {factories.map((f, i) => (
          <FactoryPanel
            key={f.id}
            factory={f}
            index={i}
            count={factories.length}
            hidden={i !== shown}
            phase={i === shown && phase !== 'idle' ? phase : undefined}
            dir={dir}
          />
        ))}
      </div>
      <button
        type="button"
        className={cn(
          'grid size-12 place-items-center self-center rounded-full border-0 bg-green-100 text-green-800 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 phone:mt-8 [&_svg]:size-5',
          '[grid-area:next]',
        )}
        data-editor-live
        aria-label="Next factory"
        onClick={() => page(cur + 1)}
      >
        <ArrowRightIcon {...iconProps} />
      </button>
      <SliderDots factories={factories} current={cur} onSelect={page} />
    </div>
  );
}
