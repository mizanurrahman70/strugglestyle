'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ChipRail } from './ChipRail';
import { FlowChart } from './FlowChart';
import { StepNav } from './StepNav';
import { StepPanel } from './StepPanel';
import { detailClasses } from './detailClasses';
import { processClasses } from './classes';
import { centreScroll, clamp } from './utils';

// The interactive process: flow chart (desktop) and chip rail (phones) both drive one detail card.
export function ProcessWidget({ intro, steps, mode }) {
  const c = { ...processClasses(mode), ...detailClasses(mode) };
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [entering, setEntering] = useState(false);
  const rail = useRef(null);
  const motion = mode === 'page' ? 'full' : 'full';

  const go = (i, focus = false) => {
    const next = clamp(i, steps.length);
    if (next !== current) setEntering(true);
    setCurrent(next);
    if (focus) requestAnimationFrame(() => document.getElementById(`po-t${next + 1}`)?.focus());
  };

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
    <div className={c.layout}>
      <div className={c.flowWrap}>
        <FlowChart intro={intro} steps={steps} current={current} classes={c} onSelect={go} />
      </div>
      <div className={c.side}>
        <ChipRail intro={intro} steps={steps} current={current} classes={c} onSelect={go} railRef={rail} />
        <div className={`rv ${c.stage}`}>
          {steps.map((step, i) => (
            <StepPanel
              key={step.id}
              step={step}
              index={i}
              count={steps.length}
              active={i === current}
              entering={entering && !reduced}
              classes={c}
            />
          ))}
          <StepNav intro={intro} current={current} count={steps.length} classes={c} onGo={go} motion={motion} />
        </div>
      </div>
    </div>
  );
}
