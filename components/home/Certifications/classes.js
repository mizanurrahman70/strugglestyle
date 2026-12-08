import { reachClasses } from '@/components/shared/BrandReach/classes';
import { cn } from '@/utils/cn';

// Certifications band (legacy .certs-sec, .cert-intro, .cert-marquee). The marquee reuses the brand
// marquee rules (same rows, tiles and animation); only its top margin and the tile size on short
// screens differ.
export const certClasses = {
  section: 'flex min-h-[calc(100svh-84px)] flex-col justify-center bg-soft py-[clamp(40px,8vh,96px)]',
  intro: 'rv mx-auto mb-[clamp(24px,5vh,48px)] max-w-[920px] text-center',
  title: 'mb-[clamp(10px,2vh,18px)] text-[clamp(28px,min(4vw,7vh),48px)]',
  lead: 'lead mx-auto max-w-[900px] text-[clamp(15px,min(1.3vw,2.4vh),17.5px)] leading-[1.6] text-balance',
  marquee: cn(reachClasses.marquee, 'mt-0 rv'),
  row: reachClasses.row,
  rowReversed: reachClasses.rowReversed,
  copy: 'contents',
  // `.certs-sec .brand` outranks the phone size in legacy, so the short-screen size wins on phones too.
  tile: cn(reachClasses.brand, 'short-760:h-[92px] short-760:w-[180px]'),
  logo: reachClasses.logo,
};
