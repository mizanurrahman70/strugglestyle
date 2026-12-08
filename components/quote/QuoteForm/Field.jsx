import { cn } from '@/utils/cn';
import { FieldError } from './FieldError';

// One labelled form cell (legacy .q-f). `hint` is the greyed "· optional" text, `error` the inline
// message for a required field, `bad` whether it currently fails. `children` is the control.
export function Field({ id, label, hint, full = false, error, bad = false, children }) {
  return (
    <div
      className={cn('group/f flex min-w-0 flex-col gap-[6px]', full && '[grid-column:1/-1]')}
      data-bad={bad ? '' : undefined}
    >
      <label htmlFor={id} className="text-[12.5px] font-semibold text-text [&_small]:font-normal [&_small]:text-muted">
        {label}
        {hint && (
          <>
            {' '}
            <small>· {hint}</small>
          </>
        )}
      </label>
      {children}
      {error && <FieldError>{error}</FieldError>}
    </div>
  );
}
