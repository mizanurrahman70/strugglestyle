import { colourOf, swatchSmallUrl, worn } from '../utils';
import { useFieldPaths } from '../BuilderText';

// Fabric cards led by the fabric's own texture, shown in the first worn garment's colour when the fabric has it.
export function FabricPicker({ cat, sel, onPick }) {
  const first = colourOf(cat, sel, worn(cat, sel)[0].id);
  const { field } = useFieldPaths();
  return (
    <div className="grid grid-cols-[1fr_1fr] gap-[10px]" role="radiogroup" aria-label="Fabric">
      {cat.fabrics.map((f, index) => {
        const colour = f.colours.some(([id]) => id === first) ? first : f.colours[0][0];
        return (
          <button
            key={f.id}
            type="button"
            {...field(`fabrics[${index}].label`)}
            className="relative flex items-center gap-3 rounded-[14px] border border-line py-2 pr-3 pl-2 text-left [transition:border-color_.2s,box-shadow_.2s] hover:border-[#B9C2BD] focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2 aria-checked:border-text aria-checked:shadow-[inset_0_0_0_1px_var(--text)]"
            role="radio"
            aria-checked={f.id === sel.fabric}
            onClick={() => onPick(f.id)}
          >
            <span
              className="size-[52px] flex-none rounded-[10px] shadow-[inset_0_0_0_1px_rgba(0,0,0,.08)] [background:var(--t)_center/cover]"
              style={{ '--t': `url('${swatchSmallUrl(cat, f.id, colour)}')` }}
            />
            <span>
              <b className="block text-[13.5px] leading-[1.25] font-semibold">{f.label}</b>
              <small className="text-[12px] text-muted">{f.gsm}</small>
            </span>
          </button>
        );
      })}
    </div>
  );
}
