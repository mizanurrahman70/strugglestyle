import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { LogoutButton } from './LogoutButton';
import { isActive } from './utils';
import { pick } from '@/utils/pick';

// Desktop navigation list plus the "Get a Quote" call to action (hidden at ≤1100px).
// The Article skin's CTA has no arrow, as in legacy.
export function MainNav({ nav, cta, pathname, variant, arrow = true }) {
  return (
    <>
      <nav aria-label="Main">
        <ul className={'flex list-none gap-1 lt-1100:hidden'}>
          {nav.map((item) => (
            <li key={item.id}>
              <Link
                href={item.href}
                className={pick(variant, {
                  home: "relative block px-4 py-[10px] text-[15px] font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,.5),0_1px_12px_rgba(0,0,0,.35)] [transition:color_.35s] group-data-[solid]/hdr:text-green-800 group-data-[solid]/hdr:[text-shadow:none] after:absolute after:right-4 after:bottom-1 after:left-4 after:h-[2px] after:origin-left after:[transform:scaleX(0)] after:rounded-[2px] after:bg-orange after:content-[''] after:[transition:transform_.3s_var(--ease)] group-data-[solid]/hdr:hover:text-green-700 hover:after:[transform:scaleX(1)] focus-visible:after:[transform:scaleX(1)]",
                  solid:
                    "relative block px-4 py-[10px] text-[15px] font-medium text-white [transition:color_.35s] group-data-[solid]/hdr:text-green-800 group-data-[solid]/hdr:[text-shadow:none] after:absolute after:right-4 after:bottom-1 after:left-4 after:h-[2px] after:origin-left after:[transform:scaleX(0)] after:rounded-[2px] after:bg-orange after:content-[''] after:[transition:transform_.3s_var(--ease)] group-data-[solid]/hdr:hover:text-green-700 hover:after:[transform:scaleX(1)] focus-visible:after:[transform:scaleX(1)]",
                  doc: "relative block px-4 py-[10px] text-[15px] font-medium text-white [transition:color_.35s] group-data-[solid]/hdr:text-green-800 group-data-[solid]/hdr:[text-shadow:none] after:absolute after:right-4 after:bottom-1 after:left-4 after:h-[2px] after:origin-left after:[transform:scaleX(0)] after:rounded-[2px] after:bg-orange after:content-[''] after:[transition:transform_.3s_var(--ease)] group-data-[solid]/hdr:hover:text-green-700 hover:after:[transform:scaleX(1)] focus-visible:after:[transform:scaleX(1)] aria-[current=page]:after:[transform:scaleX(1)]",
                  article:
                    "relative block px-4 py-[10px] text-[15px] font-medium text-green-800 after:absolute after:right-4 after:bottom-1 after:left-4 after:h-[2px] after:origin-left after:[transform:scaleX(0)] after:rounded-[2px] after:bg-orange after:content-[''] after:[transition:transform_.3s_var(--ease)] hover:after:[transform:scaleX(1)] aria-[current=page]:after:[transform:scaleX(1)]",
                  product:
                    "relative block px-4 py-[10px] text-[15px] font-medium text-green-800 [transition:color_.25s] after:absolute after:right-4 after:bottom-1 after:left-4 after:h-[2px] after:origin-left after:[transform:scaleX(0)] after:rounded-[2px] after:bg-orange after:content-[''] after:[transition:transform_.3s_var(--ease)] hover:text-green-700 hover:after:[transform:scaleX(1)] focus-visible:after:[transform:scaleX(1)] [&[aria-current]]:after:[transform:scaleX(1)]",
                })}
                aria-current={isActive(item.href, pathname) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center gap-3 lt-1100:hidden">
        <Link
          href={cta.href}
          className={pick(variant, {
            'home solid doc':
              'inline-flex h-[44px] items-center justify-center gap-[10px] rounded-[999px] bg-leaf px-5 text-[14px] font-semibold whitespace-nowrap text-green-900 [background:var(--leaf)] [transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s] group-data-[solid]/hdr:[background:linear-gradient(180deg,#D6B262,#C49B45)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)] hover:[background:#F0D9A0] group-data-[solid]/hdr:hover:[background:linear-gradient(180deg,#D6B262,#C49B45)] lt-1100:hidden [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
            article:
              'inline-flex h-[44px] items-center justify-center gap-[10px] rounded-[999px] bg-[linear-gradient(180deg,#D6B262,#C49B45)] px-5 text-[14px] font-semibold whitespace-nowrap text-green-900 [transition:background_.25s,color_.25s,border-color_.25s,box-shadow_.25s] lt-1100:hidden [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
            product:
              'inline-flex h-[44px] items-center justify-center gap-[10px] rounded-[999px] bg-green-700 px-5 text-[14px] font-semibold whitespace-nowrap text-white [transition:background_.25s,color_.25s,border-color_.25s,box-shadow_.25s] hover:bg-green-800 hover:shadow-[0_10px_24px_-10px_rgba(26,127,75,.6)] lt-1100:hidden [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
          })}
        >
          {cta.label}
          {arrow && <ArrowRightIcon />}
        </Link>
        <LogoutButton variant={variant} />
      </div>
    </>
  );
}
