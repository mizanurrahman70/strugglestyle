// The field DSL (design D3). `f.*` builders return frozen, plain descriptors with no behaviour,
// so the same descriptor drives server validation (toZod), the editor input (FieldRenderer) and defaults.
//
//   fields: { title: f.text({ required: true }), slides: f.repeater({ item: { ... }, min: 1, max: 8 }) }
//
// Every builder takes one options object. Unknown options throw, so a typo such as `requried: true` is caught
// when the section is defined and not silently ignored.

export const FIELD_KINDS = Object.freeze([
  'text',
  'textarea',
  'rich',
  'number',
  'boolean',
  'select',
  'link',
  'image',
  'lines',
  'repeater',
  'group',
]);

const made = new WeakSet();
const KEY = /^[A-Za-z][A-Za-z0-9]*$/;

/** True for a descriptor created by an `f.*` builder. */
export const isField = (value) => typeof value === 'object' && value !== null && made.has(value);

/** `titleLines` -> `Title lines`: the label used when a field has none. */
export const humanize = (key) => {
  const spaced = key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
};

export const fieldLabel = (key, field) => field.label ?? humanize(key);

function make(kind, opts, allowed, build = () => ({})) {
  if (typeof opts !== 'object' || opts === null || Array.isArray(opts)) {
    throw new TypeError(`f.${kind}() takes an options object`);
  }
  const known = ['label', 'help', 'required', ...allowed];
  const unknown = Object.keys(opts).filter((key) => !known.includes(key));
  if (unknown.length) {
    throw new TypeError(`f.${kind}(): unknown option ${unknown.join(', ')}. Allowed: ${known.join(', ')}`);
  }
  const field = Object.freeze({
    kind,
    label: opts.label ?? null,
    help: opts.help ?? null,
    required: opts.required === true,
    ...build(opts),
  });
  made.add(field);
  return field;
}

/** A whole number >= 0, or `fallback` when the option is not given. */
function count(kind, name, value, fallback) {
  if (value === undefined) return fallback;
  if (!Number.isInteger(value) || value < 0) throw new TypeError(`f.${kind}(): ${name} must be a whole number >= 0`);
  return value;
}

/** An optional RegExp (without the g or y flags, which make `test` remember its position) and its message. */
function pattern(kind, x) {
  if (x.pattern === undefined) return { pattern: null, patternMessage: null };
  if (!(x.pattern instanceof RegExp) || x.pattern.global || x.pattern.sticky) {
    throw new TypeError(`f.${kind}(): pattern must be a RegExp without the g or y flag`);
  }
  if (typeof x.patternMessage !== 'string' || x.patternMessage === '') {
    throw new TypeError(`f.${kind}(): patternMessage is required with pattern`);
  }
  return { pattern: x.pattern, patternMessage: x.patternMessage };
}

function fieldMap(kind, name, map) {
  if (typeof map !== 'object' || map === null || Array.isArray(map) || Object.keys(map).length === 0) {
    throw new TypeError(`f.${kind}(): ${name} must be an object with at least one field`);
  }
  for (const [key, field] of Object.entries(map)) {
    // Keys end up in Mongo documents, so `$` and `.` (NoSQL operators and paths) are not allowed.
    if (!KEY.test(key)) throw new TypeError(`f.${kind}(): "${key}" is not a valid field name (letters and digits only)`);
    if (!isField(field)) throw new TypeError(`f.${kind}(): "${key}" is not a field (use f.text(), f.image(), ...)`);
  }
  return Object.freeze({ ...map });
}

function selectOptions(raw) {
  if (!Array.isArray(raw) || raw.length === 0) throw new TypeError('f.select(): options must be a non-empty array');
  const options = raw.map((o) => (typeof o === 'string' ? { value: o, label: o } : { value: o?.value, label: o?.label }));
  const values = new Set();
  for (const { value, label } of options) {
    if (typeof value !== 'string' || value === '' || typeof label !== 'string' || label === '') {
      throw new TypeError('f.select(): each option needs a non-empty string value and label');
    }
    if (values.has(value)) throw new TypeError(`f.select(): duplicate option "${value}"`);
    values.add(value);
  }
  return Object.freeze(options.map((o) => Object.freeze(o)));
}

export const f = Object.freeze({
  /** Short single-line text. `max` is the length limit (default 300). `pattern` must match the whole value. */
  text: (o = {}) =>
    make('text', o, ['min', 'max', 'placeholder', 'pattern', 'patternMessage'], (x) => ({
      min: count('text', 'min', x.min, 0),
      max: count('text', 'max', x.max, 300),
      placeholder: x.placeholder ?? null,
      ...pattern('text', x),
    })),

  /** Multi-line plain text (default limit 5000). */
  textarea: (o = {}) =>
    make('textarea', o, ['max', 'placeholder'], (x) => ({
      max: count('textarea', 'max', x.max, 5000),
      placeholder: x.placeholder ?? null,
    })),

  /** Formatted text stored as an HTML string (default limit 50000). It is sanitised where it is rendered. */
  rich: (o = {}) => make('rich', o, ['max'], (x) => ({ max: count('rich', 'max', x.max, 50_000) })),

  number: (o = {}) =>
    make('number', o, ['min', 'max', 'int'], (x) => ({
      min: x.min ?? null,
      max: x.max ?? null,
      int: x.int === true,
    })),

  boolean: (o = {}) => make('boolean', o, []),

  /** One of a fixed list. Options are strings or `{ value, label }`. */
  select: (o = {}) => make('select', o, ['options'], (x) => ({ options: selectOptions(x.options) })),

  /** A `{ label, href }` pair. Optional links are `null` when empty. */
  link: (o = {}) => make('link', o, []),

  /** `{ mediaId?, url, alt, width?, height? }`, denormalised so reads need no join (design D2). */
  image: (o = {}) => make('image', o, []),

  /** A list of short text lines, such as a heading split over lines. `max` is the number of lines. */
  lines: (o = {}) =>
    make('lines', o, ['max', 'maxLength', 'pattern', 'patternMessage'], (x) => ({
      max: count('lines', 'max', x.max, 10),
      maxLength: count('lines', 'maxLength', x.maxLength, 200),
      ...pattern('lines', x),
    })),

  /**
   * A list of items that each have the same fields. `itemLabel` names the text field that titles each item in
   * the editor. `defaultItem()` builds a new item; without it, defaults come from the item fields.
   */
  repeater: (o = {}) =>
    make('repeater', o, ['item', 'min', 'max', 'itemLabel', 'defaultItem'], (x) => {
      const item = fieldMap('repeater', 'item', x.item);
      const min = count('repeater', 'min', x.min, x.required ? 1 : 0);
      const max = count('repeater', 'max', x.max, 50);
      if (min > max) throw new TypeError('f.repeater(): min cannot be greater than max');
      if (x.itemLabel !== undefined && !['text', 'textarea'].includes(item[x.itemLabel]?.kind)) {
        throw new TypeError(`f.repeater(): itemLabel "${x.itemLabel}" must name a text field of the item`);
      }
      if (x.defaultItem !== undefined && typeof x.defaultItem !== 'function') {
        throw new TypeError('f.repeater(): defaultItem must be a function');
      }
      return { item, min, max, itemLabel: x.itemLabel ?? null, defaultItem: x.defaultItem ?? null };
    }),

  /** A fixed set of nested fields stored as one object. */
  group: (o = {}) => make('group', o, ['fields'], (x) => ({ fields: fieldMap('group', 'fields', x.fields) })),
});
