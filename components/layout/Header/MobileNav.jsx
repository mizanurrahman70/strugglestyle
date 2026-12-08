import Link from 'next/link';
import { isActive } from './utils';

// Mobile menu, opened by the burger (≤1100px). Any link closes it.
export function MobileNav({ nav, cta, pathname, open, onNavigate, classes }) {
  return (
    <nav className={classes.mnav} id="mnav" aria-label="Mobile" data-open={open ? '' : undefined}>
      {nav.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={classes.mnavLink}
          aria-current={isActive(item.href, pathname) ? 'page' : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      ))}
      <Link href={cta.href} className={classes.mnavCta} onClick={onNavigate}>
        {cta.label}
      </Link>
    </nav>
  );
}
