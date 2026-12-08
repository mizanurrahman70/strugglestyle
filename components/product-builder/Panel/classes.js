// Product panel classes (legacy woven.html: .panel, .crumbs, .opt, .fabrics, .garments, .colour-rows).
const focus = 'focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2';

export const panelClasses = {
  panel: 'pt-8 pr-[clamp(24px,4vw,64px)] pb-12 pl-[clamp(24px,4vw,64px)] lt-760:px-4 lt-760:pt-5 lt-760:pb-10',
  crumbs: 'flex gap-[6px] text-[12px] text-muted [&_a:hover]:text-text',
  title: 'mt-[18px] mb-[6px] font-head text-[clamp(24px,2.3vw,30px)] leading-[1.15] font-semibold tracking-[-.02em]',
  code: 'text-[12px] tracking-[.08em] text-muted [font-variant-numeric:tabular-nums]',
  group: 'mt-[26px]',
  groupHead:
    'mb-3 flex items-baseline justify-between text-[13px] font-semibold [&_span]:font-normal [&_span]:text-muted',
};

export const garmentClasses = {
  grid: 'grid grid-cols-3 gap-[10px] lt-760:gap-2',
  tile: `group/gar relative aspect-[4/5] min-w-0 text-left ${focus}`,
  pic:
    'absolute inset-0 overflow-hidden rounded-[16px] bg-[linear-gradient(180deg,#F6F5F1,#ECEAE3)] [outline:1.5px_solid_transparent] outline-offset-2 [transition:outline-color_.2s,box-shadow_.3s] ' +
    'group-hover/gar:shadow-[0_16px_28px_-18px_rgba(15,31,23,.55)] group-aria-pressed/gar:[outline-color:var(--text)] group-aria-pressed/gar:shadow-[0_18px_30px_-18px_rgba(15,31,23,.5)]',
  image:
    'absolute top-1/2 left-1/2 h-[calc(var(--z)*100%)] w-auto max-w-none [transform:translate(-50%,calc(var(--y)*-1))] [transition:transform_.7s_var(--ease)] ' +
    'group-hover/gar:[transform:translate(-50%,calc(var(--y)*-1))_scale(1.04)]',
  name: 'absolute bottom-[10px] left-[10px] rounded-[999px] bg-[rgba(255,255,255,.9)] px-[11px] py-[5px] text-[12px] font-semibold whitespace-nowrap backdrop-blur-[8px] [transition:opacity_.3s]',
  tick:
    'absolute top-[10px] right-[10px] grid size-6 place-items-center rounded-full bg-text text-white opacity-0 [transform:scale(.5)] [transition:opacity_.2s,transform_.3s_var(--spring)] [&_svg]:size-3 ' +
    'group-aria-pressed/gar:opacity-100 group-aria-pressed/gar:[transform:none]',
};

export const fabricClasses = {
  grid: 'grid grid-cols-[1fr_1fr] gap-[10px]',
  card: `relative flex items-center gap-3 rounded-[14px] border border-line py-2 pr-3 pl-2 text-left [transition:border-color_.2s,box-shadow_.2s] hover:border-[#B9C2BD] aria-checked:border-text aria-checked:shadow-[inset_0_0_0_1px_var(--text)] ${focus}`,
  texture:
    'size-[52px] flex-none rounded-[10px] [background:var(--t)_center/cover] shadow-[inset_0_0_0_1px_rgba(0,0,0,.08)]',
  name: 'block text-[13.5px] leading-[1.25] font-semibold',
  note: 'text-[12px] text-muted',
};

export const colourRowClasses = {
  rows: 'grid gap-2',
  row: 'flex items-center justify-between gap-3 rounded-[14px] border border-line bg-white py-[7px] pr-[10px] pl-[14px]',
  who: 'text-[13px] font-semibold [&_small]:block [&_small]:text-[11.5px] [&_small]:font-normal [&_small]:text-muted',
  swatches: 'flex flex-wrap justify-end gap-[6px]',
  swatch: 'size-7',
};
