import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { isActive } from './utils';

// Desktop navigation list plus the "Get a Quote" call to action (hidden at ≤1100px).
// The Article skin's CTA has no arrow, as in legacy.
export function MainNav({ nav, cta, pathname, classes, arrow = true }) {
  return (
    <>
      <nav aria-label="Main">
        <ul className={classes.list}>
          {nav.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className={classes.link}
                aria-current={isActive(item.href, pathname) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link href={cta.href} className={classes.cta}>
        {cta.label}
        {arrow && <ArrowRightIcon />}
      </Link>
    </>
  );
}
