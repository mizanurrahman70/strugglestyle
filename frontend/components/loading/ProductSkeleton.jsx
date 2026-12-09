import { CardBones } from './CardBones';
import { RowBones } from './RowBones';
import { SkeletonOverlay } from './SkeletonOverlay';

// A product page: the photo beside its copy, then related cards.
export function ProductSkeleton() {
  return (
    <SkeletonOverlay>
      <RowBones marginTop="24px" />
      <CardBones count={4} height="200px" />
    </SkeletonOverlay>
  );
}
