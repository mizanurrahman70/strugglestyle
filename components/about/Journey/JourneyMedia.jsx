import Link from 'next/link';
import { Img } from '@/components/ui/Img';
import { FactoryTowerIcon } from '@/components/ui/icons/FactoryTowerIcon';
import { journeyClasses as c } from './classes';

// The linked photo with its location tagline and "See our manufacturing" badge.
export function JourneyMedia({ media }) {
  return (
    <Link href={media.href} className={c.media} style={{ '--d': '.15s' }} aria-label={media.ariaLabel}>
      <div className={c.frame}>
        <Img media={media.image} className={c.image} />
      </div>
      <span className={c.tagline}>{media.tagline}</span>
      <span className={c.badge}>
        <i className={c.badgeIcon}>
          <FactoryTowerIcon />
        </i>
        <span className={c.badgeText}>
          <b className={c.badgeTitle}>{media.badge.title}</b>
          <span>{media.badge.text}</span>
        </span>
      </span>
    </Link>
  );
}
