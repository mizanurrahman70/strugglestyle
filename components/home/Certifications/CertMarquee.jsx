import { CertTile } from './CertTile';
import { certClasses as c } from './classes';

// Two rows scrolling in opposite directions (the second row in reverse order). Each row repeats the
// set twice so it is always wider than the screen, then once more as an aria-hidden copy for a
// seamless loop (legacy: certSetA/certSetB).
export function CertMarquee({ certs, label }) {
  const rows = [
    { key: 'a', items: certs, className: c.row },
    { key: 'b', items: [...certs].reverse(), className: `${c.row} ${c.rowReversed}` },
  ];
  return (
    <div className={c.marquee} style={{ '--d': '.1s' }} id="certs" aria-label={label}>
      {rows.map(({ key, items, className }) => {
        const tiles = [...items, ...items];
        return (
          <div className={className} key={key} id={key === 'a' ? 'certA' : 'certB'}>
            {tiles.map((cert, i) => (
              <CertTile key={`${cert.id}-${i}`} cert={cert} />
            ))}
            <div className={c.copy} aria-hidden="true">
              {tiles.map((cert, i) => (
                <CertTile key={`${cert.id}-${i}`} cert={cert} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
