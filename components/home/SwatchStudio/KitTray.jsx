import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { KitSlot } from './KitSlot';
import { studioClasses as c } from './classes';
import { KIT_MAX, kitHref } from './utils';

// "Your swatch kit": six slots, the count, and the link to request the kit on the quote page.
export function KitTray({ swatches, studio }) {
  const { kit, popIndex } = studio;
  const { slotsRef } = studio.refs;
  const empty = kit.length === 0;
  return (
    <div className={c.kit}>
      <div className={c.kitHead}>
        <h3 className={c.kitTitle}>Your swatch kit</h3>
        <span className={c.kitCount} id="kitCount" aria-live="polite">
          {kit.length} of {KIT_MAX}
        </span>
      </div>
      <ul className={c.slots} id="kitSlots" ref={slotsRef}>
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
        className={c.kitCta}
        id="kitCta"
        aria-disabled={empty}
        tabIndex={empty ? -1 : 0}
      >
        Request swatch kit <ArrowRightIcon />
      </Button>
    </div>
  );
}
