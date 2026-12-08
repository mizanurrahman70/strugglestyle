// "Trusted by brands" / "Our partners" classes (legacy .reach, .mpill, .marquee, .brand).
// The marquee is `group/mq`; the filter sets data-filtered on it and data-match on matching logos.
export const reachClasses = {
  section: 'reach overflow-hidden',
  head: 'rv mb-12 flex flex-col flex-wrap items-center justify-center gap-7 text-center',
  title: 'mb-[14px] max-w-none',
  lead: 'lead mx-auto',
  leadPartners: 'lead mx-auto max-w-[900px] leading-[1.7] text-balance',
  pills: 'flex max-w-[760px] flex-wrap justify-center gap-[10px]',
  pill: (extraTransition) =>
    'group/pill inline-flex h-[46px] cursor-pointer items-center gap-[10px] rounded-[999px] border border-border bg-white pr-[18px] pl-[6px] text-[14.5px] font-semibold text-text shadow-card ' +
    `${extraTransition ? '[transition:transform_.3s_var(--ease),background_.25s,border-color_.25s]' : '[transition:transform_.3s_var(--ease),background_.25s]'} ` +
    'hover:bg-soft hover:[transform:translateY(-2px)] aria-pressed:bg-soft phone:h-10 phone:text-[13.5px]',
  flag: 'size-[34px] rounded-full border border-border object-cover phone:size-7',
  flagStack:
    'flex [&_img]:size-[34px] [&_img]:rounded-full [&_img]:border-2 [&_img]:border-white [&_img]:object-cover [&_img]:shadow-[0_0_0_1px_var(--border)] ' +
    '[&_img+img]:-ml-[9px] group-aria-pressed/pill:[&_img]:border-soft phone:[&_img]:size-7',
  marquee:
    'group/mq relative mt-2 grid gap-4 [-webkit-mask-image:linear-gradient(90deg,transparent_0,#000_12%,#000_88%,transparent_100%)] [mask-image:linear-gradient(90deg,transparent_0,#000_12%,#000_88%,transparent_100%)] ' +
    'data-[filtered]:[-webkit-mask-image:none] data-[filtered]:[mask-image:none]',
  row:
    'flex w-max gap-4 [animation:mq_50s_linear_infinite] group-hover/mq:[animation-play-state:paused] ' +
    'group-data-[filtered]/mq:w-auto group-data-[filtered]/mq:flex-wrap group-data-[filtered]/mq:justify-center group-data-[filtered]/mq:px-8 group-data-[filtered]/mq:[animation:none]',
  rowReversed: '[animation:mq_58s_linear_infinite_reverse]',
  // Home hides the second row while filtering; the partners marquee hides rows with no match instead.
  rowHideRev: 'group-data-[filtered]/mq:hidden!',
  rowHideEmpty: 'group-data-[filtered]/mq:[&:not(:has([data-match]))]:hidden',
  hiddenCopy: 'contents group-data-[filtered]/mq:hidden!',
  brand:
    'relative grid h-[112px] w-[220px] flex-none place-items-center rounded-std border-0 bg-green-100 phone:h-[84px] phone:w-[160px] ' +
    '[transition:transform_.35s_var(--ease),box-shadow_.35s,border-color_.3s] hover:border-transparent hover:shadow-lg hover:[transform:translateY(-4px)] ' +
    'group-data-[filtered]/mq:not-data-[match]:hidden group-data-[filtered]/mq:data-[match]:[animation:mqIn_.45s_var(--ease)_both]',
  brandRepeat: 'group-data-[filtered]/mq:hidden',
  logo: 'max-h-[58%] max-w-[66%] object-contain',
  empty: 'mq-empty mt-2 text-center text-[15px] text-muted [&[hidden]]:hidden',
};
