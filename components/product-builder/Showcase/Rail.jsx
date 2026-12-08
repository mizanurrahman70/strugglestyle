import { cn } from '@/utils/cn';
import { ViewToggle } from './ViewToggle';
import { railClasses as c } from './classes';
import { colourOf, fabricOf, swatchSmallUrl, worn } from '../utils';

const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, 'aria-hidden': true };

// The option rail down the left of the showcase: Colour and Fabric (live swatch previews), Wash and Size type.
// Each opens the flyout beside it; the open one reads aria-expanded.
export function Rail({ cat, sel, flyOpen, onToggle, views, view, onView }) {
  const fabric = fabricOf(cat, sel);
  const garments = worn(cat, sel);
  const open = (key) => ({
    type: 'button',
    className: c.option,
    'data-opt': key,
    'aria-expanded': flyOpen === key,
    'aria-controls': 'fly',
    onClick: () => onToggle(key),
  });
  return (
    <div className={c.rail} role="group" aria-label="Options">
      <ViewToggle views={views} view={view} onPick={onView} />
      <button {...open('colour')}>
        <span className={c.dots}>
          {garments.map((g, i) => (
            <i
              key={g.id}
              className={cn(c.dot, i > 0 && c.dotOverlap)}
              style={{ '--c': `url('${swatchSmallUrl(cat, fabric.id, colourOf(cat, sel, g.id))}')` }}
            />
          ))}
        </span>
        <span>Colour</span>
      </button>
      <button {...open('fabric')}>
        <span
          className={c.texture}
          style={{ '--t': `url('${swatchSmallUrl(cat, fabric.id, colourOf(cat, sel, garments[0].id))}')` }}
        />
        <span>Fabric</span>
      </button>
      <button {...open('wash')}>
        <svg {...icon}>
          <path d="M12 3.5c3.2 4 5.5 7 5.5 10a5.5 5.5 0 01-11 0c0-3 2.3-6 5.5-10z" />
          <path d="M9.3 14.2a2.8 2.8 0 002.7 2.6" />
        </svg>
        <span>Wash</span>
      </button>
      <button {...open('size')}>
        <svg {...icon}>
          <rect x="2.5" y="8" width="19" height="8" rx="1.5" />
          <path d="M6.5 8v3M10 8v4.5M13.5 8v3M17 8v4.5" />
        </svg>
        <span>Size type</span>
      </button>
    </div>
  );
}
