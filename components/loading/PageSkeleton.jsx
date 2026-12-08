import { Bone } from './Bone';
import { skeletonClasses as c } from './classes';

// Placeholder for the Manufacturing page while a client-side navigation loads (legacy skeleton,
// `data-layout="manufacturing"`): a centred heading block, a row of chips, then a photo beside copy.
export function PageSkeleton() {
  return (
    <div className={c.root} aria-hidden="true" data-skeleton>
      <div className={`${c.centered} mt-8`}>
        <Bone width="min(520px,80%)" height="44px" />
        <Bone width="min(680px,92%)" height="16px" />
        <Bone width="min(560px,86%)" height="16px" />
      </div>
      <div className={`${c.row} mt-9 flex-nowrap gap-3 overflow-hidden`}>
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} width="190px" height="46px" />
        ))}
      </div>
      <div className={`${c.row} mt-7 flex-wrap`}>
        <Bone height="380px" minWidth="280px" />
        <div className="grid min-w-[280px] flex-1 content-center gap-[14px]">
          <Bone width="120px" height="14px" />
          <Bone width="70%" height="36px" />
          <Bone width="100%" height="16px" />
          <Bone width="100%" height="16px" />
          <Bone width="85%" height="16px" />
          <Bone width="100%" height="56px" marginTop="10px" />
        </div>
      </div>
    </div>
  );
}
