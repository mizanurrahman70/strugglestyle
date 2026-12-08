import { GarmentSwatches } from '../GarmentSwatches';
import { colourLabelOf, worn } from '../utils';

// One row per worn garment: its name, the colour it wears, and the fabric's colours to choose from.
export function ColourRows({ cat, sel, onPick }) {
  return (
    <div className="grid gap-2">
      {worn(cat, sel).map((garment) => (
        <div
          key={garment.id}
          className="flex items-center justify-between gap-3 rounded-[14px] border border-line bg-white py-[7px] pr-[10px] pl-[14px]"
        >
          <span className="text-[13px] font-semibold [&_small]:block [&_small]:text-[11.5px] [&_small]:font-normal [&_small]:text-muted">
            {garment.label}
            <small>{colourLabelOf(cat, sel, garment.id)}</small>
          </span>
          <span
            className="flex flex-wrap justify-end gap-[6px]"
            role="radiogroup"
            aria-label={`${garment.label} colour`}
          >
            <GarmentSwatches cat={cat} sel={sel} garment={garment} onPick={onPick} className="size-7" />
          </span>
        </div>
      ))}
    </div>
  );
}
