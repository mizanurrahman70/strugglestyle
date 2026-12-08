// "Message from the CEO" classes (legacy .ceo-*). The letter is set in the logo's serif.
export const ceoClasses = {
  section: 'pt-[72px] phone:pt-14',
  grid: 'wrap grid grid-cols-[300px_1fr] items-start gap-[72px] lt-960:grid-cols-[1fr] lt-960:gap-12',
  card: 'rv sticky top-[116px] lt-960:static lt-960:grid lt-960:grid-cols-[220px_1fr] lt-960:items-end lt-960:gap-7 phone:grid-cols-[1fr]',
  photo:
    'relative aspect-[4/5] overflow-hidden rounded-big bg-green-100 shadow-lg before:absolute before:inset-0 before:grid before:place-items-center before:font-head before:text-[64px] before:font-semibold before:text-green-700 before:content-[attr(data-initials)] phone:max-w-[280px]',
  photoImg: 'relative size-full object-cover',
  id: 'mt-[22px] border-l-[3px] border-orange pl-4 lt-960:mt-0',
  name: 'block font-head text-[20px] font-semibold tracking-[-.01em]',
  role: 'text-[14px] text-muted',
  facts: 'mt-7 grid list-none grid-cols-[1fr_1fr]',
  fact: (first) => (first ? 'pr-4' : 'border-l border-border pl-4'),
  factYear:
    'block font-head text-[22px] leading-[1.1] font-semibold text-green-700 [font-variant-numeric:tabular-nums]',
  factText: 'mt-[6px] block text-[13px] leading-[1.45] text-muted',
  copy: 'rv',
  title: 'mb-6 text-[clamp(28px,3vw,40px)]',
  first: 'max-w-[680px] text-[20px] leading-[1.7] text-text',
  letter: 'mt-5',
  paragraph: (afterParagraph) =>
    'max-w-[680px] font-letter text-[20px] leading-[1.7] font-medium tracking-[.01em] text-muted' +
    (afterParagraph ? ' mt-5' : ''),
  quote:
    "relative my-10 max-w-[680px] pt-11 font-letter text-[clamp(22px,2.2vw,30px)] leading-[1.35] font-medium tracking-[.01em] text-green-800 before:absolute before:top-[-6px] before:left-[-4px] before:font-['Georgia',serif] before:text-[96px] before:leading-none before:text-leaf before:content-['“'] phone:pt-10",
  quoteEmphasis: 'text-green-600',
  // Paragraphs after the first appear as you scroll once the script has run; all are visible without it.
  hidden: 'hidden',
  entering: '[animation:ceoIn_.9s_var(--ease)_both]',
  sign: 'mt-10 max-w-[680px] border-t border-border pt-7',
  signName: 'block font-head text-[22px] font-semibold',
  signRole: 'text-[15px] text-muted',
};
