import { Img } from '@/components/ui/Img';
import { teamClasses as c } from './classes';

// One team member: round portrait (initials behind it), name, role, phone and email.
export function TeamCard({ member, delay }) {
  return (
    <article className={c.member} style={delay ? { '--d': delay } : undefined}>
      <div className={c.photo} data-initials={member.initials}>
        <Img media={member.photo} className={c.photoImg} />
      </div>
      <div className={c.info}>
        <h3 className={c.name}>{member.name}</h3>
        <span className={c.role}>{member.role}</span>
        <ul className={c.contact}>
          <li className={c.contactItem}>
            <a href={member.phone.href} className={c.contactLink}>
              {member.phone.label}
            </a>
          </li>
          <li className={c.contactItem}>
            <a href={`mailto:${member.email}`} className={c.contactLink}>
              {member.email}
            </a>
          </li>
        </ul>
      </div>
    </article>
  );
}
