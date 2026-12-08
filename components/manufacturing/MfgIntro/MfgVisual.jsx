import { Img } from '@/components/ui/Img';
import { FactoryIcon } from '@/components/ui/icons/FactoryIcon';
import { ShieldCheckIcon } from '@/components/ui/icons/ShieldCheckIcon';
import { mfgClasses as c } from './classes';

// The photo stack: main photo with the location label, the inset photo, and the quality badge.
export function MfgVisual({ images, label, badge }) {
  return (
    <div className={c.visual}>
      <div className={c.main}>
        <Img media={images.main} className={c.mainImg} />
        <div className={c.label}>
          <i className={c.labelIcon}>
            <FactoryIcon strokeWidth="1.8" />
          </i>
          <div>
            <b className={c.labelTitle}>{label.title}</b>
            <span className={c.labelText}>{label.text}</span>
          </div>
        </div>
      </div>
      <div className={c.inset}>
        <Img media={images.inset} />
      </div>
      <div className={c.badge}>
        <span className={c.ring}>
          <ShieldCheckIcon strokeWidth="1.8" />
        </span>
        <div>
          <b className={c.badgeTitle}>{badge.title}</b>
          <span className={c.badgeText}>{badge.text}</span>
        </div>
      </div>
    </div>
  );
}
