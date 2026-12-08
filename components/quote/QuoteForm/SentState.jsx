import { Button } from '@/components/ui/Button/Button';
import { CheckIcon } from '@/components/ui/icons/CheckIcon';

// The "Request ready to send" panel that replaces the form after a valid submit.
export function SentState({ done, email }) {
  return (
    <div className="animate-[pieceIn_.5s_var(--ease)_both] px-6 py-12 text-center" role="status" aria-live="polite">
      <CheckIcon className="mb-[18px] size-16 rounded-full bg-green-100 p-4 text-green-700" aria-hidden="true" />
      <h2 className="mb-[10px] text-[30px]">{done.title}</h2>
      <p className="mx-auto mb-[22px] max-w-[440px] text-muted">
        {done.before}
        <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <Button href={done.back.href} variant="outline">
        {done.back.label}
      </Button>
    </div>
  );
}
