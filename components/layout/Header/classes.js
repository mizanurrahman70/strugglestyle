// Header classes, translated from the legacy header CSS (styles/VARIANTS.md "Header variants").
// `group/hdr` is the <header>; `data-solid` is set when it is drawn solid (scrolled, open, or always),
// `data-open` while the mobile menu is open. Hover-in-solid is written out as its own class so it
// always beats the plain solid rule (equal specificity otherwise).
import { base as btnBase, sizes, transition } from '@/components/ui/Button/classes';
import { cn } from '@/utils/cn';

// ---- Overlay skin: Home (scroll-toggled) and every page with the base header (always solid) -------
const overlayHeader =
  'group/hdr fixed inset-x-0 top-0 z-50 border-b border-[rgba(255,255,255,.14)] bg-transparent ' +
  '[transition:background_.35s,border-color_.35s,backdrop-filter_.35s] ' +
  'data-[solid]:border-border data-[solid]:bg-[rgba(252,250,245,.92)] data-[solid]:backdrop-blur-[16px] data-[solid]:backdrop-saturate-[1.4]';

// Dark top scrim (Home, Sustainability, About) that fades away once the header is solid.
const scrim =
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-bottom-[40px] before:-z-10 before:content-[''] " +
  'before:bg-[linear-gradient(to_bottom,rgba(0,0,0,.55)_0%,rgba(0,0,0,.32)_60%,transparent_100%)] ' +
  'before:[transition:opacity_.35s] data-[solid]:before:opacity-0';

const underline =
  "after:absolute after:right-4 after:bottom-1 after:left-4 after:h-[2px] after:rounded-[2px] after:bg-orange after:content-[''] " +
  'after:origin-left after:[transform:scaleX(0)] after:[transition:transform_.3s_var(--ease)] ' +
  'hover:after:[transform:scaleX(1)] focus-visible:after:[transform:scaleX(1)]';

const overlayLink =
  'relative block px-4 py-[10px] text-[15px] font-medium text-white [transition:color_.35s] ' +
  `group-data-[solid]/hdr:text-green-800 group-data-[solid]/hdr:hover:text-green-700 group-data-[solid]/hdr:[text-shadow:none] ${underline}`;

const overlayCta = cn(
  `${btnBase} ${transition.full} ${sizes.sm} bg-leaf text-green-900 [background:var(--leaf)] lt-1100:hidden ` +
    'hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)] hover:[background:#F0D9A0] ' +
    `group-data-[solid]/hdr:[background:linear-gradient(180deg,#D6B262,#C49B45)] group-data-[solid]/hdr:hover:[background:linear-gradient(180deg,#D6B262,#C49B45)]`,
);

const overlayBurger =
  'hidden size-[46px] flex-none rounded-full border-0 bg-[rgba(255,255,255,.18)] lt-1100:block ' +
  `group-data-[solid]/hdr:bg-green-100`;
const overlayBurgerBar = `my-1 mx-auto block h-[2px] w-[18px] rounded-[2px] bg-white group-data-[solid]/hdr:bg-text`;

const overlayLogo = {
  // Two logos: gold-on-dark over the hero, deep gold once the header is solid.
  dark:
    'block h-[64px] w-auto phone:h-[52px] [filter:drop-shadow(0_1px_2px_rgba(0,0,0,.45))_drop-shadow(0_2px_10px_rgba(0,0,0,.3))] ' +
    `group-data-[solid]/hdr:hidden`,
  light: `hidden h-[64px] w-auto phone:h-[52px] group-data-[solid]/hdr:block`,
};

const mnavBase =
  'hidden border-border lt-1100:data-[open]:block lt-1100:data-[open]:border-t lt-1100:data-[open]:px-8 ' +
  'lt-1100:data-[open]:pt-2 lt-1100:data-[open]:pb-6';
const mnavLink = 'block border-b border-border py-[14px] font-head text-[22px] font-semibold';
// `.mnav a` also hits the CTA (padding, display, weight), then `.mnav .btn` overrides size and border.
const mnavCta = cn(
  `${btnBase} ${transition.full} mt-[18px] block h-[52px] w-full border-0 px-0 py-[14px] font-head text-[15px] font-semibold ` +
    'bg-[linear-gradient(180deg,#D6B262,#C49B45)] text-green-900 ' +
    'hover:bg-[linear-gradient(180deg,#CBA552,#B58C38)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)]',
);

export const headerClasses = {
  // Base header: Products, Manufacturing, News, Quote.
  solid: {
    header: overlayHeader,
    nav: 'wrap flex h-[84px] items-center justify-between gap-6 phone:h-[72px]',
    list: 'flex list-none gap-1 lt-1100:hidden',
    link: overlayLink,
    cta: overlayCta,
    burger: overlayBurger,
    burgerBar: overlayBurgerBar,
    logo: overlayLogo,
    mnav: mnavBase,
    mnavLink,
    mnavCta,
  },
  // Home: base plus the scrim and a stronger text shadow while transparent.
  home: {
    header: `${overlayHeader} ${scrim}`,
    nav: 'wrap flex h-[84px] items-center justify-between gap-6 phone:h-[72px]',
    list: 'flex list-none gap-1 lt-1100:hidden',
    link: `${overlayLink} [text-shadow:0_1px_3px_rgba(0,0,0,.5),0_1px_12px_rgba(0,0,0,.35)]`,
    cta: overlayCta,
    burger: overlayBurger,
    burgerBar: overlayBurgerBar,
    logo: overlayLogo,
    mnav: mnavBase,
    mnavLink,
    mnavCta,
  },
};

// Sustainability and About (legacy/sustainability.html, about.html): the base header plus an underline
// under the current page, and a translucent mobile panel with 16px side padding on phones.
export const docClasses = {
  ...headerClasses.solid,
  link: cn(headerClasses.solid.link, 'aria-[current=page]:after:[transform:scaleX(1)]'),
  mnav: cn(headerClasses.solid.mnav, 'bg-[rgba(252,250,245,.97)] phone:data-[open]:px-4'),
  // `.mnav .btn{color:#fff}` in these two pages.
  mnavCta: cn(headerClasses.solid.mnavCta, 'text-white'),
};
