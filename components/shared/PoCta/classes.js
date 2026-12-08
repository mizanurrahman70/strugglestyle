// Dark call-to-action panel (legacy .po-cta on Manufacturing, About, Sustainability).
import { base as btnBase, transition } from '@/components/ui/Button/classes';
import { cn } from '@/utils/cn';

export const ctaClasses = {
  // Compact spacing starts at ≤640px (About, Sustainability) or ≤760px (Manufacturing).
  section: (at) => `bg-bg py-28 ${at === 'lt-760' ? 'lt-760:py-20' : 'phone:py-20'}`,
  box: (at) =>
    'relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-big bg-green-800 p-14 text-white ' +
    `${at === 'lt-760' ? 'lt-760:px-6 lt-760:py-9' : 'phone:px-6 phone:py-9'} ` +
    "after:absolute after:-top-20 after:-right-20 after:size-80 after:rounded-full after:border after:border-dashed after:border-[rgba(212,175,95,.35)] after:content-['']",
  title: 'mb-[10px] text-[clamp(28px,3vw,40px)] text-white',
  text: 'max-w-[520px] text-[rgba(255,255,255,.75)]',
  // Manufacturing's button turns green on hover; About and Sustainability's turns white.
  button: (hover, motion) =>
    cn(
      btnBase,
      transition[motion],
      'relative z-[1] bg-leaf text-green-900',
      hover === 'green' ? 'hover:bg-green-700 hover:text-white' : 'hover:bg-white',
    ),
};
