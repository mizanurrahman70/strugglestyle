import Link from 'next/link';
import { TeamCard } from './TeamCard';

// "The people behind Struggle Style": an intro, then a card per leader.
// The underlined text link used on About (legacy .j-link): journey "Request a quote" and team "Work with our team".
// "The people behind Struggle Style" (legacy .team-*, .member, .m-*).
// The cards are `rv`, and in legacy the reveal rule comes last in the sheet, so its transition
// replaces the card's own: hover changes border and shadow with no lift and no fade.
export function Team({ team }) {
  return (
    <section aria-labelledby="team-title">
      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-12 lt-960:grid-cols-[1fr] lt-960:gap-10">
        <div className="mx-auto max-w-[640px] rv text-center lt-960:static">
          <h2 id="team-title" className="mt-4 mb-5 text-balance">
            {team.title}
          </h2>
          <p className="lead text-[17px]">{team.lead}</p>
          <Link
            href={team.link.href}
            className={`${'border-b-2 border-orange pb-[3px] text-[15px] font-medium text-green-800 [transition:color_.2s,border-color_.2s] hover:text-green-700'} mt-7 inline-block`}
          >
            {team.link.label}
          </Link>
        </div>
        <div className="grid grid-cols-[1fr_1fr] gap-6 phone:grid-cols-[1fr]">
          {team.members.map((m, i) => (
            <TeamCard key={m.id} member={m} delay={i === 0 ? undefined : `${i * 0.1}s`} />
          ))}
        </div>
      </div>
    </section>
  );
}
