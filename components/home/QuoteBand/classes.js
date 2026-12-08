// Quote band classes (legacy .rfq, .rfq-grid, .rfq-copy, .rfq-btns, .rfq-list, .rfq-contact).
export const quoteClasses = {
  section: 'relative isolate overflow-hidden bg-soft py-[104px] phone:py-20',
  leaf: 'pointer-events-none absolute right-[-70px] bottom-[-90px] z-[-1] w-[380px] text-green-600 opacity-[.07] [transform:rotate(160deg)]',
  grid: 'wrap grid grid-cols-[1.1fr_1fr] items-center gap-20 lt-960:grid-cols-1 lt-960:gap-12',
  title: 'mb-[18px] text-[clamp(34px,4vw,52px)] text-balance',
  text: 'max-w-[480px] text-[18px] text-muted',
  buttons: 'mt-8 flex flex-wrap gap-3',
  listTitle: 'mb-[14px] text-[17px]',
  item: 'flex items-center gap-3 border-b border-border py-3 text-[16px] [&_svg]:size-[18px] [&_svg]:flex-none [&_svg]:text-green-600',
  contact: 'mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px] text-muted',
  contactLink: 'font-medium text-text hover:text-green-600',
};
