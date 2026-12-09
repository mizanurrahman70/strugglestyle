import { Field, inputClass } from './Field';

// Preview, address and alt text. Uploading and the media library arrive with the media tasks (5.1, 9.5).
export function ImageField({ name, field, value, onChange, error }) {
  const set = (part) => (e) => {
    const next = { ...(value ?? { url: '', alt: '' }), [part]: e.target.value };
    onChange(!field.required && next.url === '' && next.alt === '' ? null : next);
  };
  return (
    <Field name={name} field={field} error={error}>
      {value?.url && (
        // eslint-disable-next-line @next/next/no-img-element -- a preview of any address, not an optimised site image
        <img src={value.url} alt="" className="max-h-32 w-full rounded-md border border-[#d8d2c4] bg-[#f4efe4] object-contain" />
      )}
      <input className={inputClass(error)} placeholder="Image address" value={value?.url ?? ''} onChange={set('url')} />
      <input className={inputClass(error)} placeholder="Alt text (what the picture shows)" value={value?.alt ?? ''} onChange={set('alt')} />
    </Field>
  );
}
