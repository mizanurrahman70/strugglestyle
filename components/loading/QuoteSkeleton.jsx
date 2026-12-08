import { Bone } from './Bone';
import { HeadBones } from './HeadBones';
import { SkeletonOverlay } from './SkeletonOverlay';

// Quote: the heading, the form fields and the side card.
export function QuoteSkeleton() {
  return (
    <SkeletonOverlay>
      <HeadBones lines={1} />
      <div className="mt-9 grid grid-cols-[minmax(0,1fr)_380px] gap-8 lt-1024:grid-cols-1">
        <div className="grid gap-[14px]">
          {[0, 1, 2, 3].map((i) => (
            <Bone key={i} height="56px" />
          ))}
          <Bone height="120px" />
        </div>
        <Bone height="320px" />
      </div>
    </SkeletonOverlay>
  );
}
