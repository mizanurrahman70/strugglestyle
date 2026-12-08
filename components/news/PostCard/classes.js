// News card (legacy .news-card on Home). `group/news` is the card; `group-[:is(:hover,:focus-visible)]/news:`
// reproduces the legacy `.news-card:hover X, .news-card:focus-visible X` pairs. The lift uses the CSS
// `translate` property so it doesn't fight the reveal's `transform`; on wide hover screens the card
// instead grows upward through a negative top margin (legacy comment, index.html "Desktop: the card grows").
const on = 'group-[:is(:hover,:focus-visible)]/news:';

export const postCardClasses = {
  card:
    'news-card group/news rv relative block rounded-std border border-border bg-white p-2 text-text ' +
    '[transition:opacity_.8s_var(--ease)_var(--d,0s),transform_.8s_var(--ease)_var(--d,0s),translate_.3s_ease,box-shadow_.3s_ease,border-color_.3s_ease,margin-top_.55s_var(--ease),margin-bottom_.55s_var(--ease)]! ' +
    '[&:is(:hover,:focus-visible)]:z-[2] [&:is(:hover,:focus-visible)]:border-[#E3C98E] [&:is(:hover,:focus-visible)]:shadow-[0_18px_40px_rgba(0,0,0,.12)] ' +
    '[&:is(:hover,:focus-visible)]:[translate:0_-8px] ' +
    'hover-desk:[&:is(:hover,:focus-visible)]:[translate:none] hover-desk:[&:is(:hover,:focus-visible)]:mt-[calc(-7.5%-46px)] ' +
    'hover-desk-short:[&:is(:hover,:focus-visible)]:mt-[-46px]',
  image:
    'relative h-0 overflow-hidden rounded-small bg-soft pt-[62.5%] [transition:padding-top_.55s_var(--ease)] ' +
    `hover-desk:${on}pt-[70%] hover-desk-short:${on}pt-[62.5%]`,
  img: `absolute inset-0 size-full object-cover [transition:transform_.55s_var(--ease)] ${on}[transform:scale(1.05)]`,
  body: 'px-4 pt-5 pb-[18px]',
  meta: 'mb-[14px] flex items-center gap-[10px] text-[13px] text-muted',
  tag: 'rounded-[999px] bg-[#F4EBD8] px-3 py-[5px] text-[12px] font-semibold text-green-700',
  title:
    'mb-[18px] text-[18px] leading-[1.4] font-semibold [transition:color_.3s_ease,margin-bottom_.55s_var(--ease)] ' +
    `${on}mb-2 ${on}text-green-700 touch:mb-2`,
  desc:
    'line-clamp-2 max-h-0 text-[14px] leading-[1.5] text-[#6E665A] opacity-0 [transform:translateY(6px)] ' +
    '[transition:opacity_.4s_ease,max-height_.55s_var(--ease),transform_.4s_ease,margin-bottom_.55s_var(--ease)] ' +
    `${on}mb-4 ${on}max-h-[60px] ${on}opacity-100 ${on}[transform:none] ` +
    'touch:mb-4 touch:max-h-[60px] touch:opacity-100 touch:[transform:none]',
  link:
    'inline-flex items-center gap-2 text-[14px] font-semibold text-green-700 [&_svg]:size-[14px] [&_svg]:[transition:transform_.3s_ease] ' +
    `${on}[&_svg]:[transform:translateX(4px)]`,
};
