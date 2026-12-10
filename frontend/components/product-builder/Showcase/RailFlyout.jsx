'use client';

import { useEffect, useLayoutEffect, useRef } from 'react';
import { FlyContent, flyTitles } from './FlyContent';
import { useBuilderText } from '../BuilderText';

// The flyout beside the rail. It lines up with its rail tile, kept inside the showcase, closes with Escape or a
// press outside it and the rail, and stays in the page (hidden) while closed so the tiles' aria-controls resolve.
export function RailFlyout({ open, cat, sel, actions, showRef }) {
  const ref = useRef(null);
  const titles = flyTitles(useBuilderText());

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
    <div
      className="absolute left-[104px] z-[6] w-[280px] [animation:flyIn_.25s_var(--ease)] rounded-[16px] border border-[rgba(255,255,255,.8)] bg-[rgba(255,255,255,.94)] p-[14px] shadow-[0_24px_44px_-20px_rgba(15,31,23,.5)] backdrop-blur-[16px] lt-760:inset-x-3 lt-760:top-auto! lt-760:bottom-[130px] lt-760:w-auto [&[hidden]]:hidden"
      id="fly"
      ref={ref}
      role="dialog"
      aria-labelledby="flyTitle"
      hidden={!open}
    >
      <div className="mb-[10px] flex items-center justify-between text-[13px]">
        <b id="flyTitle">{open ? titles[open] : ''}</b>
        <button
          type="button"
          className="grid size-7 place-items-center rounded-full text-muted hover:bg-[rgba(15,31,23,.06)] hover:text-text [&_svg]:size-[14px]"
          aria-label="Close"
          onClick={actions.closeFly}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className="grid gap-[6px]" role={open === 'colour' ? 'group' : 'radiogroup'}>
        {open && <FlyContent kind={open} cat={cat} sel={sel} actions={actions} />}
      </div>
    </div>
  );
}
