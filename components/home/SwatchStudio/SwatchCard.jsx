import { BigSwatch } from './BigSwatch';
import { SwatchInfo } from './SwatchInfo';

// The swatch-book card: a punched hole, the swatch code, the big swatch with a hint, and the details.
// Pinked edge plus a soft sheen over the weave.
export function SwatchCard({ swatches, studio }) {
  const { selected, picked, paint, dye, page, has, full, refs } = studio;
  const swatch = swatches[selected];
  const colour = picked[selected];
  const colourName = swatch.colors[colour][0];
  return (
    <div className="rv self-center [grid-area:stage] lt-1180:mb-6" style={{ '--d': '.1s' }}>
      <article
        className="relative rounded-big bg-white px-7 pt-6 pb-7 shadow-lg phone:px-[18px] phone:pt-5 phone:pb-[22px]"
        aria-labelledby="swName"
      >
        <span
          className="absolute top-[25px] left-7 size-4 rounded-full bg-soft shadow-[inset_0_1px_3px_rgba(33,28,22,.25)] phone:top-[21px] phone:left-[18px]"
          aria-hidden="true"
        />
        <div className="mb-6 flex items-center justify-between gap-3 pb-[18px] pl-[30px] text-[11.5px] tracking-[.18em] text-green-800 [border-bottom:1.5px_dashed_var(--border)]">
          <b className="font-head font-extrabold">STRUGGLE STYLE</b>
          <span className="text-muted tabular-nums" id="swCode">
            SWATCH {swatch.code}
          </span>
        </div>
        <div className="grid grid-cols-2 items-start gap-7 phone:grid-cols-1 phone:gap-5">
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
            <span className="mt-[14px] flex items-center justify-center gap-[6px] text-[12.5px] text-muted touch:hidden [&_svg]:size-[15px]">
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
