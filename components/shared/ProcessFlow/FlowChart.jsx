'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ShieldCheckIcon } from '@/components/ui/icons/ShieldCheckIcon';
import { FactoryIcon } from '@/components/ui/icons/FactoryIcon';
import { PencilRulerIcon } from '@/components/ui/icons/PencilRulerIcon';
import { FlowLane } from './FlowLane';
import { FlowLines } from './FlowLines';
import { FlowNode } from './FlowNode';
import { buildEdges } from './utils';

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
export function FlowChart({ intro, steps, current, classes: c, onSelect }) {
  const flow = useRef(null);
  const [edges, setEdges] = useState([]);

  const measure = useCallback(() => {
    const el = flow.current;
    if (!el || !el.offsetParent) return; // hidden on phones
    const box = el.getBoundingClientRect();
    const get = (sel) => rel(el.querySelector(sel), box);
    const nodes = [...el.querySelectorAll('[data-step]')]
      .sort((a, b) => a.dataset.step - b.dataset.step)
      .map((n) => rel(n, box));
    const list = buildEdges({ nodes, lane1: get('#po-l1'), lane2: get('#po-l2'), gate: get('#po-gate') });
    setEdges(list.map(([to, d]) => ({ to, d })));
  }, []);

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
    <FlowNode step={steps[i]} index={i} current={current} classes={c} onSelect={onSelect} area={area} />
  );
  return (
    <div className={c.flow} id="po-flow" ref={flow} role="group" aria-label={intro.flowLabel}>
      <FlowLines edges={edges} current={current} classes={c} />
      {node(0, c.rootArea)}
      <FlowLane
        id="po-l1"
        area={c.laneArea[1]}
        icon={PencilRulerIcon}
        title={intro.lanes[0].title}
        team={intro.lanes[0].team}
        steps={steps.slice(1, 4)}
        offset={1}
        current={current}
        classes={c}
        onSelect={onSelect}
      />
      <div className={c.gate} id="po-gate" data-done={current >= 4 ? '' : undefined}>
        <ShieldCheckIcon className={c.gateIcon} />
        <b className={c.gateTitle}>{intro.gate.split(' ')[0]}</b>
        {intro.gate.split(' ').slice(1).join(' ')}
      </div>
      <FlowLane
        id="po-l2"
        area={c.laneArea[2]}
        icon={FactoryIcon}
        title={intro.lanes[1].title}
        team={intro.lanes[1].team}
        steps={steps.slice(4, 7)}
        offset={4}
        current={current}
        classes={c}
        onSelect={onSelect}
      />
      {node(7, c.endArea)}
    </div>
  );
}
