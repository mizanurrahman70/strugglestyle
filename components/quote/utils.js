// Quote page logic as pure functions (design D10). Ported from the legacy inline script in
// legacy/quote.html: prefill from the address, the selection summary, validation and the mailto.
import { formatPieces, formatUsd } from '../../utils/format.js';
import { readParam } from '../../utils/query.js';

const CATEGORY_WORD = /denim|woven|knit|sweater|lingerie/i;

// The address query as one "a=1&b=2" string, for the category-word search (legacy: location.search).
function queryText(searchParams) {
  if (!searchParams) return '';
  const entries =
    typeof searchParams.entries === 'function' ? [...searchParams.entries()] : Object.entries(searchParams);
  return entries.flatMap(([key, value]) => [].concat(value).map((v) => `${key}=${v}`)).join('&');
}

// Which category box to tick: `category`, else the first category word anywhere in the query.
export function detectCategory(searchParams) {
  const named = readParam(searchParams, 'category');
  return (named || queryText(searchParams).match(CATEGORY_WORD)?.[0] || '').toLowerCase();
}

// Shipping option whose first word the `shipping` value starts with ("Sea freight (…)" -> "Sea freight").
export function matchShipping(value, options) {
  if (!value) return null;
  return options.find((o) => value.startsWith(o.split(' ')[0])) ?? null;
}

// Initial form values from the address (spec: "Prefill from the address"). Fields with nothing to
// prefill come back as '' so the inputs stay controlled.
export function readPrefill(searchParams, { shippingOptions = [], categories = [] } = {}) {
  const get = (key) => readParam(searchParams, key);
  const style = [get('look'), get('style') && `(${get('style')})`].filter(Boolean).join(' ');
  const cat = detectCategory(searchParams);
  return {
    fields: {
      style,
      fabric: get('fabric') || get('swatches'),
      wash: get('wash'),
      quantity: get('quantity'),
      size: get('size'),
      gsm: get('gsm') && `${get('gsm')} g/m²`,
      shipping: matchShipping(get('shipping'), shippingOptions) ?? shippingOptions[0] ?? '',
    },
    categories: categories.filter((c) => c.toLowerCase() === cat),
  };
}

// Builder values the request carries along (not form fields): MOQ, CM charge, estimate.
export function readBuilder(searchParams) {
  return {
    moq: readParam(searchParams, 'moq'),
    cm: readParam(searchParams, 'cm'),
    estimate: readParam(searchParams, 'estimate'),
  };
}

// Side-card rows in the legacy order and format. Empty when the visitor didn't come from a builder.
export function summaryRows(searchParams) {
  const get = (key) => readParam(searchParams, key);
  const rows = [
    ['Look', get('look')],
    ['Style code', get('style')],
    ['Fabric', get('fabric')],
    ['Wash', get('wash')],
    ['Size type', get('size')],
    ['Quantity', get('quantity') && formatPieces(get('quantity'))],
    ['GSM', get('gsm')],
    ['MOQ', get('moq') && `${get('moq')} pcs`],
    ['CM charge', get('cm') && formatUsd(get('cm'))],
    ['Shipping', get('shipping')],
    ['Swatches', get('swatches')],
  ].filter(([, v]) => v);
  const estimate = get('estimate');
  return { rows, estimate: estimate ? `${estimate} / pc` : '' };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Names of the fields that fail, in form order (legacy checks: quantity ≥ 1, a name, a valid email).
export function validate(fields) {
  const failing = [];
  if (!(Number(fields.quantity) >= 1)) failing.push('quantity');
  if (!String(fields.name ?? '').trim()) failing.push('name');
  if (!EMAIL.test(String(fields.email ?? '').trim())) failing.push('email');
  return failing;
}

// The mailto: link for a valid request. `fields` are the form values, `categories` the ticked chips,
// `files` the chosen file names, `builder` the {moq, cm, estimate} carried from the address.
export function buildMailto({ to, fields: d, categories = [], files = [], builder = {} }) {
  const names = files.join(', ');
  const lines = [
    ['Category', categories.join(', ')],
    ['Style', d.style],
    ['Fabric', d.fabric],
    ['Wash', d.wash],
    ['Quantity', d.quantity && `${d.quantity} pcs`],
    ['Target price', d.target],
    ['Delivery by', d.delivery],
    ['Size range', d.size],
    ['Shipping', d.shipping],
    ['GSM', d.gsm],
    ['MOQ', builder.moq],
    ['CM charge', builder.cm],
    ['Builder estimate', builder.estimate],
    ['Files', names && `${names} (will send)`],
    ['Notes', d.message],
    ['', ''],
    ['Name', d.name],
    ['Company', d.company],
    ['Email', d.email],
    ['Phone', d.phone],
    ['Country', d.country],
  ]
    .filter(([k, v]) => v || !k)
    .map(([k, v]) => (k ? `${k}: ${v}` : ''))
    .join('\n');
  const subject = `Quote request${d.company ? ` — ${d.company}` : ''}${d.style ? ` — ${d.style}` : ''}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
}
