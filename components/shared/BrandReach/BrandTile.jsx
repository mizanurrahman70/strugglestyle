import { Img } from '@/components/ui/Img';
import { reachClasses as c } from './classes';

// One logo tile. `data-m` is its market (or country) for the filter; `repeat` marks the visible
// second pass of the partners row, which is hidden while filtering.
export function BrandTile({ item, alt, repeat = false }) {
  return (
    <div className={`${c.brand}${repeat ? ` ${c.brandRepeat}` : ''}`} data-m={item.market}>
      <Img media={item.logo} alt={alt ? item.logo.alt : ''} className={c.logo} />
    </div>
  );
}
