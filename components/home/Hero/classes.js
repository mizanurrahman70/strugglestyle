// Hero classes (legacy .hero, .hero-card, .slide, .hero-content, .hero-glass, .hero-ctrl, #dots, .hero-pp).
// State comes from data attributes: `data-on` on a slide or dot, `data-swap` on the content block.
const textShadowH1 = '[text-shadow:0_1px_3px_rgba(0,0,0,.6),0_3px_16px_rgba(0,0,0,.5),0_8px_40px_rgba(0,0,0,.4)]';
const textShadowP = '[text-shadow:0_1px_3px_rgba(0,0,0,.75),0_2px_12px_rgba(0,0,0,.6),0_4px_28px_rgba(0,0,0,.45)]';

export const heroClasses = {
  section: 'p-0 [--edge:max(32px,calc((100vw-var(--max))/2+32px))] phone:[--edge:16px]',
  card: 'relative h-auto min-h-[max(620px,100svh)] w-full overflow-hidden bg-[#1a1a1a] text-white phone:min-h-[100svh]',
  slide:
    'group/slide absolute inset-0 size-full opacity-0 [transition:opacity_1.4s_ease] data-[on]:opacity-100 ' +
    '[&_picture]:block [&_picture]:size-full ' +
    '[&_img]:size-full [&_img]:object-cover [&_img]:[transform:scale(1.06)] [&_img]:[transition:transform_7s_ease-out] ' +
    'data-[on]:[&_img]:[transform:scale(1)]',
  content:
    'group/content relative z-[2] flex min-h-[max(620px,100svh)] flex-col items-center justify-center px-[var(--edge)] pt-24 pb-24 text-center ' +
    'lt-960:pt-[84px] phone:min-h-[100svh] phone:px-4 phone:pt-[100px] phone:pb-[112px]',
  glass:
    'box-border flex max-w-full flex-col items-center gap-4 rounded-[28px] bg-[rgba(255,255,255,.08)] px-12 py-10 backdrop-blur-[1px] ' +
    'phone:rounded-[22px] phone:px-[22px] phone:py-7',
  title:
    `${textShadowH1} text-[clamp(34px,min(4.6vw,8vh),72px)] leading-[1.12] font-medium tracking-[-.015em] text-balance text-white [overflow-wrap:break-word] ` +
    '[transition:opacity_.45s_ease,transform_.45s_ease] group-data-[swap]/content:opacity-0 group-data-[swap]/content:[transform:translateY(8px)] ' +
    'phone:text-[clamp(29px,8.6vw,40px)] phone:leading-[1.1]',
  text:
    `${textShadowP} mx-auto max-w-[720px] text-[clamp(16px,1.3vw,19px)] font-normal text-pretty text-white ` +
    '[transition:opacity_.45s_ease,transform_.45s_ease] group-data-[swap]/content:opacity-0 group-data-[swap]/content:[transform:translateY(8px)]',
  titleBreak: 'phone:hidden',
  ctrl: 'absolute bottom-9 left-1/2 z-[3] flex items-center gap-3 [transform:translateX(-50%)] phone:bottom-6',
  dots: 'flex gap-1',
  dot:
    'grid size-6 place-items-center focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ' +
    "before:size-2 before:rounded-full before:bg-[rgba(255,255,255,.45)] before:content-[''] before:[transition:background_.25s,transform_.25s] " +
    'hover:before:bg-[rgba(255,255,255,.8)] data-[on]:before:bg-white data-[on]:before:[transform:scale(1.25)] data-[on]:hover:before:bg-white',
  playPause:
    'grid size-6 place-items-center text-[rgba(255,255,255,.75)] [transition:color_.2s] hover:text-white ' +
    'focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&_svg]:size-3 [&_svg]:fill-current',
};
