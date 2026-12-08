// "You may also like" classes (legacy woven.html: .more, .recs, .rec).
export const relatedClasses = {
  section: 'border-t border-line pt-[88px] pb-24 lt-760:pt-14 lt-760:pb-16',
  head: 'mb-8 flex items-end justify-between gap-4',
  eyebrow: 'text-[12px] font-semibold tracking-[.14em] text-green-700 uppercase',
  title: 'mt-[6px] font-head text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-semibold tracking-[-.02em]',
  all: 'text-[14px] font-semibold whitespace-nowrap text-green-700 hover:text-green-800',
  grid:
    'grid grid-cols-4 gap-5 [perspective:1200px] lt-1100:grid-cols-2 lt-760:-mx-4 lt-760:flex lt-760:gap-[14px] lt-760:overflow-x-auto lt-760:px-4 lt-760:pb-2 ' +
    'lt-760:[scroll-snap-type:x_mandatory] lt-760:[scrollbar-width:none] lt-760:[&::-webkit-scrollbar]:hidden',
  card:
    'group/rec block [transform-style:preserve-3d] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] [transition:transform_.6s_var(--ease)] data-[tilting=true]:[transition:transform_.12s_linear] ' +
    'motion-reduce:[transform:none]! motion-reduce:[transition:opacity_.2s]! lt-760:flex-[0_0_72%] lt-760:snap-start',
  photo:
    'relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#EFEDE6] shadow-[0_18px_36px_-24px_rgba(15,31,23,.45)] [transition:box-shadow_.4s] group-hover/rec:shadow-[0_30px_50px_-24px_rgba(15,31,23,.55)]',
  image: 'absolute inset-0 size-full object-cover [transition:opacity_.5s,transform_.9s_var(--ease)]',
  imageAlt: 'opacity-0 [transform:scale(1.08)] group-hover/rec:opacity-100 group-hover/rec:[transform:none]',
  tag: 'absolute top-[14px] left-[14px] z-[1] rounded-[999px] bg-[rgba(255,255,255,.85)] px-[10px] py-[5px] text-[11px] font-semibold backdrop-blur-[8px]',
  go: 'absolute right-[14px] bottom-[14px] z-[1] grid size-10 place-items-center rounded-full bg-white opacity-0 [transform:translateY(8px)] [transition:opacity_.3s,transform_.4s_var(--spring)] [&_svg]:size-4 group-hover/rec:opacity-100 group-hover/rec:[transform:none]',
  caption:
    'px-1 pt-[14px] pb-0 [&_small]:text-[12px] [&_small]:text-muted [&_b]:mt-[2px] [&_b]:block [&_b]:font-head [&_b]:text-[16px] [&_b]:leading-[1.3] [&_b]:font-semibold',
};
