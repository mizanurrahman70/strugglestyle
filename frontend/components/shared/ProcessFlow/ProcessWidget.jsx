'use client';

import { useEffect, useRef, useState } from 'react';
import { announceSelect, useEditorOpen } from '@/components/editor/sync';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ChipRail } from './ChipRail';
import { FlowChart } from './FlowChart';
import { StepNav } from './StepNav';
import { StepPanel } from './StepPanel';
import { centreScroll, clamp } from './utils';
import { pick } from '@/utils/pick';

// The interactive process: flow chart (desktop) and chip rail (phones) both drive one detail card.
export function ProcessWidget({ intro, steps, mode }) {
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [entering, setEntering] = useState(false);
  const rail = useRef(null);

  const go = (i, focus = false) => {
    const next = clamp(i, steps.length);
    if (next !== current) setEntering(true);
    setCurrent(next);
    if (next !== current) announceSelect(root, 'processSteps', { slug: steps[next]?.slug });
    if (focus) requestAnimationFrame(() => document.getElementById(`po-t${next + 1}`)?.focus());
  };

  // In the page editor, choosing a step in the side panel shows it, and choosing one here opens it in the panel.
  const root = useRef(null);
  useEditorOpen(root, 'processSteps', ({ slug }) => {
    const i = steps.findIndex((st) => st.slug === slug);
    if (i >= 0 && i !== current) {
      setEntering(true);
      setCurrent(i);
    }
  });

  // Keep the active chip visible in the swipeable rail, without scrolling the page.
  useEffect(() => {
    const el = rail.current;
    const tab = document.getElementById(`po-t${current + 1}`)?.parentElement;
    if (!el || !tab || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({
      left: centreScroll(tab.offsetLeft, tab.offsetWidth, el.clientWidth),
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [current, reduced]);

  return (
    <div
      ref={root}
      className={pick(mode, {
        page: 'grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start gap-12 lt-1100:grid-cols-[minmax(0,1fr)] lt-1100:gap-10 gt-1100:items-stretch desk-tall:min-h-0 desk-tall:flex-1 desk-tall:grid-rows-[minmax(0,1fr)] desk-tall:items-stretch desk-tall:gap-7',
        home: 'grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start gap-12 lt-1100:grid-cols-[minmax(0,1fr)] lt-1100:gap-10',
      })}
    >
      <div
        data-editor-live
        className={pick(mode, {
          page: 'rv lt-760:hidden gt-1100:flex desk-tall:h-full desk-tall:min-h-0 desk-tall:overflow-auto',
          home: 'rv lt-760:hidden',
        })}
      >
        <FlowChart intro={intro} steps={steps} current={current} mode={mode} onSelect={go} />
      </div>
      <div
        className={pick(mode, {
          page: 'sticky top-[108px] lt-1100:static desk-tall:flex desk-tall:min-h-0 desk-taller:block desk-taller:self-start',
          home: 'sticky top-[108px] lt-1100:static',
        })}
      >
        <ChipRail intro={intro} steps={steps} current={current} mode={mode} onSelect={go} railRef={rail} />
        <div
          className={`rv ${pick(mode, { page: 'relative overflow-hidden rounded-big border border-border bg-soft desk-tall:flex desk-tall:min-h-0 desk-tall:flex-1 desk-tall:flex-col desk-taller:block desk-taller:flex-none', home: 'relative overflow-hidden rounded-big border border-border bg-soft' })}`}
        >
          {steps.map((step, i) => (
            <StepPanel
              key={step.id}
              step={step}
              index={i}
              count={steps.length}
              active={i === current}
              entering={entering && !reduced}
              mode={mode}
            />
          ))}
          <StepNav intro={intro} current={current} count={steps.length} mode={mode} onGo={go} />
        </div>
      </div>
    </div>
  );
}
