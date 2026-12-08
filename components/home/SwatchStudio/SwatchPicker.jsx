import { studioClasses as c } from './classes';
import { swatchStyle } from './utils';

// The fabric library: one thumbnail per fabric, showing the colourway currently picked for it.
export function SwatchPicker({ swatches, selected, picked, onSelect }) {
  return (
    <div className={c.picker} id="swPicker" role="group" aria-label="Fabric library">
      {swatches.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className={c.thumb}
          aria-pressed={i === selected}
          style={{ '--i': i }}
          onClick={() => onSelect(i)}
        >
          <span className={`${c.fabSh} ${c.thumbFabSh}`}>
            <span className={c.thumbFab} style={swatchStyle(s, picked[i], true)} />
          </span>
          <span>
            <small className={c.thumbCode}>{s.code}</small>
            <b className={c.thumbName}>{s.name}</b>
          </span>
        </button>
      ))}
    </div>
  );
}
