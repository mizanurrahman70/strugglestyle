// Header skins with their own design: Article pages and the denim/woven product pages.
// Both are always solid (no `data-solid` switching). Translated from legacy/article.html and
// legacy/products/woven.html (styles/VARIANTS.md "Header variants").
import { base as btnBase, sizes, transition } from '@/components/ui/Button/classes';
import { cn } from '@/utils/cn';

const underline =
  "after:absolute after:right-4 after:bottom-1 after:left-4 after:h-[2px] after:rounded-[2px] after:bg-orange after:content-[''] " +
  'after:origin-left after:[transform:scaleX(0)] after:[transition:transform_.3s_var(--ease)] ' +
  'hover:after:[transform:scaleX(1)]';

const mnavBase =
  'hidden border-border lt-1100:data-[open]:block lt-1100:data-[open]:border-t lt-1100:data-[open]:px-8 ' +
  'lt-1100:data-[open]:pt-2 lt-1100:data-[open]:pb-6';
const mnavLink = 'block border-b border-border py-[14px] font-head text-[22px] font-semibold';
const mnavCta = (extra) =>
  cn(
    `${btnBase} ${transition.basic} mt-[18px] block h-[52px] w-full border-0 px-0 py-[14px] font-head text-[15px] font-semibold`,
    extra,
  );
const bar = 'my-1 mx-auto block h-[2px] w-[18px] rounded-[2px] bg-text';

export const articleClasses = {
  header:
    'fixed inset-x-0 top-0 z-50 border-b border-border bg-[rgba(252,250,245,.94)] ' +
    'backdrop-blur-[16px] backdrop-saturate-[1.4]',
  nav: 'wrap flex h-[84px] items-center justify-between gap-6 phone:h-[72px]',
  list: 'flex list-none gap-1 lt-1100:hidden',
  link:
    'relative block px-4 py-[10px] text-[15px] font-medium text-green-800 ' +
    `${underline} aria-[current=page]:after:[transform:scaleX(1)]`,
  cta: cn(
    `${btnBase} ${transition.basic} ${sizes.sm} lt-1100:hidden`,
    'bg-[linear-gradient(180deg,#D6B262,#C49B45)] text-green-900',
  ),
  burger: 'hidden size-[46px] flex-none rounded-full bg-green-100 lt-1100:block',
  burgerBar: bar,
  logo: { single: 'block h-[64px] w-auto phone:h-[52px]' },
  mnav: `${mnavBase} bg-[rgba(252,250,245,.97)] phone:data-[open]:px-4`,
  mnavLink: `${mnavLink} text-green-800`,
  // `.mnav a` (colour green-800) beats `.btn-primary` here, so the CTA text is green-800 too.
  mnavCta: mnavCta('bg-[linear-gradient(180deg,#D6B262,#C49B45)] text-green-800'),
};

export const productClasses = {
  header:
    'fixed inset-x-0 top-0 z-50 border-b border-border bg-[rgba(251,252,248,.92)] ' +
    'backdrop-blur-[16px] backdrop-saturate-[1.4]',
  nav: 'wrap flex h-[var(--hdr)] items-center justify-between gap-6',
  list: 'flex list-none gap-1 lt-1100:hidden',
  link:
    'relative block px-4 py-[10px] text-[15px] font-medium text-green-800 [transition:color_.25s] hover:text-green-700 ' +
    `${underline} focus-visible:after:[transform:scaleX(1)] [&[aria-current]]:after:[transform:scaleX(1)]`,
  cta: cn(
    `${btnBase} ${transition.basic} ${sizes.sm} bg-green-700 text-white lt-1100:hidden`,
    'hover:bg-green-800 hover:shadow-[0_10px_24px_-10px_rgba(26,127,75,.6)]',
  ),
  burger: 'hidden size-[46px] flex-none rounded-full border border-border bg-white lt-1100:block',
  burgerBar: bar,
  logo: { single: 'block h-[60px] w-auto phone:h-[50px]' },
  mnav: `${mnavBase} lt-760:data-[open]:px-4`,
  mnavLink,
  mnavCta: mnavCta('bg-green-700 text-white hover:bg-green-800 hover:shadow-[0_10px_24px_-10px_rgba(26,127,75,.6)]'),
};
