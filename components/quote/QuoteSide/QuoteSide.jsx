import { ContactCard } from './ContactCard';
import { NextSteps } from './NextSteps';
import { SelectionCard } from './SelectionCard';
import { sideClasses as c } from './classes';

// The sticky column beside the form: selection summary, next steps and contact.
export function QuoteSide({ page, summary, contact }) {
  return (
    <aside className={c.side}>
      <SelectionCard copy={page.selection} rows={summary.rows} estimate={summary.estimate} />
      <NextSteps copy={page.nextSteps} />
      <ContactCard title={page.contactTitle} contact={contact} />
    </aside>
  );
}
