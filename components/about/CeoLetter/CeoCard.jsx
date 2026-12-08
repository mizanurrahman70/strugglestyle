import { Img } from '@/components/ui/Img';

// The sticky portrait card: photo, name and role, and the two milestones.
export function CeoCard({ ceo }) {
  return (
    <aside className="sticky top-[116px] rv lt-960:static lt-960:grid lt-960:grid-cols-[220px_1fr] lt-960:items-end lt-960:gap-7 phone:grid-cols-[1fr]">
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-big bg-green-100 shadow-lg before:absolute before:inset-0 before:grid before:place-items-center before:font-head before:text-[64px] before:font-semibold before:text-green-700 before:content-[attr(data-initials)] phone:max-w-[280px]"
        data-initials={ceo.initials}
      >
        <Img media={ceo.photo} className="relative size-full object-cover" loading="eager" />
      </div>
      <div>
        <div className="mt-[22px] border-l-[3px] border-orange pl-4 lt-960:mt-0">
          <b className="block font-head text-[20px] font-semibold tracking-[-.01em]">{ceo.name}</b>
          <span className="text-[14px] text-muted">{ceo.role}</span>
        </div>
        <ul className="mt-7 grid list-none grid-cols-[1fr_1fr]">
          {ceo.facts.map((f, i) => (
            <li key={f.year} className={i === 0 ? 'pr-4' : 'border-l border-border pl-4'}>
              <b className="block font-head text-[22px] leading-[1.1] font-semibold text-green-700 [font-variant-numeric:tabular-nums]">
                {f.year}
              </b>
              <span className="mt-[6px] block text-[13px] leading-[1.45] text-muted">{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
