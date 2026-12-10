import Link from 'next/link';
import { RelatedCard } from './RelatedCard';

// "You may also like": other products under the builder. The headings and the link come from the section
// (relatedLooks); the local fallback page passes the section's defaults.
export function RelatedLooks({ eyebrow, title, all, items }) {
  return (
    <section className="border-t border-line pt-[88px] pb-24 lt-760:pt-14 lt-760:pb-16" aria-labelledby="moreTitle">
      <div className="wrap">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="text-[12px] font-semibold tracking-[.14em] text-green-700 uppercase">{eyebrow}</div>
            <h2
              id="moreTitle"
              className="mt-[6px] font-head text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-semibold tracking-[-.02em]"
            >
              {title}
            </h2>
          </div>
          <Link
            href={all.href}
            className="text-[14px] font-semibold whitespace-nowrap text-green-700 hover:text-green-800"
          >
            {all.label}
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-5 [perspective:1200px] lt-1100:grid-cols-2 lt-760:-mx-4 lt-760:flex lt-760:[scroll-snap-type:x_mandatory] lt-760:[scrollbar-width:none] lt-760:gap-[14px] lt-760:overflow-x-auto lt-760:px-4 lt-760:pb-2 lt-760:[&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <RelatedCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
