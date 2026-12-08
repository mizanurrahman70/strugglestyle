import { cn } from '@/utils/cn';

// Swatch studio classes (legacy "4b. Swatch studio"). Every swatch element reads `--c` (colour while the
// photo loads) and `--img` (the photo) from its style. Runtime state is a data attribute: `data-on`
// (meter bar), `data-zoom` (loupe), `aria-pressed` (picker and colour dots).
const fabric = 'bg-(color:--c) bg-(image:--img) bg-cover bg-center';
// Pinked edge plus a soft sheen over the weave.
const swFab =
  `${fabric} relative block [clip-path:url(#pinked)] after:pointer-events-none after:absolute after:inset-0 after:content-[''] ` +
  'after:bg-[radial-gradient(120%_90%_at_15%_0%,rgba(255,255,255,.14),transparent_55%),linear-gradient(160deg,transparent_60%,rgba(0,0,0,.12))]';

export const studioClasses = {
  section: 'bg-soft',
  grid:
    'wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] grid-rows-[auto_auto_1fr] gap-x-[72px] ' +
    "[grid-template-areas:'head_stage'_'picker_stage'_'kit_stage'] " +
    "lt-1180:grid-cols-[minmax(0,1fr)] lt-1180:[grid-template-areas:'head'_'picker'_'stage'_'kit']",
  head: 'rv [grid-area:head]',
  title: 'mb-4',
  lead: 'lead mb-8',
  note: 'wrap mt-10! text-[13px] text-muted',
  defs: 'absolute',
  // Picker
  picker:
    'sw-picker rv mb-6 grid grid-cols-4 gap-[10px] [grid-area:picker] ' +
    'phone:-mx-4 phone:mb-5 phone:auto-cols-[104px] phone:grid-flow-col phone:grid-cols-none phone:overflow-x-auto phone:px-4 phone:pt-1 phone:pb-2 phone:[scrollbar-width:none]',
  thumb: 'th group/th flex flex-col gap-[14px] rounded-small p-2 text-left',
  fabSh:
    'fab-sh relative block [filter:drop-shadow(0_6px_10px_rgba(33,28,22,.16))] [transition:transform_.45s_var(--ease)]',
  thumbFabSh: 'group-hover/th:[transform:perspective(420px)_rotateX(12deg)_translateY(-3px)]',
  thumbFab: cn(swFab, 'aspect-square'),
  thumbCode: 'block text-[11px] font-semibold tracking-[.08em] text-green-600',
  thumbName: 'block text-[13px] leading-[1.3] font-semibold group-aria-pressed/th:text-green-800',
  // Card
  stage: 'rv self-center [grid-area:stage] lt-1180:mb-6',
  card: 'relative rounded-big bg-white px-7 pt-6 pb-7 shadow-lg phone:px-[18px] phone:pt-5 phone:pb-[22px]',
  hole: 'absolute top-[25px] left-7 size-4 rounded-full bg-soft shadow-[inset_0_1px_3px_rgba(33,28,22,.25)] phone:top-[21px] phone:left-[18px]',
  cardTop:
    'mb-6 flex items-center justify-between gap-3 pb-[18px] pl-[30px] text-[11.5px] tracking-[.18em] text-green-800 [border-bottom:1.5px_dashed_var(--border)]',
  brand: 'font-head font-extrabold',
  code: 'text-muted tabular-nums',
  body: 'grid grid-cols-2 items-start gap-7 phone:grid-cols-1 phone:gap-5',
  big: cn(swFab, 'group/big aspect-square cursor-crosshair'),
  dye: `${fabric} pointer-events-none absolute inset-0`,
  page: cn(swFab, 'pointer-events-none absolute inset-0 z-[3] [transform-origin:50%_0]'),
  loupe:
    'pointer-events-none absolute top-0 left-0 z-[2] size-[150px] overflow-hidden rounded-full border-[3px] border-white opacity-0 ' +
    'shadow-[0_10px_30px_-6px_rgba(0,0,0,.45)] [transition:opacity_.2s] group-data-[zoom]/big:opacity-100',
  loupeInner: 'absolute top-0 left-0 [transform-origin:0_0]',
  label:
    'absolute bottom-4 left-4 z-[1] rounded-[3px] bg-white px-[9px] py-[5px] text-[10.5px] font-semibold tracking-[.1em] text-green-800 shadow-[0_1px_3px_rgba(0,0,0,.15)]',
  hint: 'mt-[14px] flex items-center justify-center gap-[6px] text-[12.5px] text-muted touch:hidden [&_svg]:size-[15px]',
  // Info
  cat: 'text-[12px] font-semibold tracking-[.08em] text-green-600 uppercase',
  name: 'mt-1 mb-[14px] text-[23px]',
  specs: 'mb-4 grid grid-cols-[auto_1fr] gap-x-[14px] gap-y-[6px] text-[13.5px]',
  specTerm: 'text-muted',
  specValue: 'font-medium',
  meter: 'mb-[6px] grid grid-cols-[58px_1fr] items-center gap-[10px] text-[12.5px] text-muted',
  meterBars: 'flex gap-1',
  meterBar: 'h-[6px] flex-1 rounded-[3px] bg-border [transition:background_.3s] data-[on]:bg-green-600',
  colours: 'mt-[18px] mb-4',
  coloursLabel: 'mb-[10px] text-[13px] text-muted',
  coloursName: 'font-semibold text-text',
  dots: 'flex gap-[10px]',
  dot:
    'size-[30px] rounded-full bg-(color:--c) shadow-[inset_0_0_0_1px_rgba(0,0,0,.14)] [transition:transform_.2s_var(--ease),box-shadow_.2s] ' +
    'hover:[transform:scale(1.1)] aria-pressed:shadow-[0_0_0_2px_#fff,0_0_0_4px_var(--green-700)]',
  uses: 'mb-5 flex flex-wrap gap-[6px]',
  use: 'inline-flex h-7 items-center rounded-[999px] bg-green-100 px-3 text-[12.5px] font-semibold text-green-700',
  add: 'w-full disabled:cursor-not-allowed disabled:opacity-50',
  added: 'bg-none! bg-green-100! text-green-800! shadow-none!',
  // Kit tray
  kit: 'kit rv self-start rounded-std border border-border bg-white px-[22px] pt-5 pb-[22px] [grid-area:kit] phone:px-4 phone:py-[18px]',
  kitHead: 'mb-[14px] flex items-baseline justify-between',
  kitTitle: 'text-[17px]',
  kitCount: 'text-[13px] text-muted tabular-nums',
  slots: 'mb-[18px] grid list-none grid-cols-6 gap-[10px] phone:gap-2',
  slot: 'group/slot relative aspect-square rounded-[10px] border-[1.5px] border-dashed border-[#E0CFA8]',
  slotFull: 'border-transparent',
  slotPop: '[animation:pop_.4s_var(--ease)]',
  slotFab: cn(swFab, 'absolute inset-0 [transition:opacity_.2s]'),
  remove:
    'absolute -top-2 -right-2 z-[1] size-[22px] rounded-full bg-text text-[14px] leading-[22px] text-white opacity-0 [transform:scale(.7)] ' +
    '[transition:opacity_.2s,transform_.2s] group-hover/slot:opacity-100 group-hover/slot:[transform:none] focus-visible:opacity-100 focus-visible:[transform:none] touch:opacity-100 touch:[transform:none]',
  kitCta:
    'w-full aria-disabled:pointer-events-none aria-disabled:[background:var(--border)] aria-disabled:text-muted aria-disabled:shadow-none',
  // The swatch in flight to its slot (created outside React, so the full class string lives here).
  fly: cn(swFab, 'pointer-events-none fixed z-[60]'),
};
