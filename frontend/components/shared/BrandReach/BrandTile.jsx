import { Img } from '@/components/ui/Img';

// One logo tile. `data-m` is its market (or country) for the filter; `repeat` marks the visible
// second pass of the partners row, which is hidden while filtering.
export function BrandTile({ item, alt, repeat = false }) {
  return (
    <div
      className={`${'relative grid h-[112px] w-[220px] flex-none place-items-center rounded-std border-0 bg-green-100 [transition:transform_.35s_var(--ease),box-shadow_.35s,border-color_.3s] group-data-[filtered]/mq:not-data-[match]:hidden hover:[transform:translateY(-4px)] hover:border-transparent hover:shadow-lg group-data-[filtered]/mq:data-[match]:[animation:mqIn_.45s_var(--ease)_both] phone:h-[84px] phone:w-[160px]'}${repeat ? ` ${'group-data-[filtered]/mq:hidden'}` : ''}`}
      data-m={item.market}
    >
      <Img media={item.logo} alt={alt ? item.logo.alt : ''} className="h-auto max-h-[64px] w-auto max-w-[145px] object-contain phone:max-h-[48px] phone:max-w-[105px]" />
    </div>
  );
}
