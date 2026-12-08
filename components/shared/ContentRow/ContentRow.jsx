import { Img } from '@/components/ui/Img';
import { Checks } from './Checks';
import { SeeMore } from './SeeMore';
import { rowClasses as c } from './classes';

// One text + image row: title, intro, "See more", checklist, and a rounded photo that sits on the
// left when `flip`. `fullHeight` makes the first row fill the screen below the header on desktop.
export function ContentRow({ section, fullHeight = false }) {
  const { key, anchor, soft, flip, title, intro, more, checks, image } = section;
  return (
    <section className={`row ${c.section(soft, fullHeight)}`} id={anchor ?? undefined} aria-labelledby={`${key}-title`}>
      <div className={`wrap ${c.grid}${fullHeight ? ' gt-960:w-full' : ''}`}>
        <div className="rv">
          <h2 id={`${key}-title`} className={c.copyTitle}>
            {title}
          </h2>
          <p className={c.intro}>{intro}</p>
          <SeeMore id={`more-${key}`} paragraphs={more} />
          <Checks checks={checks} />
        </div>
        <div className={c.media(flip)} style={{ '--d': '.1s' }}>
          <Img media={image} className={c.image} />
        </div>
      </div>
    </section>
  );
}
