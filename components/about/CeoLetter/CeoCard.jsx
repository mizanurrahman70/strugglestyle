import { Img } from '@/components/ui/Img';
import { ceoClasses as c } from './classes';

// The sticky portrait card: photo, name and role, and the two milestones.
export function CeoCard({ ceo }) {
  return (
    <aside className={c.card}>
      <div className={c.photo} data-initials={ceo.initials}>
        <Img media={ceo.photo} className={c.photoImg} loading="eager" />
      </div>
      <div>
        <div className={c.id}>
          <b className={c.name}>{ceo.name}</b>
          <span className={c.role}>{ceo.role}</span>
        </div>
        <ul className={c.facts}>
          {ceo.facts.map((f, i) => (
            <li key={f.year} className={c.fact(i === 0)}>
              <b className={c.factYear}>{f.year}</b>
              <span className={c.factText}>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
