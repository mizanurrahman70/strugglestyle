import Link from 'next/link';
import { useBuilderText, useFieldPaths } from '../BuilderText';

// Home / Products / <this product>.
export function Crumbs({ name }) {
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  return (
    <div className="flex gap-[6px] text-[12px] text-muted [&_a:hover]:text-text">
      <Link href="/" {...wording('crumbsHome')}>
        {t.crumbsHome}
      </Link>
      /
      <Link href="/products" {...wording('crumbsProducts')}>
        {t.crumbsProducts}
      </Link>
      /<span>{name}</span>
    </div>
  );
}
