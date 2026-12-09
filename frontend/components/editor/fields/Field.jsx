import { fieldLabel } from '@strugglestyle/sections';

const INPUT = 'w-full rounded-md border border-[#d8d2c4] bg-white px-3 py-2 text-[14px] text-text outline-none focus:border-green-700';
export const inputClass = (error) => `${INPUT}${error ? ' border-red-600!' : ''}`;

// The label, help text and error message around one field. `name` is the field's key, used when it has no label.
export function Field({ name, field, error, children, inline = false }) {
  return (
    <div className="mb-4">
      <label className={`mb-1 flex gap-2 text-[13px] font-medium text-text ${inline ? 'items-center' : 'flex-col'}`}>
        <span>
          {fieldLabel(name, field)}
          {field.required && <span className="text-red-600"> *</span>}
        </span>
        {children}
      </label>
      {field.help && <p className="text-[12px] text-muted">{field.help}</p>}
      {error && <p className="mt-1 text-[12px] font-medium text-red-600" role="alert">{error}</p>}
    </div>
  );
}
