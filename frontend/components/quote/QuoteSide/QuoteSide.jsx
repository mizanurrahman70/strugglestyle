import { ContactCard } from './ContactCard';
import { NextSteps } from './NextSteps';
import { SelectionCard } from './SelectionCard';

// The sticky column beside the form: selection summary, next steps and contact.
// Quote side cards (legacy quote.html: .q-side, .q-card, .q-sel, .q-steps, .q-contact).
export function QuoteSide({ page, summary, contact }) {
  return (
    <aside className="sticky top-[108px] grid gap-4 lt-1024:static lt-1024:grid-cols-[repeat(2,minmax(0,1fr))] phone:grid-cols-[minmax(0,1fr)]">
      <SelectionCard copy={page.selection} rows={summary.rows} estimate={summary.estimate} />
      <NextSteps copy={page.nextSteps} />
      <ContactCard title={page.contactTitle} contact={contact} />
    </aside>
  );
}
