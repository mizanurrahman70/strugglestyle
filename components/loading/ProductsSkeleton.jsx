import { Bone } from './Bone';
import { StageBlock } from './StageBlock';

// The Products route skeleton (legacy js/skeleton.js, layout "products"): the lookbook stage with three looks and
// a side panel, the section heading, and a row of four cards. Shown during client navigation (route loading.js).
export function ProductsSkeleton() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden bg-white px-[max(16px,calc((100vw_-_1280px)/2_+_32px))] pt-24 lt-900:pt-[84px]"
      aria-hidden="true"
      data-skeleton
    >
      <div className="-mx-[max(16px,calc((100vw_-_1280px)/2_+_32px))] -mt-3 grid h-[560px] grid-cols-[minmax(0,1fr)_400px] border-t border-border lt-900:h-auto lt-900:grid-cols-1">
        <div className="flex items-center justify-center gap-6 bg-[#F5F1E9] lt-900:h-[380px]">
          <StageBlock className="h-[380px] w-[210px] lt-900:h-[260px] lt-900:w-[150px]" />
          <StageBlock className="h-[440px] w-[250px] lt-900:h-[310px] lt-900:w-[180px]" />
          <StageBlock className="h-[380px] w-[210px] lt-900:hidden" />
        </div>
        <div className="grid content-start gap-[14px] p-8">
          <Bone width="90px" height="16px" />
          <Bone width="70%" height="34px" />
          <Bone width="100%" height="64px" marginTop="8px" />
          <Bone width="100%" height="64px" />
          <Bone width="100%" height="64px" />
          <Bone width="100%" height="52px" marginTop="14px" />
        </div>
      </div>
      <div className={`${'flex flex-col items-center gap-[14px]'} mt-[72px]`}>
        <Bone width="min(420px,80%)" height="38px" />
        <Bone width="min(560px,90%)" height="16px" />
      </div>
      <div className={`${'flex gap-5 [&>*]:flex-1'} mt-10 lt-900:flex-wrap`}>
        {[0, 1, 2, 3].map((i) => (
          <Bone key={i} height="300px" />
        ))}
      </div>
    </div>
  );
}
