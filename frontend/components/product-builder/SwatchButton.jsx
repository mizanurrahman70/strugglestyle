import { cn } from '@/utils/cn';
import { swatchSmallUrl } from './utils';

// One colour swatch: a round radio button showing the fabric's own texture in that colour.
// Showcase classes (legacy woven.html: .show, .scene, .fig, .chip, .rail, .fly, .dock, .zoom). The showcase root carries
// data-view (look | detail | fabric), data-zoomed, data-dragging and data-tilting; children read them through the
// named group `show`. Every class is written out in full so Tailwind can find it.
export function SwatchButton({ cat, fabricId, colourId, label, checked, onPick, className, fieldAttr }) {
  return (
    <button
      type="button"
      className={cn(
        'size-[30px] rounded-full border border-transparent p-[3px] [transition:border-color_.2s,transform_.2s_var(--spring)] hover:[transform:scale(1.12)] focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 aria-checked:border-text',
        className,
      )}
      role="radio"
      aria-label={label}
      aria-checked={checked}
      onClick={onPick}
      {...fieldAttr}
    >
      <span
        className="block size-full rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)] [background:var(--c)_center/220%]"
        style={{ '--c': `url('${swatchSmallUrl(cat, fabricId, colourId)}')` }}
      />
    </button>
  );
}
