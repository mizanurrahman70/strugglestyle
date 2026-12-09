import { Field, inputClass } from './Field';

// A { label, href } pair. An optional link is null until either part is filled in, and goes back to null when both are empty.
export function LinkField({ name, field, value, onChange, error }) {
  const set = (part) => (e) => {
    const next = { label: value?.label ?? '', href: value?.href ?? '', [part]: e.target.value };
    onChange(!field.required && next.label === '' && next.href === '' ? null : next);
  };
  return (
    <Field name={name} field={field} error={error}>
      <input className={inputClass(error)} placeholder="Button text" value={value?.label ?? ''} onChange={set('label')} />
      <input className={inputClass(error)} placeholder="Address, for example /quote" value={value?.href ?? ''} onChange={set('href')} />
    </Field>
  );
}
