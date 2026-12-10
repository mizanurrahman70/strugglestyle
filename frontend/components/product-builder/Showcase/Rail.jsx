import { cn } from '@/utils/cn';
import { ViewToggle } from './ViewToggle';
import { useBuilderText, useFieldPaths } from '../BuilderText';
import { colourOf, fabricOf, swatchSmallUrl, worn } from '../utils';

const icon = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, 'aria-hidden': true };

// The option rail down the left of the showcase: Colour and Fabric (live swatch previews), Wash and Size type.
// Each opens the flyout beside it; the open one reads aria-expanded.
export function Rail({ cat, sel, flyOpen, onToggle, views, view, onView }) {
  const fabric = fabricOf(cat, sel);
  const garments = worn(cat, sel);
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  const open = (key) => ({
    type: 'button',
    className:
      'flex h-[58px] w-[60px] flex-col items-center justify-center gap-[6px] rounded-[12px] bg-white text-[9.5px] font-semibold tracking-[.02em] text-text shadow-[0_6px_16px_-8px_rgba(15,31,23,.4)] [outline:2px_solid_transparent] outline-offset-[3px] [transition:outline-color_.2s,transform_.3s_var(--ease)] hover:[transform:translateX(3px)] aria-expanded:[outline-color:var(--text)] focus-visible:[outline-color:var(--green-600)] [&_svg]:size-[22px] lt-760:h-12 lt-760:w-[38px] lt-760:[&>span:last-child]:hidden',
    'data-opt': key,
    'aria-expanded': flyOpen === key,
    'aria-controls': 'fly',
    onClick: () => onToggle(key),
  });
  return (
    <div
      className="absolute top-1/2 left-6 z-[4] flex [transform:translateY(-50%)] flex-col gap-[10px] lt-760:top-auto lt-760:right-3 lt-760:bottom-[70px] lt-760:left-auto lt-760:[transform:none] lt-760:flex-row lt-760:gap-[6px]"
      role="group"
      aria-label="Options"
    >
      <ViewToggle views={views} view={view} onPick={onView} />
      <button {...open('colour')}>
        <span className="flex">
          {garments.map((g, i) => (
            <i
              key={g.id}
              className={cn(
                'size-[18px] rounded-full shadow-[0_0_0_2px_#fff,inset_0_0_0_1px_rgba(0,0,0,.12)] [background:var(--c)_center/220%]',
                i > 0 && '-ml-[6px]',
              )}
              style={{ '--c': `url('${swatchSmallUrl(cat, fabric.id, colourOf(cat, sel, g.id))}')` }}
            />
          ))}
        </span>
        <span {...wording('railColour')}>{t.railColour}</span>
      </button>
      <button {...open('fabric')}>
        <span
          className="size-[22px] rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)] [background:var(--t)_center/cover]"
          style={{ '--t': `url('${swatchSmallUrl(cat, fabric.id, colourOf(cat, sel, garments[0].id))}')` }}
        />
        <span {...wording('railFabric')}>{t.railFabric}</span>
      </button>
      <button {...open('wash')}>
        <svg {...icon}>
          <path d="M12 3.5c3.2 4 5.5 7 5.5 10a5.5 5.5 0 01-11 0c0-3 2.3-6 5.5-10z" />
          <path d="M9.3 14.2a2.8 2.8 0 002.7 2.6" />
        </svg>
        <span {...wording('railWash')}>{t.railWash}</span>
      </button>
      <button {...open('size')}>
        <svg {...icon}>
          <rect x="2.5" y="8" width="19" height="8" rx="1.5" />
          <path d="M6.5 8v3M10 8v4.5M13.5 8v3M17 8v4.5" />
        </svg>
        <span {...wording('railSize')}>{t.railSize}</span>
      </button>
    </div>
  );
}
