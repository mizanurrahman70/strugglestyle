import { GarmentSwatches } from '../GarmentSwatches';
import { colourLabelOf, swatchSmallUrl, worn } from '../utils';
import { usd } from '../pricing';
import { useFieldPaths } from '../BuilderText';

/** The flyout's title for each rail option, from the builder's wording. */
export const flyTitles = (t) => ({ colour: t.railColour, fabric: t.railFabric, wash: t.railWash, size: t.railSize });

function Option({ checked, onPick, children, price, fieldAttr }) {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-[10px] rounded-[11px] border border-line bg-white px-[10px] py-2 text-left [transition:border-color_.2s,box-shadow_.2s] hover:border-[#B9C2BD] aria-checked:border-text aria-checked:shadow-[inset_0_0_0_1px_var(--text)]"
      role="radio"
      aria-checked={checked}
      onClick={onPick}
      {...fieldAttr}
    >
      {children}
      {price && (
        <em className="ml-auto text-[11.5px] font-semibold whitespace-nowrap text-muted not-italic">{price}</em>
      )}
    </button>
  );
}

// The flyout's body for the open rail option: per-garment colours, the fabrics, the washes or the size types.
export function FlyContent({ kind, cat, sel, actions }) {
  const { field } = useFieldPaths();
  if (kind === 'colour') {
    return worn(cat, sel).map((garment) => (
      <div key={garment.id} className="flex items-center justify-between gap-[10px] px-[2px] py-[6px]">
        <span className="text-[12px] font-semibold [&_small]:block [&_small]:font-normal [&_small]:text-muted">
          {garment.label}
          <small>{colourLabelOf(cat, sel, garment.id)}</small>
        </span>
        <span className="flex gap-[2px]" role="radiogroup" aria-label={`${garment.label} colour`}>
          <GarmentSwatches cat={cat} sel={sel} garment={garment} onPick={actions.pickColour} />
        </span>
      </div>
    ));
  }
  if (kind === 'fabric') {
    return cat.fabrics.map((f, i) => (
      <Option
        key={f.id}
        checked={f.id === sel.fabric}
        onPick={() => actions.pickFabric(f.id)}
        fieldAttr={field(`fabrics[${i}].label`)}
      >
        <span
          className="size-[30px] flex-none rounded-[8px] shadow-[inset_0_0_0_1px_rgba(0,0,0,.08)] [background:var(--t)_center/cover]"
          style={{ '--t': `url('${swatchSmallUrl(cat, f.id, f.colours[0][0])}')` }}
        />
        <span>
          <b className="block text-[12.5px] font-semibold">{f.label}</b>
          <small className="block text-[11px] text-muted">{f.gsm}</small>
        </span>
      </Option>
    ));
  }
  if (kind === 'wash') {
    return cat.washes.map(([id, label, note, cost], i) => (
      <Option
        key={id}
        fieldAttr={field(`washes[${i}].label`)}
        checked={id === sel.wash}
        onPick={() => actions.pickWash(id)}
        price={cost ? `+${usd.format(cost)}` : 'Free'}
      >
        <span>
          <b className="block text-[12.5px] font-semibold">{label}</b>
          <small className="block text-[11px] text-muted">{note}</small>
        </span>
      </Option>
    ));
  }
  return cat.sizeTypes.map(([id, label, run, extra], i) => (
    <Option
      key={id}
      fieldAttr={field(`sizeTypes[${i}].label`)}
      checked={id === sel.size}
      onPick={() => actions.pickSize(id)}
      price={extra ? `+${Math.round(extra * 100)}% fabric` : 'Base'}
    >
      <span>
        <b className="block text-[12.5px] font-semibold">{label}</b>
        <small className="block text-[11px] text-muted">{run}</small>
      </span>
    </Option>
  ));
}
