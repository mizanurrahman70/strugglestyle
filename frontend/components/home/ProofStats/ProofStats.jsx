import { LeafDecor } from './LeafDecor';
import { StatItem } from './StatItem';

// The "100,000 pieces / 3+ markets / 40 people" band under the hero (also the #about anchor).
// Proof band classes (legacy .proof, .leaf, .stats, .stat, .ico). `.stat span` in legacy also hits the
// icon chip, so the chip keeps its 4px top margin (`mt-1`).
export function ProofStats({ stats }) {
  return (
    <section
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F4EBD8_0%,var(--soft)_100%)] pt-16 pb-14"
      id="about"
    >
      <LeafDecor side="one" />
      <LeafDecor side="two" />
      <div className="wrap">
        <div
          className="relative grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] gap-y-8 lt-960:grid-cols-1 lt-960:gap-6"
          style={{ '--cols': Math.min(Math.max(stats.length, 1), 4) }}
        >
          {stats.map((stat, i) => (
            <StatItem key={stat.id} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
