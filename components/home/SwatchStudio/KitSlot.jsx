import { cn } from '@/utils/cn';
import { studioClasses as c } from './classes';
import { swatchStyle } from './utils';

// One of the six kit slots: empty (dashed outline) or holding a swatch with a remove button.
export function KitSlot({ item, swatches, index, pop, onRemove }) {
  if (!item) return <li className={c.slot} />;
  const swatch = swatches.find((s) => s.code === item.code);
  const name = `${swatch.name}, ${swatch.colors[item.c][0]}`;
  return (
    <li className={cn(c.slot, c.slotFull, pop && c.slotPop)} title={name}>
      <span className={c.slotFab} data-fab style={swatchStyle(swatch, item.c, true)} />
      <button type="button" className={c.remove} aria-label={`Remove ${name}`} onClick={() => onRemove(index)}>
        ×
      </button>
    </li>
  );
}
