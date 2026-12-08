import { SkeletonBar } from './SkeletonBar';

// Suspense fallback for a section of cards (Home: certifications, latest news): a heading, a line of
// intro and a row of card blocks, in the same shimmer as the route skeletons.
export function CardSkeleton({ cards = 4, label = 'Loading' }) {
  return (
    <section className="py-[clamp(32px,6vh,80px)]" aria-busy="true" aria-label={label}>
      <div className="wrap">
        <div className="mx-auto mb-12 flex flex-col items-center gap-[14px]">
          <SkeletonBar className="h-11 w-[min(520px,80%)]" />
          <SkeletonBar className="h-4 w-[min(640px,92%)]" />
        </div>
        <div className="flex flex-wrap gap-5">
          {Array.from({ length: cards }, (_, i) => (
            <SkeletonBar key={i} className="h-[300px] min-w-[220px] flex-1" />
          ))}
        </div>
      </div>
    </section>
  );
}
