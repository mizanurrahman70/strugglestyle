// Turns field descriptors into Zod schemas (design D3). The server validates drafts with these and the editor
// shows the same messages, so both sides agree on what "valid" means. Objects are strict: unknown keys fail.
import { z } from 'zod';
import { isSafeHref, isSafeUrl } from './urls.js';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Missing values read "Required"; values of the wrong type say what was expected. */
const need = (what) => (issue) => (issue.input === undefined || issue.input === null ? 'Required' : `Must be ${what}`);

function text({ min = 0, max, required, pattern = null, patternMessage }) {
  let s = z.string({ error: need('text') });
  // The pattern is checked first: only the first message per field is shown, and "Use the format YYYY-MM-DD" helps
  // more than "Must be at most 10 characters". Empty values skip it: optional ones are allowed, required ones say "Required".
  if (pattern) s = s.refine((v) => v === '' || pattern.test(v), { error: patternMessage });
  s = s.max(max, { error: `Must be at most ${plural(max, 'character')}` });
  if (min > 0) s = s.min(min, { error: `Must be at least ${plural(min, 'character')}` });
  return required ? s.refine((v) => v.trim() !== '', { error: 'Required' }) : s;
}

function url(check, message) {
  return z.string({ error: need('text') }).superRefine((value, ctx) => {
    if (value.trim() === '') ctx.addIssue({ code: 'custom', message: 'Required' });
    else if (value.length > 2000) ctx.addIssue({ code: 'custom', message: 'Must be at most 2000 characters' });
    else if (!check(value)) ctx.addIssue({ code: 'custom', message });
  });
}

function number(field) {
  let s = z.number({ error: need('a number') });
  if (field.int) s = s.int({ error: 'Must be a whole number' });
  if (field.min !== null) s = s.min(field.min, { error: `Must be at least ${field.min}` });
  if (field.max !== null) s = s.max(field.max, { error: `Must be at most ${field.max}` });
  return s;
}

function shapeOf(fields) {
  return Object.fromEntries(Object.entries(fields).map(([key, field]) => [key, fieldSchema(field)]));
}

/** The Zod schema for one field. Optional fields also accept `null` and a missing key. */
export function fieldSchema(field) {
  let schema;
  switch (field.kind) {
    case 'text':
      schema = text(field);
      break;
    case 'textarea':
    case 'rich':
      schema = text({ max: field.max, required: field.required });
      break;
    case 'number':
      schema = number(field);
      break;
    case 'boolean':
      schema = z.boolean({ error: need('true or false') });
      break;
    case 'select':
      schema = z.enum(
        field.options.map((o) => o.value),
        { error: (issue) => (issue.input == null ? 'Required' : 'Choose one of the options') },
      );
      break;
    case 'link':
      schema = z.strictObject(
        {
          label: text({ max: 100, required: true }),
          href: url(isSafeHref, 'Use a page path (/about), an #anchor, an https:// address, mailto: or tel:'),
        },
        { error: need('a link') },
      );
      break;
    case 'image':
      schema = z.strictObject(
        {
          mediaId: z.string().min(1).max(64).nullish(),
          url: url(isSafeUrl, 'Use a path starting with / or an https:// address'),
          alt: z.string({ error: need('text') }).max(300, { error: 'Must be at most 300 characters' }),
          width: z.number().int().positive().nullish(),
          height: z.number().int().positive().nullish(),
        },
        { error: need('an image') },
      );
      break;
    case 'lines': {
      const line = text({ max: field.maxLength, required: true, pattern: field.pattern, patternMessage: field.patternMessage });
      schema = z
        .array(line, { error: need('a list of lines') })
        .max(field.max, { error: `Use at most ${plural(field.max, 'line')}` });
      if (field.required) schema = schema.min(1, { error: 'Required' });
      break;
    }
    case 'repeater':
      schema = z
        .array(z.strictObject(shapeOf(field.item), { error: need('an item') }), { error: need('a list') })
        .min(field.min, { error: `Add at least ${plural(field.min, 'item')}` })
        .max(field.max, { error: `Use at most ${plural(field.max, 'item')}` });
      break;
    case 'group':
      schema = z.strictObject(shapeOf(field.fields), { error: need('a group of fields') });
      break;
    default:
      throw new TypeError(`Unknown field kind "${field.kind}"`);
  }
  const mustHaveValue = field.required || (field.kind === 'repeater' && field.min > 0);
  return mustHaveValue ? schema : schema.nullish();
}

const cache = new WeakMap();

/** The strict Zod schema for a section's `props`. */
export function toZod(def) {
  let schema = cache.get(def);
  if (!schema) {
    schema = z.strictObject(shapeOf(def.fields), { error: need('an object') });
    cache.set(def, schema);
  }
  return schema;
}
