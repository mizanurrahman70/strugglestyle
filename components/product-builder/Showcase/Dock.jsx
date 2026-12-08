import { GarmentSwatches } from '../GarmentSwatches';
import { cn } from '@/utils/cn';
import { worn } from '../utils';
import { dockClasses as c } from './classes';

// The colour dock: one swatch group for each worn garment, along the bottom of the showcase.
export function Dock({ cat, sel, onPickColour }) {
  return (
    <div className={c.dock} role="group" aria-label="Garment colours">
      {worn(cat, sel).map((garment, i) => (
        <span
          key={garment.id}
          className={cn(c.group, i > 0 && c.groupNext)}
          role="radiogroup"
          aria-label={`${garment.label} colour`}
        >
          <span className={c.label}>{garment.label}</span>
          <GarmentSwatches cat={cat} sel={sel} garment={garment} onPick={onPickColour} />
        </span>
      ))}
    </div>
  );
}
