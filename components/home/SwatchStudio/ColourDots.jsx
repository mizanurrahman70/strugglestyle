import { studioClasses as c } from './classes';

// The colourway dots. Clicking a dot passes the element too, so the dye can spread from it.
export function ColourDots({ colours, current, onPick }) {
  return (
    <div className={c.dots} id="swColors" role="group" aria-label="Colourways">
      {colours.map(([name, hex], i) => (
        <button
          key={name}
          type="button"
          className={c.dot}
          style={{ '--c': hex }}
          aria-label={name}
          aria-pressed={i === current}
          onClick={(e) => i !== current && onPick(i, e.currentTarget)}
        />
      ))}
    </div>
  );
}
