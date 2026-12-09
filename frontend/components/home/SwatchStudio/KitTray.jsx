import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { KitSlot } from './KitSlot';
import { KIT_MAX, kitHref } from './utils';

// "Your swatch kit": six slots, the count, and the link to request the kit on the quote page.
// Pinked edge plus a soft sheen over the weave.
export function KitTray({ swatches, studio }) {
  const { kit, popIndex } = studio;
  const { slotsRef } = studio.refs;
  const empty = kit.length === 0;
  return (
    <div className="kit rv self-start rounded-std border border-border bg-white px-[22px] pt-5 pb-[22px] [grid-area:kit] phone:px-4 phone:py-[18px]">
      <div className="mb-[14px] flex items-baseline justify-between">
        <h3 className="text-[17px]">Your swatch kit</h3>
        <span className="text-[13px] text-muted tabular-nums" id="kitCount" aria-live="polite">
          {kit.length} of {KIT_MAX}
        </span>
      </div>
      <ul className="mb-[18px] grid list-none grid-cols-6 gap-[10px] phone:gap-2" id="kitSlots" ref={slotsRef}>
        {Array.from({ length: KIT_MAX }, (_, i) => (
          <KitSlot
            key={i}
            item={kit[i]}
            swatches={swatches}
            index={i}
            pop={popIndex === i}
            onRemove={studio.removeFromKit}
          />
        ))}
      </ul>
      <Button
        href={kitHref(kit, swatches)}
        className="w-full aria-disabled:pointer-events-none aria-disabled:text-muted aria-disabled:shadow-none aria-disabled:[background:var(--border)]"
        id="kitCta"
        aria-disabled={empty}
        tabIndex={empty ? -1 : 0}
      >
        Request swatch kit <ArrowRightIcon />
      </Button>
    </div>
  );
}
