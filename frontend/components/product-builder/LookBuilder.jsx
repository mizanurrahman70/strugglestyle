'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/utils/cn';
import { Calculator } from './Calculator/Calculator';
import { Panel } from './Panel/Panel';
import { Showcase } from './Showcase/Showcase';
import { lookName } from './utils';
import { useBuilderState } from './useBuilderState';

const pdp =
  'mt-[var(--hdr)] grid grid-cols-[minmax(0,1.4fr)_minmax(360px,1fr)] items-start lt-1100:grid-cols-[minmax(0,1.15fr)_minmax(320px,1fr)] lt-760:block';

// One builder: the showcase and the panel for a catalogue. All the state lives in one reducer (useBuilderState), so
// the panel, the dock and the rail flyout change the same look.
export function LookBuilder({ cat, style }) {
  const { state, actions } = useBuilderState(cat, style);
  const name = lookName(cat, state.sel);

  // Tabs sharing one catalogue: a new tab puts its outfit on the avatar (the first one is the starting look).
  const shown = useRef(style);
  useEffect(() => {
    if (!style || shown.current === style) return;
    shown.current = style;
    actions.pickStyle(style);
  }, [style, actions]);

  useEffect(() => {
    document.title = `${name} | Struggle Style`;
  }, [name]);

  return (
    <main data-theme="product" data-editor-live data-editor-clicks className={cn(pdp, 'mt-0')}>
      <Showcase cat={cat} state={state} actions={actions} hasStyleBar />
      <Panel cat={cat} state={state} actions={actions}>
        <Calculator cat={cat} state={state} actions={actions} />
      </Panel>
    </main>
  );
}
