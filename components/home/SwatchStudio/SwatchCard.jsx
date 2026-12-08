import { BigSwatch } from './BigSwatch';
import { SwatchInfo } from './SwatchInfo';
import { studioClasses as c } from './classes';

// The swatch-book card: a punched hole, the swatch code, the big swatch with a hint, and the details.
export function SwatchCard({ swatches, studio }) {
  const { selected, picked, paint, dye, page, has, full, refs } = studio;
  const swatch = swatches[selected];
  const colour = picked[selected];
  const colourName = swatch.colors[colour][0];
  return (
    <div className={c.stage} style={{ '--d': '.1s' }}>
      <article className={c.card} aria-labelledby="swName">
        <span className={c.hole} aria-hidden="true" />
        <div className={c.cardTop}>
          <b className={c.brand}>STRUGGLE STYLE</b>
          <span className={c.code} id="swCode">
            SWATCH {swatch.code}
          </span>
        </div>
        <div className={c.body}>
          <div>
            <BigSwatch
              swatches={swatches}
              paint={paint}
              dye={dye}
              page={page}
              label={`${swatch.code} · ${colourName}`}
              loupeColour={{ swatch: selected, colour }}
              refs={refs}
            />
            <span className={c.hint}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4M11 8v6M8 11h6" />
              </svg>
              Hover to inspect the weave
            </span>
          </div>
          <SwatchInfo
            swatch={swatch}
            colour={colour}
            has={has}
            full={full}
            onColour={(i, dot) => studio.chooseColour(selected, i, dot)}
            onToggle={studio.toggleKit}
          />
        </div>
      </article>
    </div>
  );
}
