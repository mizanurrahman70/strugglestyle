'use client';

import { useRef } from 'react';
import { ArrowLeftIcon } from '@/components/ui/icons/ArrowLeftIcon';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { cn } from '@/utils/cn';
import { FactoryPanel } from './FactoryPanel';
import { SliderDots } from './SliderDots';
import { glanceClasses as c } from './classes';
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

  const onKeyDown = (e) => {
    const step = keyStep(e.key);
    if (!step) return;
    e.preventDefault();
    go(cur + step);
  };

  return (
    <div className={c.stage} aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown}>
      <button type="button" className={cn(c.arrow, c.prev)} aria-label="Previous factory" onClick={() => go(cur - 1)}>
        <ArrowLeftIcon {...iconProps} />
      </button>
      <div className={c.slides} ref={slidesRef} aria-live="polite">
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
      <button type="button" className={cn(c.arrow, c.next)} aria-label="Next factory" onClick={() => go(cur + 1)}>
        <ArrowRightIcon {...iconProps} />
      </button>
      <SliderDots factories={factories} current={cur} onSelect={go} />
    </div>
  );
}
