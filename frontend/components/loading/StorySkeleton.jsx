import { Bone } from './Bone';
import { SkeletonOverlay } from './SkeletonOverlay';

// A single story: the heading, a wide photo, then lines of body copy.
export function StorySkeleton() {
  return (
    <SkeletonOverlay>
      <div className="mx-auto mt-8 grid max-w-[820px] gap-[14px]">
        <Bone width="90px" height="14px" />
        <Bone width="90%" height="44px" />
        <Bone height="360px" marginTop="12px" />
        {[100, 100, 92, 100, 78].map((w, i) => (
          <Bone key={i} width={`${w}%`} height="16px" />
        ))}
      </div>
    </SkeletonOverlay>
  );
}
