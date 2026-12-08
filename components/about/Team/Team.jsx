import Link from 'next/link';
import { aboutLink } from '../linkClasses';
import { TeamCard } from './TeamCard';
import { teamClasses as c } from './classes';

// "The people behind Struggle Style": an intro, then a card per leader.
export function Team({ team }) {
  return (
    <section aria-labelledby="team-title">
      <div className={c.grid}>
        <div className={c.intro}>
          <h2 id="team-title" className={c.title}>
            {team.title}
          </h2>
          <p className={c.lead}>{team.lead}</p>
          <Link href={team.link.href} className={`${aboutLink} mt-7 inline-block`}>
            {team.link.label}
          </Link>
        </div>
        <div className={c.list}>
          {team.members.map((m, i) => (
            <TeamCard key={m.id} member={m} delay={i === 0 ? undefined : `${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}
