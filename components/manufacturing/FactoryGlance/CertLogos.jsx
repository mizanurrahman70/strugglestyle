import { Img } from '@/components/ui/Img';
import { glanceClasses as c } from './classes';

// The certification logo row. `size` (w | xw) gives the wide logos more room, as in legacy.
export function CertLogos({ logos }) {
  return (
    <ul className={c.logos}>
      {logos.map((logo) => (
        <li key={logo.url} className={c.logo(logo.size)}>
          <Img media={logo} className={c.logoImg} />
        </li>
      ))}
    </ul>
  );
}
