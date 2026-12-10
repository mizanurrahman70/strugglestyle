import { GlobeIcon } from '@/components/ui/icons/GlobeIcon';
import { HeartIcon } from '@/components/ui/icons/HeartIcon';
import { SproutIcon } from '@/components/ui/icons/SproutIcon';

const icons = { sprout: SproutIcon, globe: GlobeIcon, heart: HeartIcon };

// One figure in the proof band. The reveal delay steps by .08s per item, as the legacy markup did.
export function StatItem({ stat, index }) {
  const Icon = icons[stat.icon] ?? SproutIcon;
  return (
    <div
      className="flex rv items-center gap-4 px-6 py-2 not-first:border-l not-first:border-l-[rgba(140,107,39,.18)] first:pl-0 [&:nth-child(4n+1)]:border-l-0 [&:nth-child(4n+1)]:pl-0 lt-960:p-0 lt-960:not-first:border-t lt-960:not-first:border-l-0 lt-960:not-first:border-t-[rgba(140,107,39,.18)] lt-960:not-first:pt-6"
      style={index ? { '--d': `${index * 0.08}s` } : undefined}
    >
      <span className="mt-1 grid size-[60px] flex-none place-items-center rounded-[50%_50%_50%_8px] bg-white text-green-600 shadow-[0_8px_20px_-12px_rgba(43,36,28,.35)] [&_svg]:size-7">
        {Icon && <Icon />}
      </span>
      <div>
        <strong className="block font-head text-[clamp(28px,2.6vw,36px)] leading-[1.05] font-semibold tracking-[-.03em] text-green-700">
          {stat.value}
        </strong>
        <span className="mt-1 block text-[14.5px] text-muted">{stat.label}</span>
      </div>
    </div>
  );
}
