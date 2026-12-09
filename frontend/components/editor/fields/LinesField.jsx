import { Field, inputClass } from './Field';

// One entry per line. Empty lines are dropped when the text is read back.
export function LinesField({ name, field, value, onChange, error }) {
  return (
    <Field name={name} field={field} error={error}>
      <textarea
        className={inputClass(error)}
        rows={Math.max(2, (value?.length ?? 0) + 1)}
        value={(value ?? []).join('\n')}
        onChange={(e) => onChange(e.target.value.split('\n'))}
        onBlur={(e) => onChange(e.target.value.split('\n').filter((l) => l.trim() !== ''))}
      />
    </Field>
  );
}
