import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productBuilders } from '../../data/productBuilder.js';
import { calcPrice, checkInputs, leadTime, readInputs } from './pricing.js';

// Expected values were captured once from legacy/products/woven.html (the same inputs typed into the page).
const cat = productBuilders.woven;
const CASES = [
  {
    name: 'default',
    g: ['shirt', 'pants'],
    f: 'ss-w06',
    wash: 'rinse',
    size: 'standard',
    in: {
      qty: '1000',
      gsm: '115',
      moq: '300',
      cm: '5.8',
      ship: 'sea',
    },
    unit: '$11.70',
    total: '$11,696.57',
    tier: 'Add 2,000 pcs to unlock the next volume discount',
    qtyHint: '',
    lead: 'Production 45–60 days · 25–35 days shipping',
    lines: [
      ['Fabric · 3.4 m² at 115 GSM', '$3.17'],
      ['CM charge · Shirt + Trousers', '$5.80'],
      ['Trims & packing', '$1.15'],
      ['Wash · Rinse wash', '$0.30'],
      ['Volume discount · 4%', '−$0.42'],
      ['Overhead & margin', '$1.20'],
      ['Sea freight · 451 kg', '$0.50'],
    ],
  },
  {
    name: 'fob-5000',
    g: ['shirt', 'pants'],
    f: 'ss-w06',
    wash: 'rinse',
    size: 'standard',
    in: {
      qty: '5000',
      gsm: '115',
      moq: '300',
      cm: '5.8',
      ship: 'fob',
    },
    unit: '$10.27',
    total: '$51,335.47',
    tier: '',
    qtyHint: '',
    lead: 'Production 45–60 days · Ready at port',
    lines: [
      ['Fabric · 3.4 m² at 115 GSM', '$3.17'],
      ['CM charge · Shirt + Trousers', '$5.80'],
      ['Trims & packing', '$1.15'],
      ['Wash · Rinse wash', '$0.30'],
      ['Volume discount · 12%', '−$1.25'],
      ['Overhead & margin', '$1.10'],
      ['FOB Chattogram', 'Included'],
    ],
  },
  {
    name: 'below-moq-air',
    g: ['shirt', 'pants'],
    f: 'ss-w06',
    wash: 'rinse',
    size: 'standard',
    in: {
      qty: '200',
      gsm: '115',
      moq: '300',
      cm: '5.8',
      ship: 'air',
    },
    unit: '$15.47',
    total: '$3,094.15',
    tier: '',
    qtyHint: '100 below MOQ · small-run surcharge',
    lead: 'Production 45–60 days · 5–8 days shipping',
    lines: [
      ['Fabric · 3.4 m² at 115 GSM', '$3.17'],
      ['CM charge · Shirt + Trousers', '$5.80'],
      ['Trims & packing', '$1.15'],
      ['Wash · Rinse wash', '$0.30'],
      ['Small-run surcharge · 13%', '+$1.30'],
      ['Overhead & margin', '$1.41'],
      ['Air freight · 90 kg', '$2.35'],
    ],
  },
  {
    name: 'dress-satin-stone-plus',
    g: ['dress'],
    f: 'ss-s07',
    wash: 'stone',
    size: 'plus',
    in: {
      qty: '3000',
      gsm: '95',
      moq: '300',
      cm: '3.8',
      ship: 'express',
    },
    unit: '$10.81',
    total: '$32,441.49',
    tier: 'Add 2,000 pcs to unlock the next volume discount',
    qtyHint: '',
    lead: 'Production 45–60 days · 3–5 days shipping',
    lines: [
      ['Fabric · 2.7 m² at 95 GSM', '$2.54'],
      ['CM charge · Dress', '$3.80'],
      ['Trims & packing', '$0.70'],
      ['Wash · Stone wash', '$0.55'],
      ['Size type · Plus (1X – 4X)', '+12% fabric'],
      ['Volume discount · 8%', '−$0.61'],
      ['Overhead & margin', '$0.84'],
      ['Express courier · 946 kg', '$3.00'],
    ],
  },
  {
    name: 'blazer-skirt-custom',
    g: ['blazer', 'skirt'],
    f: 'ss-w06',
    wash: 'rinse',
    size: 'standard',
    in: {
      qty: '1500',
      gsm: '140',
      moq: '250',
      cm: '9.9',
      ship: 'sea',
    },
    unit: '$16.53',
    total: '$24,790.02',
    tier: 'Add 1,500 pcs to unlock the next volume discount',
    qtyHint: '',
    lead: 'Production 55–70 days · 25–35 days shipping',
    lines: [
      ['Fabric · 3.1 m² at 140 GSM', '$3.52'],
      ['CM charge · Blazer + Skirt', '$9.90'],
      ['Trims & packing', '$1.15'],
      ['Wash · Rinse wash', '$0.30'],
      ['Volume discount · 4%', '−$0.59'],
      ['Overhead & margin', '$1.71'],
      ['Sea freight · 741 kg', '$0.54'],
    ],
  },
  {
    name: 'bleach-extended-1000',
    g: ['shirt', 'pants'],
    f: 'ss-w06',
    wash: 'bleach',
    size: 'extended',
    in: {
      qty: '1000',
      gsm: '115',
      moq: '300',
      cm: '5.8',
      ship: 'sea',
    },
    unit: '$12.89',
    total: '$12,894.37',
    tier: 'Add 2,000 pcs to unlock the next volume discount',
    qtyHint: '',
    lead: 'Production 45–60 days · 25–35 days shipping',
    lines: [
      ['Fabric · 3.6 m² at 115 GSM', '$3.36'],
      ['CM charge · Shirt + Trousers', '$5.80'],
      ['Trims & packing', '$1.15'],
      ['Wash · Bleach wash', '$1.20'],
      ['Size type · Extended (XS – 3XL)', '+6% fabric'],
      ['Volume discount · 4%', '−$0.46'],
      ['Overhead & margin', '$1.33'],
      ['Sea freight · 474 kg', '$0.52'],
    ],
  },
];

for (const c of CASES) {
  test(`legacy parity: ${c.name}`, () => {
    const garments = c.g.map((id) => cat.garments.find((g) => g.id === id));
    const fabric = cat.fabrics.find((f) => f.id === c.f);
    const ship = cat.pricing.shipping.find((s) => s.id === c.in.ship);
    const wash = cat.washes.find((w) => w[0] === c.wash);
    const size = cat.sizeTypes.find((s) => s[0] === c.size);
    const inputs = readInputs(c.in);
    const checked = checkInputs(inputs, cat.pricing);
    assert.equal(checked.valid, true);
    assert.equal(checked.tier, c.tier);
    assert.equal(checked.qtyHint, c.qtyHint);
    assert.equal(leadTime(garments, ship), c.lead);
    const price = calcPrice({ garments, fabric, ship, wash, size, ...inputs }, cat.pricing);
    assert.equal(price.unitLabel, c.unit);
    assert.equal(price.totalLabel, c.total);
    assert.deepEqual(
      price.lines.map((l) => [l.label, l.value]),
      c.lines,
    );
  });
}

test('invalid fields are reported with the legacy hints', () => {
  const checked = checkInputs(readInputs({ qty: '', gsm: '30', moq: '0', cm: '-1' }), cat.pricing);
  assert.equal(checked.valid, false);
  assert.equal(checked.qtyHint, 'Enter 1 or more.');
  assert.equal(checked.gsmHint, 'Enter 60–400.');
  assert.equal(checked.moqHint, 'Enter 1 or more.');
  assert.equal(checked.cmHint, 'Enter 0 or more.');
});
