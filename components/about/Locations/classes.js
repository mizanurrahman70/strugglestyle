// "Find our offices": office list and live map (legacy .loc-*).
export const locClasses = {
  section: 'loc-sec border-t border-border bg-soft',
  head: 'rv mb-12 flex flex-col items-center justify-center gap-4 text-center',
  title: 'mt-4 text-text',
  lead: 'lead mx-auto max-w-[520px] text-[#4A4237]',
  grid: 'grid grid-cols-[minmax(0,.85fr)_minmax(0,1.6fr)] items-stretch gap-8 lt-960:grid-cols-[1fr]',
  list: 'rv grid list-none content-start gap-[14px]',
  item: 'group/loc grid w-full grid-cols-[44px_1fr] gap-x-4 gap-y-1 rounded-std border-0 bg-white p-[22px] text-left phone:grid-cols-[40px_1fr] phone:p-[18px]',
  icon: 'row-span-3 grid size-11 place-items-center rounded-[12px] bg-green-100 text-green-700 [transition:background_.25s,color_.25s] [&_svg]:size-5',
  name: "relative justify-self-start pb-2 font-head text-[18px] font-semibold tracking-[-.01em] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:origin-left after:rounded-[2px] after:bg-orange after:content-[''] after:[transform:scaleX(0)] after:[transition:transform_.35s_var(--ease)] group-hover/loc:after:[transform:scaleX(1)] group-aria-pressed/loc:after:[transform:scaleX(1)]",
  place: 'text-[13px] font-semibold text-green-700 not-italic',
  address: 'text-[14.5px] leading-[1.55] text-[#4A4237]',
  map: 'rv relative min-h-[460px] overflow-hidden rounded-big bg-green-100 shadow-lg lt-960:min-h-[380px] phone:min-h-[320px]',
  frame: 'absolute inset-0 size-full border-0',
  open: 'absolute bottom-4 left-4 z-[2] inline-flex h-[42px] items-center gap-2 rounded-[999px] bg-white px-[18px] text-[14px] font-semibold text-green-800 shadow-card [transition:background_.2s,color_.2s] hover:bg-green-700 hover:text-white [&_svg]:size-[15px]',
};
