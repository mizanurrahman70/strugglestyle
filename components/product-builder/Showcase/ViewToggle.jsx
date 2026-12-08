import { cn } from '@/utils/cn';
import { Img } from '@/components/ui/Img';
import { railClasses as c } from './classes';

// Rail tiles that switch the showcase view: the full look, a close-up of the upper body, or the swatch card.
// The legacy pages style these tiles but draw none, so this renders nothing until a catalogue lists `views`
// as { id: 'look' | 'detail' | 'fabric', label, thumb }.
export function ViewToggle({ views = [], view, onPick }) {
  if (!views.length) return null;
  return views.map((v) => (
    <button
      key={v.id}
      type="button"
      className={cn(c.view, v.id === 'detail' && c.viewDetail, v.id === 'fabric' && c.viewFabric)}
      aria-pressed={v.id === view}
      onClick={() => onPick(v.id)}
    >
      <Img src={v.thumb} alt="" className={c.viewImage} />
      <span className={c.viewLabel}>{v.label}</span>
    </button>
  ));
}
