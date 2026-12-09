import { Photo } from '@/components/ui/Photo';

// The active collection's detail photos, under the builder. Picking another collection tab swaps them (the parent
// passes the style the reducer's `styleId` names). A collection without detail photos renders nothing at all.
export function DetailStrip({ style }) {
  const details = style?.details ?? [];
  if (!details.length) return null;
  const label = `${style.label} details`;
  return (
    <section className="border-t border-line pt-[72px] pb-4 lt-760:pt-12" aria-label={label}>
      <div className="wrap">
        <div className="mb-7">
          <div className="text-[12px] font-semibold tracking-[.14em] text-green-700 uppercase">Up close</div>
          <h2 className="mt-[6px] font-head text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-semibold tracking-[-.02em]">
            {label}
          </h2>
        </div>
        <ul
          key={style.id}
          className="grid grid-cols-4 gap-5 lt-1100:grid-cols-2 lt-760:-mx-4 lt-760:flex lt-760:[scroll-snap-type:x_mandatory] lt-760:[scrollbar-width:none] lt-760:gap-[14px] lt-760:overflow-x-auto lt-760:px-4 lt-760:pb-2 lt-760:[scroll-padding-inline:16px] lt-760:[&::-webkit-scrollbar]:hidden"
        >
          {details.map((d) => (
            <li
              key={d.url}
              className="relative aspect-[4/5] overflow-hidden rounded-std bg-studio lt-760:w-[68vw] lt-760:flex-none lt-760:[scroll-snap-align:start]"
            >
              <Photo
                media={d}
                sizes="(min-width: 1100px) 22vw, (min-width: 760px) 45vw, 68vw"
                className="object-cover [transition:transform_1.2s_var(--ease)] hover:[transform:scale(1.04)]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
