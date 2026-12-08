// Detail card classes (legacy .po-stage / .po-panel / .po-nav), same two modes as classes.js.
import { base as btnBase, sizes, transition, variants } from '@/components/ui/Button/classes';
import { cn } from '@/utils/cn';

export const detailClasses = (mode) => {
  const page = mode === 'page';
  const tall = (a, b) => (page ? `${a} ${b}` : '');
  return {
    stage: cn(
      'relative overflow-hidden rounded-big border border-border bg-soft',
      page &&
        'desk-tall:flex desk-tall:min-h-0 desk-tall:flex-1 desk-tall:flex-col desk-taller:block desk-taller:flex-none',
    ),
    panel: cn(
      'po-panel grid min-h-[460px] grid-cols-1 gt-1100:min-h-0 [&[hidden]]:hidden',
      page &&
        'desk-tall:min-h-0 desk-tall:flex-1 desk-tall:grid-rows-[auto_minmax(0,1fr)] desk-tall:overflow-hidden desk-taller:flex-none desk-taller:grid-rows-[auto_auto] desk-taller:overflow-visible',
    ),
    media: cn(
      'po-media relative m-0 h-80 overflow-hidden bg-green-900 lt-760:h-[220px] gt-1100:aspect-[2/1] gt-1100:h-auto',
      page && 'desk-tall:aspect-[3/1]',
      "after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(30,25,21,.6)_0%,transparent_45%)] after:content-['']",
    ),
    mediaImg: 'absolute inset-0 size-full object-cover',
    caption:
      "absolute bottom-5 left-5 z-[2] inline-flex h-[34px] items-center gap-2 rounded-[999px] border border-[rgba(255,255,255,.35)] bg-[rgba(255,255,255,.16)] px-[14px] text-[13px] font-semibold text-white backdrop-blur-[10px] before:size-[7px] before:rounded-full before:bg-leaf before:content-['']",
    big: 'absolute top-[14px] right-5 z-[2] hidden font-head text-[72px] leading-none font-bold tracking-[-.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.6)] lt-760:top-3 lt-760:right-4 lt-760:text-[52px]',
    body: cn(
      'po-body flex flex-col px-12 pt-12 pb-10 lt-760:px-5 lt-760:pt-7 lt-760:pb-6 gt-1100:px-9 gt-1100:pt-8 gt-1100:pb-[30px]',
      page && 'desk-tall:min-h-0 desk-tall:overflow-y-auto desk-taller:min-h-0 desk-taller:overflow-visible',
    ),
    count: 'text-[13px] font-semibold tracking-[.08em] text-green-600 uppercase',
    title: cn(
      'mt-[10px] mb-[14px] text-[clamp(26px,2.4vw,34px)] leading-[1.15] font-medium tracking-[-.02em] phone:tracking-[-.015em]',
      page && 'desk-tall:mt-[6px] desk-tall:mb-2 desk-tall:text-[28px]',
    ),
    text: cn('max-w-[560px] text-[16.5px] text-muted', page && 'desk-tall:text-[14.5px] desk-tall:leading-[1.45]'),
    cols: cn(
      'mt-7 grid grid-cols-[1.2fr_1fr] gap-5 lt-760:grid-cols-1 gt-1100:mt-[22px] gt-1100:grid-cols-1 gt-1100:gap-[18px]',
    ),
    colHeading: cn('mb-3 text-[13px] font-medium tracking-[.06em] text-muted uppercase', page && 'desk-tall:mb-[6px]'),
    list: cn('grid list-none gap-[10px]', page && 'desk-tall:gap-[6px]'),
    item: cn(
      'po-check-li flex gap-[10px] text-[15px] leading-[1.45] text-[#3A3128]',
      page && 'desk-tall:text-[13.5px]',
    ),
    you: cn(
      'self-start rounded-small border border-border bg-white px-5 py-[18px] shadow-card',
      page && 'desk-tall:px-[14px] desk-tall:py-[10px]',
    ),
    youHeading: cn(
      'mb-3 flex items-center gap-2 text-[13px] font-medium tracking-[.06em] text-green-700 uppercase [&_svg]:size-4',
      page && 'desk-tall:mb-[6px]',
    ),
    youText: 'text-[15px] leading-[1.5] font-medium text-text',
    nav: cn(
      'flex items-center justify-between gap-4 border-t border-border bg-white px-12 py-[18px] lt-760:px-5 lt-760:py-[14px] gt-1100:px-9 gt-1100:py-4',
      page && 'desk-tall:flex-none',
    ),
    bar: 'h-1 max-w-[280px] flex-1 overflow-hidden rounded-[4px] bg-border',
    barFill: 'block h-full rounded-[4px] bg-green-600 [transition:width_.6s_var(--ease)]',
    // Prev/Next: outline and primary small buttons; the label hides on phones and the button turns round.
    navButton: (variant, motion) =>
      cn(
        btnBase,
        transition[motion],
        variants[variant],
        sizes.sm,
        'disabled:pointer-events-none disabled:opacity-40 lt-760:w-11 lt-760:px-0 [&_span]:lt-760:hidden',
      ),
  };
};
