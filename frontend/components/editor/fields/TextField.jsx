import { Field, inputClass } from './Field';

// text, textarea and rich (plain editing of the HTML for now).
export function TextField({ name, field, value, onChange, error }) {
  const multiline = field.kind !== 'text';
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <Field name={name} field={field} error={error}>
      <Tag
        className={inputClass(error)}
        value={value ?? ''}
        rows={multiline ? 4 : undefined}
        maxLength={field.max}
        placeholder={field.placeholder ?? undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}
