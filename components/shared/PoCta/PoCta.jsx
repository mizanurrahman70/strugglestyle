import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { ctaClasses as c } from './classes';

// "Ready to…" call-to-action panel. `hover`: green (Manufacturing) | white (About, Sustainability);
// `motion`: full | basic (the legacy .btn transition differs between those pages);
// `compactAt`: phone | lt-760 (where the panel's padding shrinks).
export function PoCta({ title, text, button, href, hover = 'white', motion = 'basic', compactAt = 'phone' }) {
  return (
    <section className={`po-cta ${c.section(compactAt)}`}>
      <div className="wrap">
        <div className={`rv ${c.box(compactAt)}`}>
          <div>
            <h2 className={c.title}>{title}</h2>
            <p className={c.text}>{text}</p>
          </div>
          <Link href={href} className={c.button(hover, motion)}>
            {button}
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
