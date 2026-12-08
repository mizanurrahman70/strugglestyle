import { CardBones } from './CardBones';
import { HeadBones } from './HeadBones';
import { RowBones } from './RowBones';
import { SkeletonOverlay } from './SkeletonOverlay';

// Sustainability: the title, the four focus links, then the first text + image row.
export function SustainabilitySkeleton() {
  return (
    <SkeletonOverlay>
      <HeadBones />
      <CardBones count={4} height="46px" marginTop="28px" />
      <RowBones />
    </SkeletonOverlay>
  );
}
