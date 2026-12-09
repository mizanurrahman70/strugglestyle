import { FactoryFigures } from './FactoryFigures';
import { MfgVisual } from './MfgVisual';

// "Production Capacity": photo stack on the left; text, per-factory figures and the total on the right.
// "Production Capacity" section classes (legacy .mfg, .mfg-visual, .caps on manufacturing.html).
export function MfgIntro({ intro }) {
  return (
    <section className="mfg bg-soft" id="manufacturing">
      <div className="wrap grid grid-cols-[1.02fr_1fr] items-center gap-20 lt-960:grid-cols-[1fr] lt-960:gap-12">
        <MfgVisual images={intro.images} label={intro.label} badge={intro.badge} />
        <div className="rv" style={{ '--d': '.1s' }}>
          <h2 className="mb-4 tracking-[-.01em] uppercase">{intro.title}</h2>
          <p className="mb-8 text-[16.5px] leading-[1.75] text-muted">{intro.text}</p>
          <FactoryFigures factories={intro.factories} total={intro.total} />
        </div>
      </div>
    </section>
  );
}
