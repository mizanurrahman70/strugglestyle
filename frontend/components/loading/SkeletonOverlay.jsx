// Shared frame for route skeletons: a white sheet over the page below the header (z-40 under the
// header's z-50) that ignores the pointer. Same shell as PageSkeleton and ProductsSkeleton.
export function SkeletonOverlay({ children }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden bg-white px-[max(16px,calc((100vw_-_1280px)/2_+_32px))] pt-24 lt-900:pt-[84px]"
      aria-hidden="true"
      data-skeleton
    >
      {children}
    </div>
  );
}
