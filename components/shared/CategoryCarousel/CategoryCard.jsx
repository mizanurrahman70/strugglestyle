import Link from 'next/link';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { Img } from '@/components/ui/Img';
import { mediaUrl } from '@/utils/media';
import { carouselClasses as c } from './classes';

// One category card: photo, name, summary and an arrow. Its clip (data-clip) is attached by the
// carousel controller. `hidden` marks the repeated copies that make the loop endless: they are
// hidden from screen readers and skipped by Tab.
export function CategoryCard({ category, hidden = false }) {
  const { name, summary, href, image, clip, holdIntro } = category;
  return (
    <Link
      href={href}
      className={c.card}
      data-clip={clip ? mediaUrl(clip.url) : ''}
      data-hold={holdIntro ? '' : undefined}
      aria-hidden={hidden ? 'true' : undefined}
      tabIndex={hidden ? -1 : undefined}
      draggable={false}
    >
      <div className={c.media}>
        <Img media={image} className={c.photo} draggable={false} />
      </div>
      <div className={c.info}>
        <div>
          <h3 className={c.name}>{name}</h3>
          <p className={c.summary}>{summary}</p>
        </div>
        <span className={c.go}>
          <ArrowRightIcon />
        </span>
      </div>
    </Link>
  );
}
