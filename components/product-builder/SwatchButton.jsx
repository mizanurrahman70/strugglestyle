import { cn } from '@/utils/cn';
import { swatchClasses } from './Showcase/classes';
import { swatchSmallUrl } from './utils';

// One colour swatch: a round radio button showing the fabric's own texture in that colour.
export function SwatchButton({ cat, fabricId, colourId, label, checked, onPick, className }) {
  return (
    <button
      type="button"
      className={cn(swatchClasses.button, className)}
      role="radio"
      aria-label={label}
      aria-checked={checked}
      onClick={onPick}
    >
      <span className={swatchClasses.dot} style={{ '--c': `url('${swatchSmallUrl(cat, fabricId, colourId)}')` }} />
    </button>
  );
}
