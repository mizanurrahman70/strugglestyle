import { Img } from '@/components/ui/Img';
import { lookbookClasses as c } from './classes';

// One look on the ring. The ring hook positions it (transform, stacking, blur) through `cardRef`;
// `front` only switches the label and the gold outline on.
export function LookCard({ look, front, cardRef, onSelect }) {
  return (
    <div className={`look ${c.look}`} data-front={front} ref={cardRef} onClick={onSelect}>
      <div className={c.photo}>
        <Img media={look.image} alt={look.image.alt || look.name} draggable="false" className={c.image} />
        <span className={c.label}>{look.name}</span>
      </div>
      <span className={c.shadow} />
    </div>
  );
}
