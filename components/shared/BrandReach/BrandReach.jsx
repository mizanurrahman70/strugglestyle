import { MarketFilter } from './MarketFilter';
import { MarqueeRow } from './MarqueeRow';

// "Trusted by brands worldwide" (Home) and "Our partners" (Manufacturing): a heading, filter pills
// and a two-row scrolling logo marquee. `variant`: home | partners (they differ in how filtering
// shows the rows and in a few small details, all from legacy).
// "Trusted by brands" / "Our partners" classes (legacy .reach, .mpill, .marquee, .brand).
// The marquee is `group/mq`; the filter sets data-filtered on it and data-match on matching logos.
export function BrandReach({ intro, markets, rows, variant = 'home' }) {
  const partners = variant === 'partners';
  const marqueeId = `${variant}-marquee`;
  return (
    <section className={`${'reach overflow-hidden'}${partners ? ' bg-bg' : ''}`} id={partners ? 'buyers' : undefined}>
      <div className="wrap">
        <div className="mb-12 flex rv flex-col flex-wrap items-center justify-center gap-7 text-center">
          <div>
            <h2 className="mb-[14px] max-w-none">{intro.title}</h2>
            <p className={partners ? 'lead mx-auto max-w-[900px] leading-[1.7] text-balance' : 'lead mx-auto'}>
              {intro.lead}
            </p>
          </div>
          <MarketFilter
            markets={markets}
            marqueeId={marqueeId}
            emptyId={partners ? undefined : 'reach-empty'}
            wide={partners}
          />
        </div>
      </div>
      <div
        className={`rv ${'group/mq relative mt-2 grid gap-4 [mask-image:linear-gradient(90deg,transparent_0,#000_12%,#000_88%,transparent_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0,#000_12%,#000_88%,transparent_100%)] data-[filtered]:[mask-image:none] data-[filtered]:[-webkit-mask-image:none]'}`}
        id={marqueeId}
        aria-label={intro.ariaLabel}
      >
        {rows.map((row, i) => (
          <MarqueeRow key={i} row={row} rowKind={variant} />
        ))}
      </div>
      {!partners && (
        <p className="mq-empty mt-2 text-center text-[15px] text-muted [&[hidden]]:hidden" id="reach-empty" hidden>
          {intro.empty}
        </p>
      )}
    </section>
  );
}
