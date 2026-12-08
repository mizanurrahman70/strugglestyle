// News page card (legacy .post on news.html). Same behaviour as the Home card (classes.js) with
// the News page's own box: the card clips its photo, which has an 8px margin, and the body has
// its own padding. The lift uses `translate` so it doesn't fight the reveal's `transform`.
const on = 'group-[:is(:hover,:focus-visible)]/news:';

export const newsCardClasses = {
  card:
    'group/news rv relative block overflow-hidden rounded-std border border-border bg-white text-text ' +
    '[transition:opacity_.8s_var(--ease)_var(--d,0s),transform_.8s_var(--ease)_var(--d,0s),translate_.3s_ease,box-shadow_.3s_ease,border-color_.3s_ease,margin-top_.55s_var(--ease),margin-bottom_.55s_var(--ease)]! ' +
    '[&:is(:hover,:focus-visible)]:z-[2] [&:is(:hover,:focus-visible)]:border-[#E3C98E] [&:is(:hover,:focus-visible)]:shadow-[0_18px_40px_rgba(0,0,0,.12)] ' +
    '[&:is(:hover,:focus-visible)]:[translate:0_-8px] ' +
    'hover-desk:[&:is(:hover,:focus-visible)]:[translate:none] hover-desk:[&:is(:hover,:focus-visible)]:mt-[calc(-7.5%-50px)] ' +
    'hover-desk-short:[&:is(:hover,:focus-visible)]:mt-[-50px]',
  image:
    'relative mx-2 mt-2 h-0 overflow-hidden rounded-small pt-[62.5%] [transition:padding-top_.55s_var(--ease)] ' +
    `hover-desk:${on}pt-[70%] hover-desk-short:${on}pt-[62.5%]`,
  img: `absolute inset-0 size-full object-cover [transition:transform_.55s_var(--ease)] ${on}[transform:scale(1.05)]`,
  body: 'px-[22px] pt-5 pb-6',
  meta: 'flex items-center gap-[10px] text-[13px] text-muted',
  tag: 'rounded-[999px] bg-green-100 px-[10px] py-[3px] text-[12px] font-semibold text-green-700',
  title:
    'mt-[14px] mb-4 text-[20px] leading-[1.3] [transition:color_.3s_ease,margin-bottom_.55s_var(--ease)] ' +
    `${on}mb-2 ${on}text-green-700 touch:mb-2`,
  desc:
    'line-clamp-2 max-h-0 text-[14px] leading-[1.5] text-[#6E665A] opacity-0 [transform:translateY(6px)] ' +
    '[transition:opacity_.4s_ease,max-height_.55s_var(--ease),transform_.4s_ease,margin-bottom_.55s_var(--ease)] ' +
    `${on}mb-4 ${on}max-h-[60px] ${on}opacity-100 ${on}[transform:none] ` +
    'touch:mb-4 touch:max-h-[60px] touch:opacity-100 touch:[transform:none]',
  link:
    'inline-flex items-center gap-2 text-[15px] font-semibold text-green-700 [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)] ' +
    `${on}[&_svg]:[transform:translateX(4px)]`,
};
