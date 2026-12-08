import { pick } from '@/utils/pick';

// The hamburger button shown at ≤1100px (three bars, legacy markup).
export function Burger({ open, onToggle, variant }) {
  return (
    <button
      className={pick(variant, {
        'home solid doc':
          'hidden size-[46px] flex-none rounded-full border-0 bg-[rgba(255,255,255,.18)] group-data-[solid]/hdr:bg-green-100 lt-1100:block',
        article: 'hidden size-[46px] flex-none rounded-full bg-green-100 lt-1100:block',
        product: 'hidden size-[46px] flex-none rounded-full border border-border bg-white lt-1100:block',
      })}
      id="burger"
      aria-label="Open menu"
      aria-expanded={open}
      aria-controls="mnav"
      onClick={onToggle}
    >
      <span
        className={pick(variant, {
          'home solid doc': 'mx-auto my-1 block h-[2px] w-[18px] rounded-[2px] bg-white group-data-[solid]/hdr:bg-text',
          'article product': 'mx-auto my-1 block h-[2px] w-[18px] rounded-[2px] bg-text',
        })}
      />
      <span
        className={pick(variant, {
          'home solid doc': 'mx-auto my-1 block h-[2px] w-[18px] rounded-[2px] bg-white group-data-[solid]/hdr:bg-text',
          'article product': 'mx-auto my-1 block h-[2px] w-[18px] rounded-[2px] bg-text',
        })}
      />
      <span
        className={pick(variant, {
          'home solid doc': 'mx-auto my-1 block h-[2px] w-[18px] rounded-[2px] bg-white group-data-[solid]/hdr:bg-text',
          'article product': 'mx-auto my-1 block h-[2px] w-[18px] rounded-[2px] bg-text',
        })}
      />
    </button>
  );
}
