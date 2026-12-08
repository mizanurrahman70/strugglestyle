import { GarmentSwatches } from '../GarmentSwatches';
import { colourLabelOf, worn } from '../utils';
import { colourRowClasses as c } from './classes';

// One row per worn garment: its name, the colour it wears, and the fabric's colours to choose from.
export function ColourRows({ cat, sel, onPick }) {
  return (
    <div className={c.rows}>
      {worn(cat, sel).map((garment) => (
        <div key={garment.id} className={c.row}>
          <span className={c.who}>
            {garment.label}
            <small>{colourLabelOf(cat, sel, garment.id)}</small>
          </span>
          <span className={c.swatches} role="radiogroup" aria-label={`${garment.label} colour`}>
            <GarmentSwatches cat={cat} sel={sel} garment={garment} onPick={onPick} className={c.swatch} />
          </span>
        </div>
      ))}
    </div>
  );
}
