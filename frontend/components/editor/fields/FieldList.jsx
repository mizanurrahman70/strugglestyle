import { FieldRenderer } from './FieldRenderer';

// The fields of an object (a section's props, a group, a repeater item), each reading and writing its own key.
export function FieldList({ fields, value, onChange, path, errors }) {
  return Object.entries(fields).map(([key, field]) => (
    <FieldRenderer
      key={key}
      name={key}
      field={field}
      value={value[key]}
      onChange={(next) => onChange({ ...value, [key]: next })}
      path={[...path, key]}
      errors={errors}
    />
  ));
}
