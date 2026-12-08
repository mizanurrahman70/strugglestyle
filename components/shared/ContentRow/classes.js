// Text + image row (legacy .row on the Sustainability page).
export const rowClasses = {
  section: (soft, full) =>
    `${soft ? 'bg-soft' : 'bg-bg'}${full ? ' gt-960:flex gt-960:min-h-[calc(100svh-85px)] gt-960:items-center' : ''}`,
  grid: 'grid grid-cols-2 items-center gap-[72px] lt-960:grid-cols-1 lt-960:gap-10',
  copyTitle: 'mt-4 mb-5 text-balance',
  intro: 'max-w-[560px] text-[17px] leading-[1.75] text-muted',
  media: (flip) => `rv${flip ? ' order-first lt-960:order-none' : ''} lt-960:max-w-[620px]`,
  image: 'aspect-[4/3] w-full rounded-big object-cover shadow-lg',
  checks: 'mt-7 list-none border-t border-border',
  check: 'flex items-start gap-3 border-b border-border py-[14px] text-[16px] text-muted',
  checkIcon: 'mt-[2px] size-5 flex-none text-green-600',
  checkLead: 'font-semibold text-text',
  moreWrap:
    'grid max-w-[560px] grid-rows-[0fr] [transition:grid-template-rows_.45s_var(--ease)] data-[open]:grid-rows-[1fr]',
  morePara:
    'pt-[14px] text-[17px] leading-[1.75] text-muted opacity-0 [transition:opacity_.35s] group-data-[open]/more:opacity-100',
  moreButton:
    'mt-[14px] inline-flex items-center gap-[6px] border-b-2 border-orange py-1 text-[15px] font-semibold text-green-700 [transition:color_.2s] hover:text-green-800',
  moreIcon: 'size-[14px] [transition:transform_.3s_var(--ease)] group-data-[open]/more:[transform:rotate(180deg)]',
};
