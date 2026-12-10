import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { cn } from '@/utils/cn';
import { pick } from '@/utils/pick';

// Previous / next buttons with the progress bar between them.
export function StepNav({ intro, current, count, mode, onGo }) {
  const last = count - 1;
  return (
    <div
      data-editor-live
      className={pick(mode, {
        page: 'flex items-center justify-between gap-4 border-t border-border bg-white px-12 py-[18px] lt-760:px-5 lt-760:py-[14px] gt-1100:px-9 gt-1100:py-4 desk-tall:flex-none',
        home: 'flex items-center justify-between gap-4 border-t border-border bg-white px-12 py-[18px] lt-760:px-5 lt-760:py-[14px] gt-1100:px-9 gt-1100:py-4',
      })}
    >
      <button
        type="button"
        className={cn(
          'inline-flex items-center justify-center gap-[10px] rounded-[999px] font-semibold whitespace-nowrap [transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s] [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
          'border-0 bg-green-100 text-text hover:bg-[#EBDDBB]',
          'h-[44px] px-5 text-[14px] disabled:pointer-events-none disabled:opacity-40 lt-760:w-11 lt-760:px-0 [&_span]:lt-760:hidden',
        )}
        id="po-prev"
        aria-label="Previous stage"
        disabled={current === 0}
        onClick={() => onGo(current - 1)}
      >
        <ArrowRightIcon style={{ transform: 'scaleX(-1)' }} />
        <span>{intro.prev}</span>
      </button>
      <div className={'h-1 max-w-[280px] flex-1 overflow-hidden rounded-[4px] bg-border'} aria-hidden="true">
        <i
          className={'block h-full rounded-[4px] bg-green-600 [transition:width_.6s_var(--ease)]'}
          style={{ width: `${(current / last) * 100}%` }}
        />
      </div>
      <button
        type="button"
        className={cn(
          'inline-flex items-center justify-center gap-[10px] rounded-[999px] font-semibold whitespace-nowrap [transition:background_.25s,color_.25s,border-color_.25s,transform_.25s_var(--ease),box-shadow_.25s] [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] hover:[&_svg]:[transform:translateX(3px)]',
          'bg-[linear-gradient(180deg,#D6B262,#C49B45)] text-green-900 hover:bg-[linear-gradient(180deg,#CBA552,#B58C38)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)]',
          'h-[44px] px-5 text-[14px] disabled:pointer-events-none disabled:opacity-40 lt-760:w-11 lt-760:px-0 [&_span]:lt-760:hidden',
        )}
        id="po-next"
        aria-label="Next stage"
        disabled={current === last}
        onClick={() => onGo(current + 1)}
      >
        <span>{intro.next}</span>
        <ArrowRightIcon />
      </button>
    </div>
  );
}
