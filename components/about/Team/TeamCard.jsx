import { Img } from '@/components/ui/Img';

// One team member: round portrait (initials behind it), name, role, phone and email.
export function TeamCard({ member, delay }) {
  return (
    <article
      className="flex rv flex-col items-center rounded-big border border-border bg-white px-7 pt-10 pb-8 text-center hover:border-green-600 hover:shadow-lg"
      style={delay ? { '--d': delay } : undefined}
    >
      <div
        className="relative size-[148px] flex-none overflow-hidden rounded-full bg-green-100 shadow-[0_0_0_4px_#fff,0_0_0_5px_var(--border),var(--shadow)] before:absolute before:inset-0 before:grid before:place-items-center before:font-head before:text-[40px] before:font-semibold before:text-green-700 before:content-[attr(data-initials)]"
        data-initials={member.initials}
      >
        <Img media={member.photo} className="relative size-full object-cover object-[50%_22%]" />
      </div>
      <div className="flex w-full flex-col items-center pt-6">
        <h3 className="text-[22px] tracking-[-.02em]">{member.name}</h3>
        <span className="mt-[6px] block max-w-[30ch] text-[15px] leading-[1.45] font-medium text-green-700">
          {member.role}
        </span>
        <ul className="mt-5 grid w-full list-none gap-[6px] border-t border-border pt-[18px] text-[14.5px]">
          <li className="text-text">
            <a
              href={member.phone.href}
              className="[overflow-wrap:anywhere] text-muted [transition:color_.2s] hover:text-green-700"
            >
              {member.phone.label}
            </a>
          </li>
          <li className="text-text">
            <a
              href={`mailto:${member.email}`}
              className="[overflow-wrap:anywhere] text-muted [transition:color_.2s] hover:text-green-700"
            >
              {member.email}
            </a>
          </li>
        </ul>
      </div>
    </article>
  );
}
