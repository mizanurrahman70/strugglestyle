import { Img } from '@/components/ui/Img';

// One certificate logo tile; the full name is the tooltip and the alt text.
export function CertTile({ cert }) {
  return (
    <div
      className="relative grid h-[112px] w-[220px] flex-none place-items-center rounded-std border-0 bg-green-100 [transition:transform_.35s_var(--ease),box-shadow_.35s,border-color_.3s] group-data-[filtered]/mq:not-data-[match]:hidden hover:[transform:translateY(-4px)] hover:border-transparent hover:shadow-lg group-data-[filtered]/mq:data-[match]:[animation:mqIn_.45s_var(--ease)_both] phone:h-[84px] phone:w-[160px] short-760:h-[92px] short-760:w-[180px]"
      title={cert.name}
    >
      <Img media={cert.logo} alt={cert.name} className="max-h-[58%] max-w-[66%] object-contain" />
    </div>
  );
}
