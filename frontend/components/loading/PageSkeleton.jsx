import { Bone } from './Bone';

// Placeholder for the Manufacturing page while a client-side navigation loads (legacy skeleton,
// `data-layout="manufacturing"`): a centred heading block, a row of chips, then a photo beside copy.
export function PageSkeleton() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden bg-white px-[max(16px,calc((100vw_-_1280px)/2_+_32px))] pt-24 lt-900:pt-[84px]"
      aria-hidden="true"
      data-skeleton
    >
      <div className={`${'flex flex-col items-center gap-[14px]'} mt-8`}>
        <Bone width="min(520px,80%)" height="44px" />
        <Bone width="min(680px,92%)" height="16px" />
        <Bone width="min(560px,86%)" height="16px" />
      </div>
      <div className={`${'flex gap-5 [&>*]:flex-1'} mt-9 flex-nowrap gap-3 overflow-hidden`}>
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} width="190px" height="46px" />
        ))}
      </div>
      <div className={`${'flex gap-5 [&>*]:flex-1'} mt-7 flex-wrap`}>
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
