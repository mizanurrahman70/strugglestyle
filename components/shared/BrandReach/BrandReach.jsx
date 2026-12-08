import { MarketFilter } from './MarketFilter';
import { MarqueeRow } from './MarqueeRow';
import { reachClasses as c } from './classes';

// "Trusted by brands worldwide" (Home) and "Our partners" (Manufacturing): a heading, filter pills
// and a two-row scrolling logo marquee. `variant`: home | partners (they differ in how filtering
// shows the rows and in a few small details, all from legacy).
export function BrandReach({ intro, markets, rows, variant = 'home' }) {
  const partners = variant === 'partners';
  const marqueeId = `${variant}-marquee`;
  return (
    <section className={`${c.section}${partners ? ' bg-bg' : ''}`} id={partners ? 'buyers' : undefined}>
      <div className="wrap">
        <div className={c.head}>
          <div>
            <h2 className={c.title}>{intro.title}</h2>
            <p className={partners ? c.leadPartners : c.lead}>{intro.lead}</p>
          </div>
          <MarketFilter
            markets={markets}
            marqueeId={marqueeId}
            emptyId={partners ? undefined : 'reach-empty'}
            wide={partners}
          />
        </div>
      </div>
      <div className={`rv ${c.marquee}`} id={marqueeId} aria-label={intro.ariaLabel}>
        {rows.map((row, i) => (
          <MarqueeRow key={i} row={row} rowKind={variant} />
        ))}
      </div>
      {!partners && (
        <p className={c.empty} id="reach-empty" hidden>
          {intro.empty}
        </p>
      )}
    </section>
  );
}
