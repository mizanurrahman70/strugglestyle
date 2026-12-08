import { Img } from '@/components/ui/Img';
import { certClasses as c } from './classes';

// One certificate logo tile; the full name is the tooltip and the alt text.
export function CertTile({ cert }) {
  return (
    <div className={c.tile} title={cert.name}>
      <Img media={cert.logo} alt={cert.name} className={c.logo} />
    </div>
  );
}
