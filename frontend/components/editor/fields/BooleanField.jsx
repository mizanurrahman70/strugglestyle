import { Field } from './Field';

export function BooleanField({ name, field, value, onChange, error }) {
  return (
    <Field name={name} field={field} error={error} inline>
      <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
    </Field>
  );
}
