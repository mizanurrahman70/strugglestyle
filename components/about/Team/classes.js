// "The people behind Struggle Style" (legacy .team-*, .member, .m-*).
// The cards are `rv`, and in legacy the reveal rule comes last in the sheet, so its transition
// replaces the card's own: hover changes border and shadow with no lift and no fade.
export const teamClasses = {
  grid: 'wrap grid grid-cols-[minmax(0,1fr)] items-start gap-12 lt-960:grid-cols-[1fr] lt-960:gap-10',
  intro: 'rv mx-auto max-w-[640px] text-center lt-960:static',
  title: 'mt-4 mb-5 text-balance',
  lead: 'lead text-[17px]',
  list: 'grid grid-cols-[1fr_1fr] gap-6 phone:grid-cols-[1fr]',
  member:
    'rv flex flex-col items-center rounded-big border border-border bg-white px-7 pt-10 pb-8 text-center hover:border-green-600 hover:shadow-lg',
  photo:
    'relative size-[148px] flex-none overflow-hidden rounded-full bg-green-100 shadow-[0_0_0_4px_#fff,0_0_0_5px_var(--border),var(--shadow)] before:absolute before:inset-0 before:grid before:place-items-center before:font-head before:text-[40px] before:font-semibold before:text-green-700 before:content-[attr(data-initials)]',
  photoImg: 'relative size-full object-cover object-[50%_22%]',
  info: 'flex w-full flex-col items-center pt-6',
  name: 'text-[22px] tracking-[-.02em]',
  role: 'mt-[6px] block max-w-[30ch] text-[15px] leading-[1.45] font-medium text-green-700',
  contact: 'mt-5 grid w-full list-none gap-[6px] border-t border-border pt-[18px] text-[14.5px]',
  contactItem: 'text-text',
  contactLink: 'text-muted [overflow-wrap:anywhere] [transition:color_.2s] hover:text-green-700',
};
