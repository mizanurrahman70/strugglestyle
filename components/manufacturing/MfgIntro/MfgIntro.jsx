import { FactoryFigures } from './FactoryFigures';
import { MfgVisual } from './MfgVisual';
import { mfgClasses as c } from './classes';

// "Production Capacity": photo stack on the left; text, per-factory figures and the total on the right.
export function MfgIntro({ intro }) {
  return (
    <section className={c.section} id="manufacturing">
      <div className={c.split}>
        <MfgVisual images={intro.images} label={intro.label} badge={intro.badge} />
        <div className="rv" style={{ '--d': '.1s' }}>
          <h2 className={c.title}>{intro.title}</h2>
          <p className={c.text}>{intro.text}</p>
          <FactoryFigures factories={intro.factories} total={intro.total} />
        </div>
      </div>
    </section>
  );
}
