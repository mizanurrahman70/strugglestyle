'use client';

import { Img } from '@/components/ui/Img';
import { barClasses as c } from './classes';
import { useStyleBar } from './useStyleBar';

// The denim style bar under the header: a radio group of styles (a small portrait and a name). Arrow keys move
// between styles, and side arrows scroll the strip when the styles don't fit.
export function StyleBar({ styles, onPick }) {
  const { tabs, active, overflow, strip, select, onKeyDown, scrollBy } = useStyleBar({ styles, onPick });
  return (
    <nav className={c.bar} aria-label="Styles" data-overflow={overflow}>
      <div className={c.inner}>
        <div className={c.strip} ref={strip} role="radiogroup" aria-label="Style" onKeyDown={onKeyDown}>
          {tabs.map((style, i) => (
            <button
              key={i}
              type="button"
              className={c.tab}
              role="radio"
              data-variant={style.id}
              data-tab={i}
              aria-checked={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={(e) => select(i, e.currentTarget)}
            >
              <span className={c.photo}>
                <Img src={style.thumb} alt="" className={c.image} />
              </span>
              {style.label}
            </button>
          ))}
        </div>
        <div className={c.nav}>
          <button type="button" className={c.navButton} aria-label="Scroll styles left" onClick={() => scrollBy(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className={c.navButton} aria-label="Scroll styles right" onClick={() => scrollBy(1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
