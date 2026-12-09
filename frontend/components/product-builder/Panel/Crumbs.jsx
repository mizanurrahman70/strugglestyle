import Link from 'next/link';

// Home / Products / <this product>.
export function Crumbs({ name }) {
  return (
    <div className="flex gap-[6px] text-[12px] text-muted [&_a:hover]:text-text">
      <Link href="/">Home</Link>/<Link href="/products">Products</Link>/<span>{name}</span>
    </div>
  );
}
