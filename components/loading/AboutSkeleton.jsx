import { CardBones } from './CardBones';
import { HeadBones } from './HeadBones';
import { RowBones } from './RowBones';
import { SkeletonOverlay } from './SkeletonOverlay';

// About: the title, the CEO message row, then the team cards.
export function AboutSkeleton() {
  return (
    <SkeletonOverlay>
      <HeadBones lines={1} />
      <RowBones marginTop="36px" />
      <CardBones count={4} height="200px" />
    </SkeletonOverlay>
  );
}
