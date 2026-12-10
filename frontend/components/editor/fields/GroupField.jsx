import { fieldLabel } from '@strugglestyle/sections';
import { FieldList } from './FieldList';

// An optional group left blank (every value empty or off) is stored as "none", so it does not fail its own
// required fields: a category without a 3D clip, for example.
const blank = (v) => v === '' || v === false || v == null || (typeof v === 'object' && Object.values(v).every(blank));

export function GroupField({ name, field, value, onChange, path, errors }) {
  const change = (next) => onChange(!field.required && blank(next) ? null : next);
  return (
    <fieldset className="mb-4 rounded-md border border-[#e6e0d2] p-3">
      <legend className="px-1 text-[13px] font-semibold text-text">{fieldLabel(name, field)}</legend>
      {field.help && <p className="mb-2 text-[12px] text-muted">{field.help}</p>}
      <FieldList fields={field.fields} value={value ?? {}} onChange={change} path={path} errors={errors} />
    </fieldset>
  );
}
