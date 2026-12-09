import Link from 'next/link';
import { cn } from '@/utils/cn';
import { pick } from '@/utils/pick';

// The legacy pill button (.btn + .btn-<variant> + .btn-sm). Renders a link when `href` is given.
// `transition="basic"` and `staticIcon` reproduce the About/Article/product-page variants
// (styles/VARIANTS.md, "Buttons").
export function Button({
  href,
  variant = 'primary',
  size = 'md',
  transition: motion = 'full',
  staticIcon: still = false,
  className,
  children,
  ...props
}) {
  const classes = cn(
    'inline-flex h-[52px] items-center justify-center gap-[10px] rounded-[999px] px-[26px] text-[15px] font-semibold whitespace-nowrap [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
    pick(motion, {
      full: '[transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s]',
      basic: '[transition:background_.25s,color_.25s,border-color_.25s,box-shadow_.25s]',
    }),
    pick(variant, {
      primary:
        'bg-[linear-gradient(180deg,#D6B262,#C49B45)] text-green-900 hover:bg-[linear-gradient(180deg,#CBA552,#B58C38)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)]',
      white: 'bg-white text-green-700 hover:bg-green-100',
      outline: 'border-0 bg-green-100 text-text hover:bg-[#EBDDBB]',
      'outline-fill':
        'border-0 bg-green-100 text-text hover:bg-green-800 hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)]',
      glass: 'border-0 bg-[rgba(255,255,255,.18)] text-white backdrop-blur-[8px] hover:bg-[rgba(255,255,255,.28)]',
      // Product pages (green palette): solid primary and ghost.
      solid: 'bg-green-700 text-white hover:bg-green-800 hover:shadow-[0_10px_24px_-10px_rgba(26,127,75,.6)]',
      ghost: 'border border-solid border-text hover:bg-text hover:text-white',
    }),
    size === 'sm' && 'h-[44px] px-5 text-[14px]',
    // Article: icons don't slide on hover and never shrink (`.btn svg{flex:none}` there).
    still && '[&_svg]:flex-none [&_svg]:[transition:none] hover:[&_svg]:[transform:none]',
    className,
  );
  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
