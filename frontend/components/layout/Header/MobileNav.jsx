import { LogoutButton } from './LogoutButton';
import Link from 'next/link';
import { isActive } from './utils';
import { pick } from '@/utils/pick';

// Mobile menu, opened by the burger (≤1100px). Any link closes it.
export function MobileNav({ nav, cta, pathname, open, onNavigate, variant }) {
  return (
    <nav
      className={pick(variant, {
        'home solid':
          'hidden border-border lt-1100:data-[open]:block lt-1100:data-[open]:border-t lt-1100:data-[open]:px-8 lt-1100:data-[open]:pt-2 lt-1100:data-[open]:pb-6',
        'doc article':
          'hidden border-border bg-[rgba(252,250,245,.97)] lt-1100:data-[open]:block lt-1100:data-[open]:border-t lt-1100:data-[open]:px-8 lt-1100:data-[open]:pt-2 lt-1100:data-[open]:pb-6 phone:data-[open]:px-4',
        product:
          'hidden border-border lt-1100:data-[open]:block lt-1100:data-[open]:border-t lt-1100:data-[open]:px-8 lt-1100:data-[open]:pt-2 lt-1100:data-[open]:pb-6 lt-760:data-[open]:px-4',
      })}
      id="mnav"
      aria-label="Mobile"
      data-open={open ? '' : undefined}
    >
      {nav.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={pick(variant, {
            'home solid doc product': 'block border-b border-border py-[14px] font-head text-[22px] font-semibold',
            article: 'block border-b border-border py-[14px] font-head text-[22px] font-semibold text-green-800',
          })}
          aria-current={isActive(item.href, pathname) ? 'page' : undefined}
          onClick={onNavigate}
        >
          {item.label}
        </Link>
      ))}
      <Link
        href={cta.href}
        className={pick(variant, {
          'home solid':
            'mt-[18px] flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[999px] border-0 bg-[linear-gradient(180deg,#D6B262,#C49B45)] px-0 py-[14px] font-head text-[15px] font-semibold whitespace-nowrap text-green-900 [transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s] hover:bg-[linear-gradient(180deg,#CBA552,#B58C38)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)] [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
          doc: 'mt-[18px] flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[999px] border-0 bg-[linear-gradient(180deg,#D6B262,#C49B45)] px-0 py-[14px] font-head text-[15px] font-semibold whitespace-nowrap text-white [transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s] hover:bg-[linear-gradient(180deg,#CBA552,#B58C38)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)] [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
          article:
            'mt-[18px] flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[999px] border-0 bg-[linear-gradient(180deg,#D6B262,#C49B45)] px-0 py-[14px] font-head text-[15px] font-semibold whitespace-nowrap text-green-800 [transition:background_.25s,color_.25s,border-color_.25s,box-shadow_.25s] [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
          product:
            'mt-[18px] flex h-[52px] w-full items-center justify-center gap-[10px] rounded-[999px] border-0 bg-green-700 px-0 py-[14px] font-head text-[15px] font-semibold whitespace-nowrap text-white [transition:background_.25s,color_.25s,border-color_.25s,box-shadow_.25s] hover:bg-green-800 hover:shadow-[0_10px_24px_-10px_rgba(26,127,75,.6)] [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
        })}
        onClick={onNavigate}
      >
        {cta.label}
      </Link>
      <LogoutButton variant={variant} mobile />
    </nav>
  );
}
