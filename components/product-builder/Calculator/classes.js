// Calculator classes (legacy woven.html: .order, .fields, .field, .sum, .breakdown, .lines).
export const calcClasses = {
  root: 'mt-[30px] rounded-[20px] border border-line bg-[linear-gradient(180deg,#FBFCFA,#F4F7F5)] p-5 shadow-[0_1px_2px_rgba(15,31,23,.04),0_18px_40px_-28px_rgba(15,31,23,.35)] lt-760:p-4',
  head: 'mb-[14px] flex items-baseline justify-between gap-3 lt-760:flex-col lt-760:gap-1',
  title: 'font-head text-[16px] leading-[1.2] font-semibold',
  lead: 'text-right text-[11.5px] text-muted lt-760:text-left',
  form: 'grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[10px]',
  field: 'min-w-0',
  fieldWide: '[grid-column:1/-1]',
  label: 'mb-[5px] block text-[11.5px] font-semibold tracking-[.04em] text-muted uppercase',
  control:
    'flex h-11 items-center rounded-[11px] border border-[#D3D9D5] bg-white [transition:border-color_.2s,box-shadow_.2s] focus-within:border-green-600 focus-within:shadow-[0_0_0_3px_rgba(31,148,87,.15)]',
  controlBad: 'border-[#D9822B] focus-within:border-[#D9822B]',
  input:
    'h-full min-w-0 flex-1 border-0 bg-transparent px-3 font-body text-[14.5px] font-semibold text-text outline-0 [font-variant-numeric:tabular-nums]',
  select: 'cursor-pointer text-[13.5px] font-medium',
  unit: 'pr-3 text-[12px] text-muted',
  hint: 'mt-[5px] block text-[11.5px] text-[#B4541A]',
  tier: 'mt-[10px] text-[12px] text-green-700',
  sum: 'mt-4 flex items-end justify-between gap-3 border-t border-line pt-4',
  sumLabel: 'block text-[11.5px] text-muted',
  unitPrice:
    'font-head text-[34px] leading-[1.05] font-bold tracking-[-.02em] [font-variant-numeric:tabular-nums] [&_small]:inline [&_small]:font-body [&_small]:text-[13px] [&_small]:font-medium [&_small]:tracking-[0] [&_small]:text-muted',
  total:
    'text-right [&_b]:block [&_b]:font-head [&_b]:text-[17px] [&_b]:leading-[1.2] [&_b]:font-semibold [&_b]:[font-variant-numeric:tabular-nums]',
  breakdown: 'group/breakdown mt-3',
  summary:
    "flex cursor-pointer list-none items-center gap-[6px] text-[12.5px] font-semibold text-muted [&::-webkit-details-marker]:hidden after:size-[6px] after:[border:solid_currentColor] after:[border-width:0_1.5px_1.5px_0] after:[transform:rotate(45deg)_translateY(-2px)] after:[transition:transform_.25s] after:content-[''] group-open/breakdown:after:[transform:rotate(-135deg)_translateY(-2px)]",
  lines: 'mt-[10px] grid grid-cols-[1fr_auto] gap-x-4 gap-y-[7px] text-[12.5px]',
  lineLabel: 'text-muted',
  lineValue: 'text-right [font-variant-numeric:tabular-nums]',
  neg: 'text-green-700',
  pos: 'text-[#B4541A]',
  order: 'mt-4 h-[54px] w-full text-[15.5px]',
  note: 'mt-[10px] text-center text-[11px] text-muted',
};
