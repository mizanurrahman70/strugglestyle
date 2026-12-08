import { studioClasses as c } from './classes';

// A 1–5 bar meter (Stretch, Weight, Crisp) with the value in its accessible name.
export function Meter({ label, value }) {
  return (
    <div className={c.meter} role="img" aria-label={`${label} ${value} of 5`}>
      <span>{label}</span>
      <i className={c.meterBars}>
        {[1, 2, 3, 4, 5].map((n) => (
          <b key={n} className={c.meterBar} data-on={n <= value ? '' : undefined} />
        ))}
      </i>
    </div>
  );
}
