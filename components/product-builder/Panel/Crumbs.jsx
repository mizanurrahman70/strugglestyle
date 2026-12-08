import Link from 'next/link';
import { panelClasses as c } from './classes';

// Home / Products / <this product>.
export function Crumbs({ name }) {
  return (
    <div className={c.crumbs}>
      <Link href="/">Home</Link>/<Link href="/products">Products</Link>/<span>{name}</span>
    </div>
  );
}
