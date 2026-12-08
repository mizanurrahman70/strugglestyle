import { LeafDecor } from './LeafDecor';
import { StatItem } from './StatItem';
import { proofClasses as c } from './classes';

// The "100,000 pieces / 3+ markets / 40 people" band under the hero (also the #about anchor).
export function ProofStats({ stats }) {
  return (
    <section className={c.section} id="about">
      <LeafDecor side="one" />
      <LeafDecor side="two" />
      <div className="wrap">
        <div className={c.stats}>
          {stats.map((stat, i) => (
            <StatItem key={stat.id} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
