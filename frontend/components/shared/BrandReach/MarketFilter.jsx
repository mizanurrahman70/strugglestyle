'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/utils/cn';
import { Img } from '@/components/ui/Img';
import { applyFilter, nextFilter } from './utils';

// The market / country pills. Choosing one filters the marquee (server-rendered, found by id); choosing
// it again or "All" resets. Pills are toggles: aria-pressed marks the active one.
export function MarketFilter({ markets, marqueeId, emptyId, wide = false }) {
  const [active, setActive] = useState('all');

  useEffect(() => {
    const root = document.getElementById(marqueeId);
    if (!root) return;
    const shown = applyFilter(root, active);
    const empty = emptyId && document.getElementById(emptyId);
    empty?.toggleAttribute('hidden', active === 'all' || shown > 0);
  }, [active, marqueeId, emptyId]);

  return (
    <div className="flex max-w-[760px] flex-wrap justify-center gap-[10px]">
      {markets.map((m) => (
        <button
          key={m.id}
          type="button"
          className={cn(
            'group/pill inline-flex h-[46px] cursor-pointer items-center gap-[10px] rounded-[999px] border border-border bg-white pr-[18px] pl-[6px] text-[14.5px] font-semibold text-text shadow-card',
            wide
              ? '[transition:transform_.3s_var(--ease),background_.25s,border-color_.25s]'
              : '[transition:transform_.3s_var(--ease),background_.25s]',
            'hover:[transform:translateY(-2px)] hover:bg-soft aria-pressed:bg-soft phone:h-10 phone:text-[13.5px]',
          )}
          data-m={m.id}
          aria-pressed={active === m.id}
          onClick={() => setActive(nextFilter(active, m.id))}
        >
          {m.flags.length > 1 ? (
            <span
              className="flex [&_img]:size-[34px] [&_img]:rounded-full [&_img]:border-2 [&_img]:border-white [&_img]:object-cover [&_img]:shadow-[0_0_0_1px_var(--border)] group-aria-pressed/pill:[&_img]:border-soft phone:[&_img]:size-7 [&_img+img]:-ml-[9px]"
              title={m.flagsTitle}
            >
              {m.flags.map((f) => (
                <Img key={f} src={`images/flags/${f}.png`} alt="" loading="eager" />
              ))}
            </span>
          ) : (
            <Img
              src={`images/flags/${m.flags[0]}.png`}
              alt=""
              className="size-[34px] rounded-full border border-border object-cover phone:size-7"
              loading="eager"
            />
          )}
          {m.label}
        </button>
      ))}
    </div>
  );
}
