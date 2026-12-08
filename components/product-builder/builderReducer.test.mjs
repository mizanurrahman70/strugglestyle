import { test } from 'node:test';
import assert from 'node:assert/strict';
import { productBuilders } from '../../data/productBuilder.js';
import { builderReducer, initBuilder } from './builderReducer.js';

const cat = productBuilders.woven;
const start = () => initBuilder({ cat });
const run = (state, type, extra = {}) => builderReducer(state, { type, cat, ...extra });

test('the calculator starts from the look: GSM from the fabric, MOQ and CM from the garments', () => {
  const s = start();
  assert.deepEqual(s.inputs, { qty: '1000', moq: '300', gsm: '115', cm: '5.8', ship: 'sea' });
});

test('GSM, MOQ and CM follow a change of garment or fabric and overwrite typed values', () => {
  let s = run(start(), 'input', { name: 'gsm', value: '140' });
  assert.equal(s.inputs.gsm, '140');
  s = run(s, 'input', { name: 'qty', value: '250' });
  s = run(s, 'colour', { garment: 'shirt', colour: 'sky' }); // colour change: nothing to follow
  assert.equal(s.inputs.gsm, '140');
  s = run(s, 'garment', { id: 'blazer' }); // blazer: MOQ 200, CM 6.5 + 3.0
  assert.equal(s.inputs.moq, '300'); // trousers still 300: max of the worn garments
  assert.equal(s.inputs.cm, '9.5');
  s = run(s, 'fabric', { id: 'ss-s07' });
  assert.equal(s.inputs.gsm, '95');
  assert.equal(s.inputs.qty, '250'); // quantity is never overwritten
});

test('the look transition: a garment turns, a colour or fabric drapes', () => {
  assert.equal(start().mode, undefined);
  assert.equal(run(start(), 'garment', { id: 'dress' }).mode, 'turn');
  assert.equal(run(start(), 'colour', { garment: 'pants', colour: 'black' }).mode, 'drape');
  assert.equal(run(start(), 'fabric', { id: 'ss-s07' }).mode, 'drape');
});

test('ignored changes keep the same state object', () => {
  const s = run(run(start(), 'garment', { id: 'shirt' }), 'garment', { id: 'pants' }); // would leave nothing worn
  assert.equal(s.sel.bottom, 'pants');
  assert.equal(run(s, 'fabric', { id: s.sel.fabric }), s);
});

test('a new garment leaves the swatch view for the whole look', () => {
  let s = run(start(), 'view', { view: 'fabric' });
  s = run(s, 'garment', { id: 'dress' });
  assert.equal(s.view, 'look');
  assert.equal(run(run(start(), 'view', { view: 'detail' }), 'garment', { id: 'dress' }).view, 'detail');
});

test('wash and size change the price only', () => {
  const s = run(run(start(), 'wash', { id: 'stone' }), 'size', { id: 'plus' });
  assert.equal(s.sel.wash, 'stone');
  assert.equal(s.sel.size, 'plus');
  assert.equal(s.mode, undefined);
});

test('a style puts its own garments on the avatar', () => {
  const denim = productBuilders.denim;
  const s = builderReducer(initBuilder({ cat: denim, style: denim.styles[0] }), {
    type: 'style',
    cat: denim,
    style: denim.styles[1],
  });
  assert.deepEqual([s.sel.top, s.sel.bottom], ['shirt', 'skirt']);
  assert.equal(s.mode, 'turn');
});
