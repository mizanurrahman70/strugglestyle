import { CircleCheckIcon } from '@/components/ui/icons/CircleCheckIcon';
import { rowClasses as c } from './classes';

// Checklist under a row's text: [bold lead, rest of the line] per item.
export function Checks({ checks }) {
  return (
    <ul className={c.checks}>
      {checks.map(([lead, rest]) => (
        <li key={lead} className={c.check}>
          <CircleCheckIcon className={c.checkIcon} />
          <span>
            <b className={c.checkLead}>{lead}</b>
            {rest}
          </span>
        </li>
      ))}
    </ul>
  );
}
