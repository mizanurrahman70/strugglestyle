import { GarmentSwatches } from '../GarmentSwatches';
import { cn } from '@/utils/cn';
import { worn } from '../utils';

// The colour dock: one swatch group for each worn garment, along the bottom of the showcase.
export function Dock({ cat, sel, onPickColour }) {
  return (
    <div
      className="absolute bottom-[22px] left-1/2 z-[4] flex [transform:translateX(-50%)] items-center gap-3 rounded-[999px] border border-[rgba(255,255,255,.75)] bg-[rgba(255,255,255,.7)] py-[6px] pr-[10px] pl-[14px] text-[12px] font-semibold whitespace-nowrap shadow-[0_12px_26px_-16px_rgba(15,31,23,.45)] backdrop-blur-[16px] lt-760:bottom-[14px]"
      role="group"
      aria-label="Garment colours"
    >
      {worn(cat, sel).map((garment, i) => (
        <span
          key={garment.id}
          className={cn('flex items-center gap-[6px]', i > 0 && 'border-l border-[rgba(15,31,23,.12)] pl-3')}
          role="radiogroup"
          aria-label={`${garment.label} colour`}
        >
          <span className="mr-[2px] text-[11px] font-medium text-muted lt-760:hidden">{garment.label}</span>
          <GarmentSwatches cat={cat} sel={sel} garment={garment} onPick={onPickColour} />
        </span>
      ))}
    </div>
  );
}
