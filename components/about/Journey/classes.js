// "Let's begin the journey" band (legacy .journey, .j-*).
export const journeyClasses = {
  section: 'journey relative overflow-hidden border-t border-border bg-soft py-28 text-text phone:py-[88px]',
  grid: 'wrap relative z-[1] grid grid-cols-[1fr_1.05fr] items-center gap-[88px] lt-960:grid-cols-[1fr] lt-960:gap-16',
  title: 'mt-[22px] mb-[26px] text-[clamp(38px,4.6vw,64px)] leading-[1.02] tracking-[-.04em] text-text',
  em: 'not-italic text-green-700',
  text: 'max-w-[470px] text-[17px] leading-[1.75] text-muted',
  steps: 'mt-11 grid list-none grid-cols-[repeat(3,1fr)] border-t border-border phone:grid-cols-[1fr]',
  step: (first) =>
    first
      ? 'pt-5 pr-[18px] phone:border-b phone:border-border phone:py-4 phone:pr-0'
      : 'border-l border-border pt-5 pl-[18px] phone:border-b phone:border-l-0 phone:py-4 phone:pl-0',
  stepNumber: 'block font-head text-[13px] font-semibold tracking-[.06em] text-orange not-italic',
  stepTitle: 'mt-[6px] block font-head text-[17px] font-semibold text-text',
  stepText: 'text-[13.5px] leading-[1.45] text-muted',
  actions: 'mt-11 flex flex-wrap items-center gap-7',
  button:
    'group/jb inline-flex h-[60px] items-center gap-4 rounded-[999px] bg-green-700 pr-[10px] pl-[30px] text-[15.5px] font-semibold text-white [transition:background_.3s,box-shadow_.3s] hover:bg-green-800 hover:shadow-[0_14px_34px_-12px_rgba(140,107,39,.5)]',
  buttonIcon:
    'grid size-[42px] place-items-center rounded-full bg-white text-green-700 [transition:transform_.35s_var(--ease),background_.3s] group-hover/jb:[transform:rotate(-45deg)] [&_svg]:size-[18px]',
  media: 'group/jm rv relative block lt-960:max-w-[640px]',
  frame: 'relative overflow-hidden rounded-big shadow-lg',
  image:
    'aspect-[4/3.4] w-full object-cover [transition:transform_1.2s_var(--ease)] group-hover/jm:[transform:scale(1.04)]',
  tagline:
    'absolute top-5 left-5 z-[2] rounded-[999px] border border-[rgba(255,255,255,.2)] bg-[rgba(30,25,21,.55)] px-[14px] py-2 text-[12.5px] font-semibold tracking-[.04em] text-white backdrop-blur-[8px]',
  badge:
    'absolute bottom-5 left-5 z-[2] flex items-center gap-[14px] rounded-std bg-[rgba(255,255,255,.96)] py-4 pr-[22px] pl-4 text-text shadow-lg backdrop-blur-[8px] phone:py-3 phone:pr-4 phone:pl-3',
  badgeIcon: 'grid size-[46px] place-items-center rounded-[12px] bg-green-100 text-green-700 [&_svg]:size-[22px]',
  badgeText: 'text-[13px] text-muted',
  badgeTitle: 'block font-head text-[16px] leading-[1.2] font-semibold',
};
