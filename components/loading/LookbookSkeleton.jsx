import { StageBlock } from './StageBlock';

// Fallback for the lookbook section while its looks load: one shimmering stage at the stage's own height.
export function LookbookSkeleton() {
  return (
    <section aria-hidden="true" className="border-t border-border p-0">
      <StageBlock className="h-[680px] rounded-none lt-1180:h-[540px] gt-1180:h-[max(500px,calc(100svh-84px))] gt-1180:max-h-[1100px]" />
    </section>
  );
}
