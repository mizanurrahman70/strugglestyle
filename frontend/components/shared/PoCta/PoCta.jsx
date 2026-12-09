import Link from 'next/link';
import { cn } from '@/utils/cn';
import { pick } from '@/utils/pick';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';

// "Ready to…" call-to-action panel. `hover`: green (Manufacturing) | white (About, Sustainability);
// `motion`: full | basic (the legacy .btn transition differs between those pages);
// `compactAt`: phone | lt-760 (where the panel's padding shrinks).
export function PoCta({ title, text, button, href, hover = 'white', motion = 'basic', compactAt = 'phone' }) {
  return (
    <section className={cn('po-cta bg-bg py-28', compactAt === 'lt-760' ? 'lt-760:py-20' : 'phone:py-20')}>
      <div className="wrap">
        <div
          className={cn(
            "relative flex rv flex-wrap items-center justify-between gap-8 overflow-hidden rounded-big bg-green-800 p-14 text-white after:absolute after:-top-20 after:-right-20 after:size-80 after:rounded-full after:border after:border-dashed after:border-[rgba(212,175,95,.35)] after:content-['']",
            compactAt === 'lt-760' ? 'lt-760:px-6 lt-760:py-9' : 'phone:px-6 phone:py-9',
          )}
        >
          <div>
            <h2 className="mb-[10px] text-[clamp(28px,3vw,40px)] text-white">{title}</h2>
            <p className="max-w-[520px] text-[rgba(255,255,255,.75)]">{text}</p>
          </div>
          <Link
            href={href}
            className={cn(
              'inline-flex h-[52px] items-center justify-center gap-[10px] rounded-[999px] px-[26px] text-[15px] font-semibold whitespace-nowrap [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
              pick(motion, {
                full: '[transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s]',
                basic: '[transition:background_.25s,color_.25s,border-color_.25s,box-shadow_.25s]',
              }),
              'relative z-[1] bg-leaf text-green-900',
              // Manufacturing's button turns green on hover; About and Sustainability's turns white.
              hover === 'green' ? 'hover:bg-green-700 hover:text-white' : 'hover:bg-white',
            )}
          >
            {button}
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
