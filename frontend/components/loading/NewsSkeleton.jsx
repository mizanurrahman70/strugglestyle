import { CardBones } from './CardBones';
import { HeadBones } from './HeadBones';
import { SkeletonOverlay } from './SkeletonOverlay';

// News: the title band and a row of story cards.
export function NewsSkeleton() {
  return (
    <SkeletonOverlay>
      <HeadBones />
      <CardBones count={3} height="320px" />
    </SkeletonOverlay>
  );
}
