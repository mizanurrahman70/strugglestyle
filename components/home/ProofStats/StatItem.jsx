import { GlobeIcon } from '@/components/ui/icons/GlobeIcon';
import { HeartIcon } from '@/components/ui/icons/HeartIcon';
import { SproutIcon } from '@/components/ui/icons/SproutIcon';
import { proofClasses as c } from './classes';

const icons = { sprout: SproutIcon, globe: GlobeIcon, heart: HeartIcon };

// One figure in the proof band. The reveal delay steps by .08s per item, as the legacy markup did.
export function StatItem({ stat, index }) {
  const Icon = icons[stat.icon];
  return (
    <div className={c.stat} style={index ? { '--d': `${index * 0.08}s` } : undefined}>
      <span className={c.icon}>{Icon && <Icon />}</span>
      <div>
        <strong className={c.value}>{stat.value}</strong>
        <span className={c.label}>{stat.label}</span>
      </div>
    </div>
  );
}
