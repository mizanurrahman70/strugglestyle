import { cn } from '@/utils/cn';

// One shimmering placeholder block (legacy `#sk i`): the cream gradient sweeping across.
export function SkeletonBar({ className, style }) {
  return (
    <i
      className={cn(
        'block [animation:sk_1.4s_linear_infinite] rounded-[12px] bg-[linear-gradient(100deg,#F3EEE4_30%,#FAF7F1_50%,#F3EEE4_70%)] bg-[length:300%_100%]',
        className,
      )}
      style={style}
      aria-hidden="true"
    />
  );
}
