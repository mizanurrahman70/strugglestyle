import { GarmentSwatches } from '../GarmentSwatches';
import { colourLabelOf, swatchSmallUrl, worn } from '../utils';
import { usd } from '../pricing';
import { flyClasses as c } from './classes';

export const FLY_TITLES = { colour: 'Colour', fabric: 'Fabric', wash: 'Wash', size: 'Size type' };

function Option({ checked, onPick, children, price }) {
  return (
    <button type="button" className={c.option} role="radio" aria-checked={checked} onClick={onPick}>
      {children}
      {price && <em className={c.price}>{price}</em>}
    </button>
  );
}

// The flyout's body for the open rail option: per-garment colours, the fabrics, the washes or the size types.
export function FlyContent({ kind, cat, sel, actions }) {
  if (kind === 'colour') {
    return worn(cat, sel).map((garment) => (
      <div key={garment.id} className={c.row}>
        <span className={c.who}>
          {garment.label}
          <small>{colourLabelOf(cat, sel, garment.id)}</small>
        </span>
        <span className={c.swatches} role="radiogroup" aria-label={`${garment.label} colour`}>
          <GarmentSwatches cat={cat} sel={sel} garment={garment} onPick={actions.pickColour} />
        </span>
      </div>
    ));
  }
  if (kind === 'fabric') {
    return cat.fabrics.map((f) => (
      <Option key={f.id} checked={f.id === sel.fabric} onPick={() => actions.pickFabric(f.id)}>
        <span className={c.texture} style={{ '--t': `url('${swatchSmallUrl(cat, f.id, f.colours[0][0])}')` }} />
        <span>
          <b className={c.name}>{f.label}</b>
          <small className={c.note}>{f.gsm}</small>
        </span>
      </Option>
    ));
  }
  if (kind === 'wash') {
    return cat.washes.map(([id, label, note, cost]) => (
      <Option
        key={id}
        checked={id === sel.wash}
        onPick={() => actions.pickWash(id)}
        price={cost ? `+${usd.format(cost)}` : 'Free'}
      >
        <span>
          <b className={c.name}>{label}</b>
          <small className={c.note}>{note}</small>
        </span>
      </Option>
    ));
  }
  return cat.sizeTypes.map(([id, label, run, extra]) => (
    <Option
      key={id}
      checked={id === sel.size}
      onPick={() => actions.pickSize(id)}
      price={extra ? `+${Math.round(extra * 100)}% fabric` : 'Base'}
    >
      <span>
        <b className={c.name}>{label}</b>
        <small className={c.note}>{run}</small>
      </span>
    </Option>
  ));
}
