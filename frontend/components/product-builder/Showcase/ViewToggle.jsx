import { cn } from '@/utils/cn';
import { Img } from '@/components/ui/Img';

// Rail tiles that switch the showcase view: the full look, a close-up of the upper body, or the swatch card.
// The legacy pages style these tiles but draw none, so this renders nothing until a catalogue lists `views`
// as { id: 'look' | 'detail' | 'fabric', label, thumb }.
export function ViewToggle({ views = [], view, onPick }) {
  if (!views.length) return null;
  return views.map((v) => (
    <button
      key={v.id}
      type="button"
      className={cn(
        'relative aspect-[4/5] w-[60px] overflow-hidden rounded-[12px] bg-white shadow-[0_6px_16px_-8px_rgba(15,31,23,.4)] [outline:2px_solid_transparent] outline-offset-[3px] [transition:outline-color_.2s,transform_.3s_var(--ease)] hover:[transform:translateX(3px)] focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 aria-pressed:[outline-color:var(--text)] lt-760:w-[38px]',
        v.id === 'detail' &&
          '[&_img]:origin-[50%_18%] [&_img]:[transform:scale(1.6)] [&_img]:object-cover [&_img]:[object-position:50%_20%]',
        v.id === 'fabric' && '[&_img]:object-cover',
      )}
      aria-pressed={v.id === view}
      onClick={() => onPick(v.id)}
    >
      <Img src={v.thumb} alt="" className="absolute inset-0 size-full object-contain" />
      <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(0,0,0,.55))] px-0 pt-[10px] pb-1 text-center text-[9.5px] font-semibold tracking-[.04em] text-white lt-760:hidden">
        {v.label}
      </span>
    </button>
  ));
}
