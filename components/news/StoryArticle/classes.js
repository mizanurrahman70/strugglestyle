// Article body (legacy .story-section, .story-grid, .story-figure, .story-copy, .story-back).
export const storyClasses = {
  section: 'pt-[72px] pb-28 phone:pt-14 phone:pb-20',
  grid: 'wrap mx-auto grid max-w-[1120px] grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] items-start gap-[clamp(36px,6vw,88px)] lt-800:grid-cols-[1fr] lt-800:gap-8 phone:gap-[26px]',
  figure: 'lt-800:max-w-[680px]',
  figureImg: 'aspect-[4/3] w-full rounded-std object-cover',
  caption: 'mt-3 text-[13px] text-muted',
  copy: 'max-w-[620px] lt-800:max-w-[720px]',
  heading: 'mt-8 mb-3 text-[clamp(23px,2.1vw,30px)] first:mt-0 phone:mt-[26px] phone:first:mt-0',
  paragraph: 'text-[16px] leading-[1.75] text-text [&+&]:mt-[14px]',
  back: 'mt-9 inline-flex items-center gap-[9px] text-[15px] font-semibold text-green-700 hover:underline hover:underline-offset-4 [&_svg]:size-4 [&_svg]:flex-none',
};
