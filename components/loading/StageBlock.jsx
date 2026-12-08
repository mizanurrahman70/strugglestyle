import { cn } from '@/utils/cn';
import { skeletonClasses as c } from './classes';

// A shimmering block with the lookbook stage's 24px corners; size it with `className`.
export function StageBlock({ className }) {
  return <i className={cn(c.bone, 'rounded-[24px]', className)} />;
}
