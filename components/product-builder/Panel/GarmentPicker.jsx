import { Img } from '@/components/ui/Img';
import { isWorn, tileUrl } from '../utils';
import { garmentClasses as c } from './classes';

// Garment tiles, each cropped from the current look so it takes the selected colour. Worn garments read aria-pressed.
export function GarmentPicker({ cat, sel, onPick }) {
  return (
    <div className={c.grid}>
      {cat.garments.map((g) => (
        <button
          key={g.id}
          type="button"
          className={c.tile}
          aria-pressed={isWorn(sel, g.id)}
          aria-label={g.label}
          onClick={() => onPick(g.id)}
        >
          <span className={c.pic}>
            <Img
              src={tileUrl(cat, sel, g)}
              alt=""
              loading="eager"
              className={c.image}
              style={{ '--y': `${g.focus[0]}%`, '--z': g.focus[1] }}
            />
          </span>
          <span className={c.name}>{g.label}</span>
          <span className={c.tick} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </span>
        </button>
      ))}
    </div>
  );
}
