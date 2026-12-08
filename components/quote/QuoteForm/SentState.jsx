import { Button } from '@/components/ui/Button/Button';
import { CheckIcon } from '@/components/ui/icons/CheckIcon';
import { formClasses as c } from './classes';

// The "Request ready to send" panel that replaces the form after a valid submit.
export function SentState({ done, email }) {
  return (
    <div className={c.done} role="status" aria-live="polite">
      <CheckIcon className={c.doneIcon} aria-hidden="true" />
      <h2 className={c.doneTitle}>{done.title}</h2>
      <p className={c.doneText}>
        {done.before}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <Button href={done.back.href} variant="outline">
        {done.back.label}
      </Button>
    </div>
  );
}
