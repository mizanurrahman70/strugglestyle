import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMailto, detectCategory, readPrefill, summaryRows, validate } from './utils.js';

const shippingOptions = ['Sea freight', 'Air freight', 'Express courier', 'FOB Chattogram'];
const categories = ['Denim', 'Woven', 'Knit', 'Sweater', 'Lingerie'];
const opts = { shippingOptions, categories };

test('prefill maps the builder hand-off onto the fields', () => {
  const { fields } = readPrefill(
    {
      look: 'Shirt + Trousers',
      style: 'SS-SHPT-W06',
      fabric: 'Poplin',
      quantity: '500',
      wash: 'Enzyme',
      size: 'XS – XL',
      gsm: '340',
    },
    opts,
  );
  assert.equal(fields.style, 'Shirt + Trousers (SS-SHPT-W06)');
  assert.equal(fields.fabric, 'Poplin');
  assert.equal(fields.quantity, '500');
  assert.equal(fields.wash, 'Enzyme');
  assert.equal(fields.size, 'XS – XL');
  assert.equal(fields.gsm, '340 g/m²');
});

test('prefill: fabric falls back to swatches; style without a look is just the code', () => {
  const { fields } = readPrefill({ swatches: 'A, B', style: 'X1' }, opts);
  assert.equal(fields.fabric, 'A, B');
  assert.equal(fields.style, '(X1)');
});

test('prefill: no query leaves empty strings and the first shipping option', () => {
  const { fields, categories: cats } = readPrefill({}, opts);
  assert.equal(fields.style, '');
  assert.equal(fields.gsm, '');
  assert.equal(fields.shipping, 'Sea freight');
  assert.deepEqual(cats, []);
});

test('shipping is matched by its first word', () => {
  assert.equal(readPrefill({ shipping: 'Air freight (7 days)' }, opts).fields.shipping, 'Air freight');
  assert.equal(readPrefill({ shipping: 'FOB Chattogram, port' }, opts).fields.shipping, 'FOB Chattogram');
  assert.equal(readPrefill({ shipping: 'Camel' }, opts).fields.shipping, 'Sea freight');
});

test('category comes from `category`, else a category word anywhere in the query', () => {
  assert.deepEqual(readPrefill({ category: 'Knit' }, opts).categories, ['Knit']);
  assert.deepEqual(readPrefill({ look: 'Denim jacket + jeans' }, opts).categories, ['Denim']);
  assert.deepEqual(readPrefill({ fabric: 'Wool SWEATER yarn' }, opts).categories, ['Sweater']);
  assert.deepEqual(readPrefill({ look: 'Dress' }, opts).categories, []);
  assert.equal(detectCategory(new URLSearchParams('look=x&fabric=Woven')), 'woven');
});

test('summary rows keep the legacy order and format', () => {
  const { rows, estimate } = summaryRows({
    swatches: 'S1',
    shipping: 'Sea freight',
    cm: '3.5',
    moq: '300',
    gsm: '340 g/m²',
    quantity: '12000',
    size: 'Women',
    wash: 'Stone',
    fabric: 'Twill',
    style: 'D-01',
    look: 'Jacket',
    estimate: '$12.40',
  });
  assert.deepEqual(rows, [
    ['Look', 'Jacket'],
    ['Style code', 'D-01'],
    ['Fabric', 'Twill'],
    ['Wash', 'Stone'],
    ['Size type', 'Women'],
    ['Quantity', '12,000 pcs'],
    ['GSM', '340 g/m²'],
    ['MOQ', '300 pcs'],
    ['CM charge', '$3.50'],
    ['Shipping', 'Sea freight'],
    ['Swatches', 'S1'],
  ]);
  assert.equal(estimate, '$12.40 / pc');
  assert.deepEqual(summaryRows({}), { rows: [], estimate: '' });
});

test('summary keeps markup as plain strings (rendered as text by the component)', () => {
  assert.deepEqual(summaryRows({ look: '<img onerror=alert(1)>' }).rows, [['Look', '<img onerror=alert(1)>']]);
});

test('validation: quantity ≥ 1, a name, a valid-looking email, in form order', () => {
  assert.deepEqual(validate({ quantity: '', name: '', email: '' }), ['quantity', 'name', 'email']);
  assert.deepEqual(validate({ quantity: '0', name: 'A', email: 'a@b.co' }), ['quantity']);
  assert.deepEqual(validate({ quantity: '5', name: '  ', email: 'a@b.co' }), ['name']);
  assert.deepEqual(validate({ quantity: '5', name: 'A', email: '' }), ['email']);
  assert.deepEqual(validate({ quantity: '5', name: 'A', email: 'a@b' }), ['email']);
  assert.deepEqual(validate({ quantity: '50', name: 'A', email: ' a@b.co ' }), []);
});

test('mailto subject and body match the legacy format', () => {
  const url = buildMailto({
    to: 'info@strugglestyle.net',
    fields: {
      style: 'Shirt + Trousers (SS-SHPT-W06)',
      fabric: 'Poplin',
      wash: '',
      quantity: '500',
      target: '$12.00',
      delivery: '2027-03',
      size: 'XS – XL',
      shipping: 'Sea freight',
      gsm: '',
      message: 'Hi',
      name: 'Jo',
      company: 'Acme',
      email: 'jo@acme.com',
      phone: '',
      country: 'Germany',
    },
    categories: ['Woven', 'Knit'],
    files: ['techpack.pdf', 'ref.png'],
    builder: { moq: '300', cm: '3.5', estimate: '$12.40' },
  });
  const [head, query] = url.split('?');
  assert.equal(head, 'mailto:info@strugglestyle.net');
  const params = new URLSearchParams(query);
  assert.equal(params.get('subject'), 'Quote request — Acme — Shirt + Trousers (SS-SHPT-W06)');
  assert.equal(
    params.get('body'),
    [
      'Category: Woven, Knit',
      'Style: Shirt + Trousers (SS-SHPT-W06)',
      'Fabric: Poplin',
      'Quantity: 500 pcs',
      'Target price: $12.00',
      'Delivery by: 2027-03',
      'Size range: XS – XL',
      'Shipping: Sea freight',
      'MOQ: 300',
      'CM charge: 3.5',
      'Builder estimate: $12.40',
      'Files: techpack.pdf, ref.png (will send)',
      'Notes: Hi',
      '',
      'Name: Jo',
      'Company: Acme',
      'Email: jo@acme.com',
      'Country: Germany',
    ].join('\n'),
  );
  assert.ok(url.includes('subject=Quote%20request%20%E2%80%94%20Acme'));
});

test('mailto subject with no company or style is plain', () => {
  const url = buildMailto({ to: 'a@b.co', fields: { name: 'Jo', email: 'jo@x.co', quantity: '1' } });
  assert.equal(new URLSearchParams(url.split('?')[1]).get('subject'), 'Quote request');
});
