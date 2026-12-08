import { colourOf, swatchSmallUrl, worn } from '../utils';
import { fabricClasses as c } from './classes';

// Fabric cards led by the fabric's own texture, shown in the first worn garment's colour when the fabric has it.
export function FabricPicker({ cat, sel, onPick }) {
  const first = colourOf(cat, sel, worn(cat, sel)[0].id);
  return (
    <div className={c.grid} role="radiogroup" aria-label="Fabric">
      {cat.fabrics.map((f) => {
        const colour = f.colours.some(([id]) => id === first) ? first : f.colours[0][0];
        return (
          <button
            key={f.id}
            type="button"
            className={c.card}
            role="radio"
            aria-checked={f.id === sel.fabric}
            onClick={() => onPick(f.id)}
          >
            <span className={c.texture} style={{ '--t': `url('${swatchSmallUrl(cat, f.id, colour)}')` }} />
            <span>
              <b className={c.name}>{f.label}</b>
              <small className={c.note}>{f.gsm}</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}
