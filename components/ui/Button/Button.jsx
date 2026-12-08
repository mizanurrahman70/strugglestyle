import Link from 'next/link';
import { cn } from '@/utils/cn';
import { base, sizes, staticIcon, transition, variants } from './classes';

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
  const classes = cn(base, transition[motion], variants[variant], sizes[size], still && staticIcon, className);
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
