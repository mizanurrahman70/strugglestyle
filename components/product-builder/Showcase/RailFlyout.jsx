'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { FLY_TITLES, FlyContent } from './FlyContent';
import { flyClasses as c } from './classes';

// The flyout beside the rail. It lines up with its rail tile, kept inside the showcase, closes with Escape or a
// press outside it and the rail, and stays in the page (hidden) while closed so the tiles' aria-controls resolve.
export function RailFlyout({ open, cat, sel, actions, showRef }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (!open) return;
    const tile = showRef.current.querySelector(`[data-opt="${open}"]`).getBoundingClientRect();
    const stage = showRef.current.getBoundingClientRect();
    const fly = ref.current;
    fly.style.top = `${Math.max(12, Math.min(tile.top - stage.top - 12, stage.height - fly.offsetHeight - 12))}px`;
  }, [open, showRef]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && actions.closeFly();
    const onPress = (e) => {
      if (!e.target.closest('#fly,[data-opt]')) actions.closeFly();
    };
    addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPress);
    return () => {
      removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPress);
    };
  }, [open, actions]);

  return (
    <div className={c.fly} id="fly" ref={ref} role="dialog" aria-labelledby="flyTitle" hidden={!open}>
      <div className={c.head}>
        <b id="flyTitle">{open ? FLY_TITLES[open] : ''}</b>
        <button type="button" className={c.close} aria-label="Close" onClick={actions.closeFly}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className={c.body} role={open === 'colour' ? 'group' : 'radiogroup'}>
        {open && <FlyContent kind={open} cat={cat} sel={sel} actions={actions} />}
      </div>
    </div>
  );
}
