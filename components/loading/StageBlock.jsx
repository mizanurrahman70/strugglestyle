import { cn } from '@/utils/cn';

// A shimmering block with the lookbook stage's 24px corners; size it with `className`.
// Route skeleton classes (legacy js/skeleton.js: the `#sk` overlay). It sits over the page below the
// header (z-40 under the header's z-50) and ignores the pointer.
export function StageBlock({ className }) {
  return (
    <i
      className={cn(
        'block [animation:sk_1.4s_linear_infinite] rounded-[12px] bg-[linear-gradient(100deg,#F3EEE4_30%,#FAF7F1_50%,#F3EEE4_70%)] [background-size:300%_100%]',
        'rounded-[24px]',
        className,
      )}
    />
  );
}
