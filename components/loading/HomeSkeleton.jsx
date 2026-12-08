import { Bone } from './Bone';
import { CardBones } from './CardBones';
import { RowBones } from './RowBones';
import { SkeletonOverlay } from './SkeletonOverlay';

// Home: the hero, the proof stats, then a row of copy for the sections below.
export function HomeSkeleton() {
  return (
    <SkeletonOverlay>
      <Bone height="52vh" />
      <CardBones count={4} height="72px" marginTop="24px" />
      <RowBones marginTop="40px" />
    </SkeletonOverlay>
  );
}
