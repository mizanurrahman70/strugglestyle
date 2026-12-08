// Category carousel classes (legacy .cats / .cat on Home and Products). The controller toggles the
// state classes `active`, `playing`, `far` and `jump` on each .cat; they are read here with arbitrary variants.
// The section itself fills the first screen and differs per page (legacy #products rules).
export const sectionClasses = {
  home: 'flex min-h-[calc(100svh-84px)] flex-col justify-center pt-9 pb-8 tablet-short:pt-5 tablet-short:pb-4',
  products:
    'flex min-h-[calc(100svh-84px)] flex-col justify-start pt-4 pb-8 phone:min-h-[calc(100svh-72px)] tablet-short:pb-4 gt-1180:snap-start',
};

export const carouselClasses = {
  head: 'cats-head mx-auto mb-[clamp(16px,3.5vh,48px)] max-w-none px-8 text-center phone:px-5',
  title:
    'mb-[14px] text-[clamp(20px,3.6vw,48px)] whitespace-nowrap text-balance phone:text-[clamp(26px,7.4vw,32px)] phone:whitespace-normal tablet-short:mb-2 tablet-short:text-[clamp(20px,min(3.6vw,6vh),40px)]',
  lead: 'lead mx-auto max-w-[720px] tablet-short:text-[15px] tablet-short:leading-[1.45]',
  track:
    'cats relative h-[calc(var(--cw)*1.66+130px)] touch-pan-y overflow-hidden select-none [--cw:220px] [--gap:16px]',
  // Products narrows the gap between cards on phones; Home keeps 16px (legacy).
  trackPhoneGap: 'phone:[--gap:12px]',
  card:
    'cat group/cat absolute top-1/2 left-1/2 w-[var(--cw)] text-text [transform:translate(calc(-50%_+_var(--x)_*_(var(--cw)_+_var(--gap))),-50%)] ' +
    '[transition:transform_.7s_var(--ease),opacity_.4s] [&.jump]:[transition:none] [&.far]:pointer-events-none [&.far]:opacity-0',
  media:
    'media relative overflow-hidden rounded-std bg-soft h-[calc(var(--cw)*1.3)] [transition:height_.55s_var(--ease)] ' +
    'group-[.active]/cat:h-[calc(var(--cw)*1.66)] ' +
    "after:absolute after:inset-0 after:bg-[rgba(30,25,21,0)] after:content-[''] after:[transition:background_.5s] group-hover/cat:after:bg-[rgba(30,25,21,.12)] " +
    'group-[.playing]/cat:after:bg-transparent!',
  photo:
    'absolute inset-0 size-full object-cover [-webkit-user-drag:none] [object-position:center_top] [transition:transform_1.2s_var(--ease)] group-[.active]/cat:[transform:scale(1.04)]',
  info: 'flex items-center justify-between gap-3 px-1 pt-[18px] pb-0 tablet-short:pt-[10px]',
  name: 'text-[22px] tablet-short:text-[19px]',
  summary: 'mt-1 text-[14px] leading-[1.45] text-muted tablet-short:mt-[2px] tablet-short:text-[13px]',
  go:
    'grid size-10 flex-shrink-0 place-items-center rounded-full border border-border [transition:background_.3s,color_.3s,border-color_.3s,transform_.3s_var(--ease)] [&_svg]:size-[15px] ' +
    'group-[.active]/cat:border-green-800 group-[.active]/cat:bg-green-800 group-[.active]/cat:text-white group-[.active]/cat:[transform:rotate(-45deg)]',
  nav: 'cats-nav mt-[clamp(12px,2.5vh,28px)] flex justify-center gap-[10px]',
  navButton:
    'grid size-[50px] place-items-center rounded-full border-0 bg-green-100 text-green-800 [transition:background_.25s,color_.25s,border-color_.25s] hover:bg-green-700 hover:text-white [&_svg]:size-[18px] tablet-short:size-[42px]',
};
