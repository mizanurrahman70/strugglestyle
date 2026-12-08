// Process section classes translated from legacy/manufacturing.html (page) and legacy/index.html (home).
// Two modes: `page` fills the screen below the header on desktop, with extra rules for tall desktop
// screens (desk-tall / desk-taller); `home` is a plain section. Where a legacy `.po-side .x` rule
// (higher specificity) overrides a later `.x` rule, only the winning declaration is kept.
import { cn } from '@/utils/cn';

export const processClasses = (mode) => {
  const page = mode === 'page';
  return {
    section: page
      ? 'po-sec bg-bg min-h-[calc(100svh-var(--header-h))] pt-8 pb-16 lt-760:pt-6 lt-760:pb-14 desk-tall:h-[calc(100svh-var(--header-h))] desk-tall:min-h-0 desk-tall:overflow-hidden desk-tall:py-4'
      : 'po-sec bg-bg py-28 lt-760:pt-[72px] lt-760:pb-20',
    wrap: page ? 'wrap desk-tall:flex desk-tall:h-full desk-tall:flex-col' : 'wrap',
    head: page
      ? 'rv mb-8 grid grid-cols-1 justify-items-center gap-[14px] text-center lt-1100:gap-5 lt-760:mb-7 lt-760:gap-[14px] desk-tall:mb-4 desk-tall:gap-2'
      : 'rv mb-14 grid grid-cols-1 justify-items-center gap-[18px] text-center lt-1100:gap-5',
    title: page
      ? 'mt-2 max-w-none text-[clamp(32px,3.6vw,48px)] font-medium leading-[1.1] tracking-[-.02em] text-balance phone:tracking-[-.015em] desk-tall:mt-0 desk-tall:text-[clamp(28px,3vw,40px)]'
      : 'm-0 max-w-none font-medium leading-[1.1] tracking-[-.02em] text-balance phone:tracking-[-.015em]',
    lead: page
      ? 'lead mx-auto max-w-[860px] leading-[1.7] text-balance desk-tall:text-[15px] desk-tall:leading-[1.45]'
      : 'lead mx-auto max-w-[860px] leading-[1.7] text-balance',
    layout: page
      ? 'grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start gap-12 lt-1100:grid-cols-[minmax(0,1fr)] lt-1100:gap-10 gt-1100:items-stretch desk-tall:min-h-0 desk-tall:flex-1 desk-tall:grid-rows-[minmax(0,1fr)] desk-tall:items-stretch desk-tall:gap-7'
      : 'grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start gap-12 lt-1100:grid-cols-[minmax(0,1fr)] lt-1100:gap-10',
    flowWrap: page
      ? 'rv lt-760:hidden gt-1100:flex desk-tall:h-full desk-tall:min-h-0 desk-tall:overflow-auto'
      : 'rv lt-760:hidden',
    side: page
      ? 'sticky top-[108px] lt-1100:static desk-tall:flex desk-tall:min-h-0 desk-taller:block desk-taller:self-start'
      : 'sticky top-[108px] lt-1100:static',
    flow: cn(
      'relative grid grid-cols-[minmax(0,1fr)_136px_minmax(0,1fr)] gap-y-14 [grid-template-areas:"root_root_root"_"l1_gate_l2"_"end_end_end"]',
      page && 'gt-1100:h-full gt-1100:content-between desk-tall:gap-y-6 desk-taller:gap-y-14',
    ),
    lines: 'pointer-events-none absolute inset-0 z-[1] size-full overflow-visible',
    path: 'fill-none stroke-[#E2D3B2] stroke-2 [stroke-linecap:round] [stroke-linejoin:round] [transition:stroke_.4s]',
    pathDone: 'stroke-green-600',
    lane: cn(
      'flex flex-col gap-[30px] rounded-std border-[1.5px] border-dashed border-[#E6D7B5] bg-soft p-4',
      page && 'desk-tall:gap-[14px] desk-tall:p-3 desk-taller:gap-[30px] desk-taller:p-4',
    ),
    laneArea: { 1: '[grid-area:l1]', 2: '[grid-area:l2]' },
    laneHead: '-mt-[2px] -mb-3 flex items-center gap-[10px] px-1',
    laneIcon: 'grid size-[30px] flex-none place-items-center rounded-[9px] bg-green-100 text-green-700 [&_svg]:size-4',
    laneTitle: 'block font-head text-[14.5px] leading-[1.2] font-medium text-green-800',
    laneTeam: 'block text-[12.5px] text-muted',
    node: cn(
      'relative z-[2] grid w-full grid-cols-[52px_minmax(0,1fr)] items-center gap-3 rounded-[16px] border-[1.5px] border-border bg-white py-[10px] pr-[14px] pl-[10px] text-left shadow-card',
      '[transition:border-color_.25s,box-shadow_.25s,transform_.25s_var(--ease)] hover:[transform:translateY(-2px)] hover:border-green-600',
      'data-[on]:border-green-700 data-[on]:shadow-[0_0_0_4px_var(--green-100),var(--shadow-lg)]',
      page &&
        'desk-tall:grid-cols-[40px_minmax(0,1fr)] desk-tall:gap-2 desk-tall:py-2 desk-tall:pr-[10px] desk-tall:pl-2 desk-taller:grid-cols-[52px_minmax(0,1fr)] desk-taller:gap-3 desk-taller:py-[10px] desk-taller:pr-[14px] desk-taller:pl-[10px]',
    ),
    nodeTerm: cn(
      'w-[min(340px,100%)] justify-self-center py-3 pr-[18px] pl-3',
      page &&
        'desk-tall:py-[10px] desk-tall:pr-[14px] desk-tall:pl-[10px] desk-taller:py-3 desk-taller:pr-[18px] desk-taller:pl-3',
    ),
    nodeImg: cn('size-[52px] rounded-[11px] object-cover', page && 'desk-tall:size-10 desk-taller:size-[52px]'),
    nodeIcon: cn(
      'grid size-[52px] place-items-center rounded-[14px] bg-green-700 text-white [&_svg]:size-6',
      page && 'desk-tall:size-10 desk-taller:size-[52px]',
    ),
    nodeNumber: 'block font-head text-[12px] font-semibold tracking-[.06em] text-green-600',
    nodeNumberTerm:
      'mb-1 inline-flex h-5 items-center rounded-[999px] bg-green-100 px-2 font-head text-[11px] font-semibold tracking-[.08em] text-green-700',
    nodeTitle: cn(
      'block font-head text-[15px] leading-[1.25] font-medium text-text',
      page && 'desk-tall:text-[13px] desk-taller:text-[15px]',
    ),
    nodeSub: cn(
      'mt-[2px] block text-[12.5px] leading-[1.35] text-muted not-italic',
      page && 'desk-tall:text-[11.5px] desk-taller:text-[12.5px]',
    ),
    rootArea: '[grid-area:root]',
    endArea: '[grid-area:end]',
    gate: 'relative z-[2] w-24 self-center justify-self-center rounded-[14px] border-[1.5px] border-border bg-white px-2 py-[10px] text-center text-[11.5px] leading-[1.35] text-muted [grid-area:gate] [transition:border-color_.3s,color_.3s] data-[done]:border-green-600',
    gateIcon: 'mx-auto mb-1 size-4 text-green-600',
    gateTitle: 'mb-[2px] block font-head text-[12px] font-medium text-green-800',
    // Mobile chip rail (≤760px)
    rail: 'hidden list-none lt-760:-mx-4 lt-760:mb-6 lt-760:flex lt-760:snap-x lt-760:snap-mandatory lt-760:gap-2 lt-760:overflow-x-auto lt-760:px-4 lt-760:pt-1 lt-760:pb-2 lt-760:[scroll-padding-inline:16px] lt-760:[scrollbar-width:none]',
    railItem: 'lt-760:flex-none lt-760:snap-start',
    step: 'group/step relative z-[1] flex w-full flex-col items-center gap-3 px-1 pb-1 text-center lt-760:h-11 lt-760:flex-row lt-760:gap-2 lt-760:rounded-[999px] lt-760:border lt-760:border-border lt-760:bg-white lt-760:pr-4 lt-760:pb-0 lt-760:pl-[6px] lt-760:aria-selected:border-green-700',
    stepDot: [
      'grid size-12 place-items-center rounded-full border-2 border-border bg-white font-head text-[15px] font-semibold text-muted',
      '[transition:background_.3s,border-color_.3s,color_.3s,transform_.3s_var(--ease),box-shadow_.3s]',
      'lt-760:size-8 lt-760:border-[1.5px] lt-760:text-[13px]',
      'group-hover/step:border-green-600 group-hover/step:text-green-700',
      'group-data-[done]/step:border-green-600 group-data-[done]/step:bg-green-100 group-data-[done]/step:text-green-700',
      'group-aria-selected/step:border-green-700 group-aria-selected/step:bg-green-700 group-aria-selected/step:text-white group-aria-selected/step:shadow-[0_0_0_6px_var(--green-100)] group-aria-selected/step:[transform:scale(1.08)]',
      'lt-760:group-aria-selected/step:shadow-none lt-760:group-aria-selected/step:[transform:none]',
    ].join(' '),
    stepLabel:
      'text-[14px] leading-[1.3] font-semibold text-muted [transition:color_.3s] lt-1100:text-[13px] lt-760:whitespace-nowrap group-data-[done]/step:text-text group-aria-selected/step:text-text',
  };
};
