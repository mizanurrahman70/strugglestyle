'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ShieldCheckIcon } from '@/components/ui/icons/ShieldCheckIcon';
import { FactoryIcon } from '@/components/ui/icons/FactoryIcon';
import { PencilRulerIcon } from '@/components/ui/icons/PencilRulerIcon';
import { FlowLane } from './FlowLane';
import { FlowLines } from './FlowLines';
import { FlowNode } from './FlowNode';
import { buildEdges, laneSplit } from './utils';
import { pick } from '@/utils/pick';

// Box of an element relative to the chart, as the legacy script measured it.
const rel = (el, box) => {
  const b = el.getBoundingClientRect();
  return {
    l: b.left - box.left,
    r: b.right - box.left,
    t: b.top - box.top,
    b: b.bottom - box.top,
    cx: (b.left + b.right) / 2 - box.left,
    cy: (b.top + b.bottom) / 2 - box.top,
  };
};

// The desktop flow chart: start, two team lanes with a handoff gate between them, then delivery.
// Connectors are measured from the live layout, so they survive any resize.
export function FlowChart({ intro, steps, current, mode, onSelect }) {
  const flow = useRef(null);
  const [edges, setEdges] = useState([]);

  const split = laneSplit(steps);
  const measure = useCallback(() => {
    const el = flow.current;
    if (!el || !el.offsetParent) return; // hidden on phones
    const box = el.getBoundingClientRect();
    const get = (sel) => rel(el.querySelector(sel), box);
    const nodes = [...el.querySelectorAll('[data-step]')]
      .sort((a, b) => a.dataset.step - b.dataset.step)
      .map((n) => rel(n, box));
    const list = buildEdges({ nodes, lane1: get('#po-l1'), lane2: get('#po-l2'), gate: get('#po-gate'), split });
    setEdges(list.map(([to, d]) => ({ to, d })));
  }, [split]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (flow.current) ro.observe(flow.current);
    return () => ro.disconnect();
  }, [measure]);
  useEffect(() => {
    document.fonts?.ready.then(measure);
  }, [measure]);

  const node = (i, area) => (
    <FlowNode step={steps[i]} index={i} current={current} mode={mode} onSelect={onSelect} area={area} />
  );
  return (
    <div
      className={pick(mode, {
        page: 'relative grid grid-cols-[minmax(0,1fr)_136px_minmax(0,1fr)] gap-y-14 [grid-template-areas:"root_root_root"_"l1_gate_l2"_"end_end_end"] gt-1100:h-full gt-1100:content-between desk-tall:gap-y-6 desk-taller:gap-y-14',
        home: 'relative grid grid-cols-[minmax(0,1fr)_136px_minmax(0,1fr)] gap-y-14 [grid-template-areas:"root_root_root"_"l1_gate_l2"_"end_end_end"]',
      })}
      id="po-flow"
      ref={flow}
      role="group"
      aria-label={intro.flowLabel}
    >
      <FlowLines edges={edges} current={current} mode={mode} />
      {node(0, '[grid-area:root]')}
      <FlowLane
        id="po-l1"
        area={'[grid-area:l1]'}
        icon={PencilRulerIcon}
        title={intro.lanes[0].title}
        team={intro.lanes[0].team}
        steps={steps.slice(1, split)}
        offset={1}
        current={current}
        mode={mode}
        onSelect={onSelect}
      />
      <div
        className={
          'relative z-[2] w-24 self-center justify-self-center rounded-[14px] border-[1.5px] border-border bg-white px-2 py-[10px] text-center text-[11.5px] leading-[1.35] text-muted [grid-area:gate] [transition:border-color_.3s,color_.3s] data-[done]:border-green-600'
        }
        id="po-gate"
        data-done={current >= split ? '' : undefined}
      >
        <ShieldCheckIcon className={'mx-auto mb-1 size-4 text-green-600'} />
        <b className={'mb-[2px] block font-head text-[12px] font-medium text-green-800'}>{intro.gate.split(' ')[0]}</b>
        {intro.gate.split(' ').slice(1).join(' ')}
      </div>
      <FlowLane
        id="po-l2"
        area={'[grid-area:l2]'}
        icon={FactoryIcon}
        title={intro.lanes[1].title}
        team={intro.lanes[1].team}
        steps={steps.slice(split, steps.length - 1)}
        offset={split}
        current={current}
        mode={mode}
        onSelect={onSelect}
      />
      {node(steps.length - 1, '[grid-area:end]')}
    </div>
  );
}
