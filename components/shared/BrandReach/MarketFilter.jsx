'use client';

import { useEffect, useState } from 'react';
import { Img } from '@/components/ui/Img';
import { reachClasses as c } from './classes';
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
    <div className={c.pills}>
      {markets.map((m) => (
        <button
          key={m.id}
          type="button"
          className={c.pill(wide)}
          data-m={m.id}
          aria-pressed={active === m.id}
          onClick={() => setActive(nextFilter(active, m.id))}
        >
          {m.flags.length > 1 ? (
            <span className={c.flagStack} title={m.flagsTitle}>
              {m.flags.map((f) => (
                <Img key={f} src={`images/flags/${f}.png`} alt="" loading="eager" />
              ))}
            </span>
          ) : (
            <Img src={`images/flags/${m.flags[0]}.png`} alt="" className={c.flag} loading="eager" />
          )}
          {m.label}
        </button>
      ))}
    </div>
  );
}
