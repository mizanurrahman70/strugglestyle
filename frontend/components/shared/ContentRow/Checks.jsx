import { CircleCheckIcon } from '@/components/ui/icons/CircleCheckIcon';

// Checklist under a row's text: [bold lead, rest of the line] per item.
export function Checks({ checks }) {
  return (
    <ul className="mt-7 list-none border-t border-border">
      {checks.map(([lead, rest]) => (
        <li key={lead} className="flex items-start gap-3 border-b border-border py-[14px] text-[16px] text-muted">
          <CircleCheckIcon className="mt-[2px] size-5 flex-none text-green-600" />
          <span>
            <b className="font-semibold text-text">{lead}</b>
            {rest}
          </span>
        </li>
      ))}
    </ul>
  );
}
