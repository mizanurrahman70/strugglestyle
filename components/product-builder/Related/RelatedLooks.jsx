import Link from 'next/link';
import { RelatedCard } from './RelatedCard';
import { relatedClasses as c } from './classes';

// "You may also like": four other products under the builder.
export function RelatedLooks({ items }) {
  return (
    <section className={c.section} aria-labelledby="moreTitle">
      <div className="wrap">
        <div className={c.head}>
          <div>
            <div className={c.eyebrow}>Keep exploring</div>
            <h2 id="moreTitle" className={c.title}>
              You may also like
            </h2>
          </div>
          <Link href="/products" className={c.all}>
            All products →
          </Link>
        </div>
        <div className={c.grid}>
          {items.map((item) => (
            <RelatedCard key={item.label} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
