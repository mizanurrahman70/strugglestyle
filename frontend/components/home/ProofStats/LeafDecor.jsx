import { LeafIcon } from '@/components/ui/icons/LeafIcon';

// A faint decorative leaf in a corner of the band. `side` is `one` (top left) or `two` (bottom right).
export function LeafDecor({ side }) {
  return (
    <span
      className={`${'pointer-events-none absolute text-green-600 opacity-[.09]'} ${side === 'one' ? 'top-[-30px] left-[-40px] w-[260px] [transform:rotate(-20deg)]' : 'right-[-30px] bottom-[-60px] w-[300px] [transform:rotate(150deg)]'}`}
    >
      <LeafIcon aria-hidden="true" />
    </span>
  );
}
