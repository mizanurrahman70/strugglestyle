import { Img } from '@/components/ui/Img';
import { cn } from '@/utils/cn';

// The certification logo row. `size` (w | xw) gives the wide logos more room, as in legacy.
export function CertLogos({ logos }) {
  return (
    <ul className="flex w-full list-none items-center gap-[10px] phone:gap-[6px]">
      {logos.map((logo) => (
        <li
          key={logo.url}
          className={cn(
            'flex min-w-0 flex-[1_1_0] justify-center',
            logo.size === 'xw' && 'grow-[2.4]',
            logo.size === 'w' && 'grow-[1.6]',
          )}
        >
          <Img media={logo} className="h-auto max-h-[36px] w-auto max-w-full" />
        </li>
      ))}
    </ul>
  );
}
