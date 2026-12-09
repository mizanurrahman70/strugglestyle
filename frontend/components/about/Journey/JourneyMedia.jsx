import Link from 'next/link';
import { Img } from '@/components/ui/Img';
import { FactoryTowerIcon } from '@/components/ui/icons/FactoryTowerIcon';

// The linked photo with its location tagline and "See our manufacturing" badge.
export function JourneyMedia({ media }) {
  return (
    <Link
      href={media.href}
      className="group/jm relative block rv lt-960:max-w-[640px]"
      style={{ '--d': '.15s' }}
      aria-label={media.ariaLabel}
    >
      <div className="relative overflow-hidden rounded-big shadow-lg">
        <Img
          media={media.image}
          className="aspect-[4/3.4] w-full object-cover [transition:transform_1.2s_var(--ease)] group-hover/jm:[transform:scale(1.04)]"
        />
      </div>
      <span className="absolute top-5 left-5 z-[2] rounded-[999px] border border-[rgba(255,255,255,.2)] bg-[rgba(30,25,21,.55)] px-[14px] py-2 text-[12.5px] font-semibold tracking-[.04em] text-white backdrop-blur-[8px]">
        {media.tagline}
      </span>
      <span className="absolute bottom-5 left-5 z-[2] flex items-center gap-[14px] rounded-std bg-[rgba(255,255,255,.96)] py-4 pr-[22px] pl-4 text-text shadow-lg backdrop-blur-[8px] phone:py-3 phone:pr-4 phone:pl-3">
        <i className="grid size-[46px] place-items-center rounded-[12px] bg-green-100 text-green-700 [&_svg]:size-[22px]">
          <FactoryTowerIcon />
        </i>
        <span className="text-[13px] text-muted">
          <b className="block font-head text-[16px] leading-[1.2] font-semibold">{media.badge.title}</b>
          <span>{media.badge.text}</span>
        </span>
      </span>
    </Link>
  );
}
