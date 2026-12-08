// Title band classes (legacy .page-title on About, Sustainability, News and Article; each page's own CSS).
const rule = 'mx-auto mt-7 block h-[6px] w-24 rounded-[3px] bg-orange';
const band = 'border-b border-border bg-soft text-center';

export const titleClasses = {
  // About: title with an emphasised word, then the rule. Smaller h1 on tall desktop screens.
  about: {
    section: `${band} pt-[100px] pb-16 phone:pt-[88px] phone:pb-12`,
    h1: 'mx-auto max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance desk-tall:text-[clamp(28px,3vw,40px)]',
    em: 'not-italic text-green-700',
    rule,
  },
  // News list: title, lead, rule.
  news: {
    section: `${band} pt-[100px] pb-16 phone:pt-[88px] phone:pb-12`,
    h1: 'mx-auto mb-[14px] max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance',
    lead: 'lead mx-auto max-w-[640px]',
    rule,
  },
  // Article: category tag and date above the title, a muted lead, rule.
  article: {
    section: `${band} pt-[100px] pb-16 phone:pt-[88px] phone:pb-12`,
    eyebrow: 'mb-4 flex items-center justify-center gap-[14px] text-[13px] text-muted',
    tag: 'rounded-[999px] bg-green-100 px-[11px] py-1 text-[12px] font-semibold text-green-700',
    time: '[font-variant-numeric:tabular-nums]',
    h1: 'mx-auto mb-[14px] max-w-[22ch] text-[clamp(32px,3.6vw,48px)] leading-[1.12] tracking-[-.03em] text-balance',
    lead: 'lead mx-auto max-w-[720px] text-[18px] text-muted text-pretty phone:text-[16px]',
    rule,
  },
  // Sustainability: title + lead in a centred grid; the focus links follow as children.
  sustainability: {
    section: 'border-b border-border bg-soft pt-[84px] pb-24 phone:pt-[72px] phone:pb-16',
    head: 'grid grid-cols-1 justify-items-center gap-5 text-center lt-960:gap-4',
    h1: 'mt-4 text-[clamp(32px,3.6vw,48px)] tracking-[-.035em] desk-tall:text-[clamp(28px,3vw,40px)]',
    lead: 'lead mx-auto max-w-[720px] text-balance',
  },
};
