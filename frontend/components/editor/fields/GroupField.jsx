import { fieldLabel } from '@strugglestyle/sections';
import { FieldList } from './FieldList';

export function GroupField({ name, field, value, onChange, path, errors }) {
  return (
    <fieldset className="mb-4 rounded-md border border-[#e6e0d2] p-3">
      <legend className="px-1 text-[13px] font-semibold text-text">{fieldLabel(name, field)}</legend>
      {field.help && <p className="mb-2 text-[12px] text-muted">{field.help}</p>}
      <FieldList fields={field.fields} value={value ?? {}} onChange={onChange} path={path} errors={errors} />
    </fieldset>
  );
}
