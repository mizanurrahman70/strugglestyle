import { LeafIcon } from '@/components/ui/icons/LeafIcon';
import { proofClasses as c } from './classes';

// A faint decorative leaf in a corner of the band. `side` is `one` (top left) or `two` (bottom right).
export function LeafDecor({ side }) {
  return (
    <span className={`${c.leaf} ${side === 'one' ? c.leafOne : c.leafTwo}`}>
      <LeafIcon aria-hidden="true" />
    </span>
  );
}
