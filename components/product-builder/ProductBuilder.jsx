'use client';

import { useEffect } from 'react';
import { cn } from '@/utils/cn';
import { Calculator } from './Calculator/Calculator';
import { Panel } from './Panel/Panel';
import { Showcase } from './Showcase/Showcase';
import { StyleBar } from './StyleBar/StyleBar';
import { lookName } from './utils';
import { useBuilderState } from './useBuilderState';

const pdp =
  'mt-[var(--hdr)] grid grid-cols-[minmax(0,1.4fr)_minmax(360px,1fr)] items-start lt-1100:grid-cols-[minmax(0,1.15fr)_minmax(320px,1fr)] lt-760:block';

// The look builder (client root): the showcase on the left, the panel with the calculator on the right, and the
// style bar above them on the denim page. All the state lives in one reducer (useBuilderState), so the panel,
// the dock and the rail flyout change the same look.
export function ProductBuilder({ catalogue }) {
  const { state, actions } = useBuilderState(catalogue);
  const hasStyleBar = Boolean(catalogue.styles);
  const name = lookName(catalogue, state.sel);

  useEffect(() => {
    document.title = `${name} | Struggle Style`;
  }, [name]);

  return (
    <>
      {hasStyleBar && <StyleBar styles={catalogue.styles} onPick={actions.pickStyle} />}
      <main data-theme="product" className={cn(pdp, hasStyleBar && 'mt-0')}>
        <Showcase cat={catalogue} state={state} actions={actions} hasStyleBar={hasStyleBar} />
        <Panel cat={catalogue} state={state} actions={actions}>
          <Calculator cat={catalogue} state={state} actions={actions} />
        </Panel>
      </main>
    </>
  );
}
