// Quote side cards (legacy quote.html: .q-side, .q-card, .q-sel, .q-steps, .q-contact).
const card = 'rounded-[20px] border border-border bg-white p-6';

export const sideClasses = {
  side: 'sticky top-[108px] grid gap-4 lt-1024:static lt-1024:grid-cols-[repeat(2,minmax(0,1fr))] phone:grid-cols-[1fr]',
  card,
  title: 'mb-[14px] text-[16px]',
  selection: `${card} block border-green-900 bg-green-900 text-[rgba(255,255,255,.75)] lt-1024:[grid-column:1/-1]`,
  selTitle: 'flex items-center justify-between text-white',
  selBadge:
    'rounded-[999px] bg-[rgba(212,175,95,.16)] px-[10px] py-1 font-body text-[11px] font-semibold tracking-[.06em] text-leaf uppercase',
  list: 'grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13.5px]',
  term: 'text-[rgba(255,255,255,.55)]',
  value: 'text-right font-medium text-white',
  estimate: 'mt-[14px] flex items-baseline justify-between border-t border-[rgba(255,255,255,.12)] pt-[14px]',
  estimateValue: 'font-head text-[26px] text-white',
  steps: 'grid list-none gap-[14px] [counter-reset:s]',
  step:
    'grid grid-cols-[30px_1fr] gap-3 text-[13.5px] text-muted ' +
    'before:grid before:size-[30px] before:place-items-center before:rounded-full before:border before:border-border ' +
    'before:text-[12.5px] before:font-semibold before:text-green-700 before:[counter-increment:s] before:content-[counter(s)]',
  stepTitle: 'block text-[14px] text-text',
  contactLink:
    'flex items-center gap-[10px] border-b border-border py-[10px] text-[14px] font-medium last:border-b-0 [&_svg]:size-[18px] [&_svg]:text-green-700',
};
