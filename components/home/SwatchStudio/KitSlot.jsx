import { cn } from '@/utils/cn';
import { swatchStyle } from './utils';

// One of the six kit slots: empty (dashed outline) or holding a swatch with a remove button.
// Pinked edge plus a soft sheen over the weave.
export function KitSlot({ item, swatches, index, pop, onRemove }) {
  if (!item)
    return (
      <li className="group/slot relative aspect-square rounded-[10px] border-[1.5px] border-dashed border-[#E0CFA8]" />
    );
  const swatch = swatches.find((s) => s.code === item.code);
  const name = `${swatch.name}, ${swatch.colors[item.c][0]}`;
  return (
    <li
      className={cn(
        'group/slot relative aspect-square rounded-[10px] border-[1.5px] border-dashed border-[#E0CFA8]',
        'border-transparent',
        pop && '[animation:pop_.4s_var(--ease)]',
      )}
      title={name}
    >
      <span
        className={
          "absolute inset-0 block bg-(color:--c) bg-(image:--img) bg-cover bg-center [clip-path:url(#pinked)] [transition:opacity_.2s] after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(120%_90%_at_15%_0%,rgba(255,255,255,.14),transparent_55%),linear-gradient(160deg,transparent_60%,rgba(0,0,0,.12))] after:content-['']"
        }
        data-fab
        style={swatchStyle(swatch, item.c, true)}
      />
      <button
        type="button"
        className="absolute -top-2 -right-2 z-[1] size-[22px] [transform:scale(.7)] rounded-full bg-text text-[14px] leading-[22px] text-white opacity-0 [transition:opacity_.2s,transform_.2s] group-hover/slot:[transform:none] group-hover/slot:opacity-100 focus-visible:[transform:none] focus-visible:opacity-100 touch:[transform:none] touch:opacity-100"
        aria-label={`Remove ${name}`}
        onClick={() => onRemove(index)}
      >
        ×
      </button>
    </li>
  );
}
