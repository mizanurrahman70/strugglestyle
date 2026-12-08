import { FocusIcon } from './FocusIcon';

// The focus areas as numbered links to each section below.
// Four numbered focus links under the Sustainability title (legacy .focus).
export function FocusLinks({ focus }) {
  return (
    <ul
      className="mt-14 grid rv list-none grid-cols-[repeat(4,1fr)] gap-4 lt-960:grid-cols-[1fr_1fr] phone:mt-9 phone:grid-cols-[1fr]"
      style={{ '--d': '.1s' }}
    >
      {focus.map((f) => (
        <li key={f.href}>
          <a
            href={f.href}
            className="group/focus grid h-full grid-cols-[44px_1fr] gap-x-[14px] gap-y-1 rounded-std border border-border bg-white p-5 [transition:border-color_.25s,box-shadow_.25s,transform_.25s_var(--ease)] hover:[transform:translateY(-2px)] hover:border-green-600 hover:shadow-card"
          >
            <i className="row-span-2 grid size-11 place-items-center rounded-full bg-green-100 text-green-700 [transition:background_.25s,color_.25s] group-hover/focus:bg-green-700 group-hover/focus:text-white [&_svg]:size-[22px]">
              <FocusIcon name={f.icon} />
            </i>
            <b className="font-head text-[16.5px] leading-[1.3] font-semibold">{f.title}</b>
            <span className="text-[14px] leading-[1.45] text-muted">{f.text}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
