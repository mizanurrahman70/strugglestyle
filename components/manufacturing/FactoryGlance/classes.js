// "Our factories at a glance" classes (legacy .glance, .gl-*, .glance-grid, .cert-logos).
// The slider stage is a grid with named areas; on phones the arrows drop beside the dots.
export const glanceClasses = {
  section: 'glance bg-soft',
  head: 'rv mb-12 flex flex-col flex-wrap items-center justify-between gap-0 text-center',
  title: 'mb-[14px] max-w-none',
  lead: 'lead mx-auto text-balance',
  stage:
    "grid grid-cols-[48px_minmax(0,1fr)_48px] gap-x-7 [grid-template-areas:'prev_slides_next'_'._dots_.'] phone:gap-x-3 phone:[grid-template-areas:'slides_slides_slides'_'prev_dots_next']",
  slides: 'rv [grid-area:slides]',
  arrow:
    'grid size-12 self-center place-items-center rounded-full border-0 bg-green-100 text-green-800 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 phone:mt-8 [&_svg]:size-5',
  prev: '[grid-area:prev]',
  next: '[grid-area:next]',
  dots: 'mt-12 flex h-12 items-center gap-1 justify-self-center rounded-[999px] border border-border bg-white px-[10px] [grid-area:dots] phone:mt-8',
  dot: "relative grid h-10 w-8 place-items-center rounded-[999px] [transition:width_.4s_var(--ease)] before:h-[10px] before:w-[10px] before:rounded-[999px] before:bg-[rgba(140,107,39,.28)] before:[transition:width_.4s_var(--ease),background_.25s] before:content-[''] hover:before:bg-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 aria-[current=true]:w-16 aria-[current=true]:before:w-12 aria-[current=true]:before:bg-green-700",
  panel:
    'grid grid-cols-[minmax(0,.9fr)_minmax(0,1.3fr)] items-start gap-14 [transition:opacity_.25s_ease,transform_.25s_ease] [&[hidden]]:hidden lt-1100:grid-cols-[1fr] lt-1100:gap-8',
  panelLeaving: 'opacity-0 [transform:translateX(var(--dx,0px))]',
  panelEnter: '[animation:glIn_.5s_var(--ease)]',
  card: "relative rounded-big border border-border bg-white p-9 before:pointer-events-none before:absolute before:inset-[10px] before:rounded-[calc(var(--r-lg)_-_8px)] before:border before:border-dashed before:border-[rgba(140,107,39,.28)] before:content-[''] phone:px-[22px] phone:py-7",
  cardTitle: 'mb-3 text-[clamp(26px,2.4vw,32px)]',
  cardText: 'text-[15.5px] text-muted',
  nums: 'my-7 grid grid-cols-[repeat(3,1fr)] gap-4 border-y border-border py-6',
  numValue: 'block font-head text-[36px] leading-none font-semibold tracking-[-.03em] text-green-800 phone:text-[24px]',
  numLabel: 'mt-2 block text-[14px] text-muted',
  certs: 'flex flex-wrap items-center gap-2',
  certsLabel: 'mb-[2px] w-full text-[13.5px] font-semibold',
  pending:
    'inline-flex h-[30px] items-center rounded-[999px] border border-dashed border-border bg-soft px-3 text-[13px] font-medium text-muted',
  logos: 'flex w-full list-none items-center gap-[10px] phone:gap-[6px]',
  logo: (size) =>
    'flex min-w-0 flex-[1_1_0] justify-center ' + (size === 'xw' ? 'grow-[2.4]' : size === 'w' ? 'grow-[1.6]' : ''),
  logoImg: 'h-auto max-h-[36px] w-auto max-w-full',
  grid: 'grid grid-cols-[1fr_1fr] border-t border-border lt-760:grid-cols-[1fr]',
  gridItem: 'border-b border-border pt-[22px] pr-6 pb-[22px] pl-0',
  term: 'text-[13.5px] font-medium text-green-700',
  desc: 'mt-1 font-body text-[17px] leading-[1.45] font-normal text-text',
};
