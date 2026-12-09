import { Field, inputClass } from './Field';

export function SelectField({ name, field, value, onChange, error }) {
  return (
    <Field name={name} field={field} error={error}>
      <select className={inputClass(error)} value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? null : e.target.value)}>
        {!field.required && <option value="">None</option>}
        {field.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
