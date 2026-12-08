// "Production Capacity" section classes (legacy .mfg, .mfg-visual, .caps on manufacturing.html).
export const mfgClasses = {
  section: 'mfg bg-soft',
  split: 'wrap grid grid-cols-[1.02fr_1fr] items-center gap-20 lt-960:grid-cols-[1fr] lt-960:gap-12',
  // The photo stack: main photo, inset photo and the "One quality system" badge.
  visual: 'group/vis rv relative pr-14 pb-14 lt-960:max-w-[620px] phone:pr-7 phone:pb-10',
  main: "relative aspect-[4/5] overflow-hidden rounded-big after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(30,25,21,.5)_0%,transparent_30%)] after:content-['']",
  mainImg: 'size-full object-cover [transition:transform_1.6s_var(--ease)] group-hover/vis:[transform:scale(1.04)]',
  label: 'absolute top-[22px] right-[22px] left-[22px] z-[2] flex items-center gap-3 text-white',
  labelIcon:
    'grid size-[42px] shrink-0 place-items-center rounded-[12px] border border-[rgba(255,255,255,.3)] bg-[rgba(255,255,255,.18)] backdrop-blur-[10px] [&_svg]:size-5',
  labelTitle: 'block font-head text-[18px] font-semibold',
  labelText: 'text-[13.5px] text-[rgba(255,255,255,.85)]',
  inset:
    'absolute right-0 bottom-0 aspect-square w-[48%] overflow-hidden rounded-std border-8 border-soft shadow-lg [&_img]:size-full [&_img]:object-cover',
  badge:
    'absolute bottom-[84px] left-6 z-[2] flex items-center gap-[14px] rounded-std bg-white px-5 py-4 shadow-lg phone:bottom-14 phone:left-[14px] phone:px-[14px] phone:py-3',
  ring: 'relative grid size-[46px] flex-none cursor-default place-items-center rounded-full bg-green-800 text-[13px] text-white [&_svg]:size-[22px]',
  badgeTitle: 'block font-head text-[16px]',
  badgeText: 'text-[13px] text-muted',
  title: 'mb-4 tracking-[-.01em] uppercase',
  text: 'mb-8 text-[16.5px] leading-[1.75] text-muted',
  // Capability figures: one labelled row of four per factory, then the combined total.
  caps: 'mb-9 grid grid-cols-[repeat(4,1fr)] gap-x-6 gap-y-[22px] border-t border-border pt-7 phone:grid-cols-[1fr_1fr]',
  capsRow: (first) =>
    'col-span-full -mb-[6px] flex items-baseline gap-[10px] text-[13px] text-muted ' +
    (first ? '' : 'pt-[22px] [border-top:1px_dashed_var(--border)] '),
  capsKind: 'font-head text-[12px] font-semibold tracking-[.14em] text-green-600 uppercase',
  capValue: 'block font-head text-[36px] leading-none font-semibold tracking-[-.03em] text-green-800',
  capLabel: 'mt-2 block text-[14px] text-muted',
  total: 'col-span-full rounded-small border border-border bg-white px-[18px] py-[14px] text-[14.5px] text-muted',
  totalValue: 'mr-1 font-head text-[18px] font-semibold text-green-800',
};
