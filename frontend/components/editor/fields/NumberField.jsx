import { Field, inputClass } from './Field';

export function NumberField({ name, field, value, onChange, error }) {
  return (
    <Field name={name} field={field} error={error}>
      <input
        type="number"
        className={inputClass(error)}
        value={value ?? ''}
        min={field.min ?? undefined}
        max={field.max ?? undefined}
        step={field.int ? 1 : 'any'}
        onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
      />
    </Field>
  );
}
