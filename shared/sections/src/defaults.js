// Default values for new sections and new repeater items (spec: "Defaults for new sections and items").
// Optional fields default to an empty value that passes validation. Required text and images default to empty
// and fail validation until filled in, so a definition's `defaults()` / `defaultItem()` supplies real placeholders.

/** The default value for one field. */
export function defaultValue(field) {
  switch (field.kind) {
    case 'text':
    case 'textarea':
    case 'rich':
      return '';
    case 'number':
      return field.required ? (field.min ?? 0) : null;
    case 'boolean':
      return false;
    case 'select':
      return field.required ? field.options[0].value : null;
    case 'link':
      return field.required ? { label: '', href: '' } : null;
    case 'image':
      return field.required ? { url: '', alt: '' } : null;
    case 'lines':
      return [];
    case 'repeater':
      return Array.from({ length: field.min }, () => defaultItem(field));
    case 'group':
      return defaultsOf(field.fields);
    default:
      throw new TypeError(`Unknown field kind "${field.kind}"`);
  }
}

function defaultsOf(fields) {
  return Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, defaultValue(field)]));
}

/** A new item for a repeater: its `defaultItem()` when it has one, otherwise the defaults of the item fields. */
export function defaultItem(repeater) {
  return repeater.defaultItem ? repeater.defaultItem() : defaultsOf(repeater.item);
}

/** The props of a new section: field defaults, overridden by the definition's own `defaults()`. */
export function defaultProps(def) {
  return { ...defaultsOf(def.fields), ...def.defaults() };
}

/** The data of a new collection entry: field defaults, overridden by the collection's own `defaults()`. */
export function defaultEntry(def) {
  return { ...defaultsOf(def.fields), ...def.defaults() };
}
