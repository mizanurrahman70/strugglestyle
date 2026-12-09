import { cn } from '@/utils/cn';
import { Img } from '@/components/ui/Img';
import { Checks } from './Checks';
import { SeeMore } from './SeeMore';

// One text + image row: title, intro, "See more", checklist, and a rounded photo that sits on the
// left when `flip`. `fullHeight` makes the first row fill the screen below the header on desktop.
// Text + image row (legacy .row on the Sustainability page).
export function ContentRow({ section, fullHeight = false }) {
  const { key, anchor, soft, flip, title, intro, more, checks, image } = section;
  return (
    <section
      className={cn(
        'row',
        soft ? 'bg-soft' : 'bg-bg',
        fullHeight && 'gt-960:flex gt-960:min-h-[calc(100svh-85px)] gt-960:items-center',
      )}
      id={anchor ?? undefined}
      aria-labelledby={`${key}-title`}
    >
      <div
        className={`wrap ${'grid grid-cols-2 items-center gap-[72px] lt-960:grid-cols-1 lt-960:gap-10'}${fullHeight ? ' gt-960:w-full' : ''}`}
      >
        <div className="rv">
          <h2 id={`${key}-title`} className="mt-4 mb-5 text-balance">
            {title}
          </h2>
          <p className="max-w-[560px] text-[17px] leading-[1.75] text-muted">{intro}</p>
          <SeeMore id={`more-${key}`} paragraphs={more} />
          <Checks checks={checks} />
        </div>
        <div
          className={cn('rv lt-960:max-w-[620px]', flip && 'order-first lt-960:order-none')}
          style={{ '--d': '.1s' }}
        >
          <Img media={image} className="aspect-[4/3] w-full rounded-big object-cover shadow-lg" />
        </div>
      </div>
    </section>
  );
}
