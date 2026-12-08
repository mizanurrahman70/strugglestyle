// Proof band classes (legacy .proof, .leaf, .stats, .stat, .ico). `.stat span` in legacy also hits the
// icon chip, so the chip keeps its 4px top margin (`mt-1`).
export const proofClasses = {
  section: 'relative overflow-hidden bg-[linear-gradient(180deg,#F4EBD8_0%,var(--soft)_100%)] pt-16 pb-14',
  leaf: 'pointer-events-none absolute text-green-600 opacity-[.09]',
  leafOne: 'top-[-30px] left-[-40px] w-[260px] [transform:rotate(-20deg)]',
  leafTwo: 'right-[-30px] bottom-[-60px] w-[300px] [transform:rotate(150deg)]',
  stats: 'relative grid grid-cols-3 lt-960:grid-cols-1 lt-960:gap-6',
  stat:
    'rv flex items-center gap-5 px-10 py-2 first:pl-0 not-first:border-l not-first:border-l-[rgba(140,107,39,.18)] ' +
    'lt-960:p-0 lt-960:not-first:border-l-0 lt-960:not-first:border-t lt-960:not-first:border-t-[rgba(140,107,39,.18)] lt-960:not-first:pt-6',
  icon:
    'mt-1 grid size-[60px] flex-none place-items-center rounded-[50%_50%_50%_8px] bg-white text-green-600 ' +
    'shadow-[0_8px_20px_-12px_rgba(43,36,28,.35)] [&_svg]:size-7',
  value: 'block font-head text-[clamp(28px,2.6vw,36px)] leading-[1.05] font-semibold tracking-[-.03em] text-green-700',
  label: 'mt-1 block text-[14.5px] text-muted',
};
