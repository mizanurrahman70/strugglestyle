import { Img } from '@/components/ui/Img';
import { isWorn, tileUrl } from '../utils';
import { useFieldPaths } from '../BuilderText';

// Garment tiles, each cropped from the current look so it takes the selected colour. Worn garments read aria-pressed.
export function GarmentPicker({ cat, sel, onPick }) {
  const { field } = useFieldPaths();
  return (
    <div className="grid grid-cols-3 gap-[10px] lt-760:gap-2">
      {cat.garments.map((g, index) => (
        <button
          key={g.id}
          type="button"
          {...field(`garments[${index}].label`)}
          className="group/gar relative aspect-[4/5] min-w-0 text-left focus-visible:[outline:2px_solid_var(--green-600)] focus-visible:outline-offset-2"
          aria-pressed={isWorn(sel, g.id)}
          aria-label={g.label}
          onClick={() => onPick(g.id)}
        >
          <span className="absolute inset-0 overflow-hidden rounded-[16px] bg-[linear-gradient(180deg,#F6F5F1,#ECEAE3)] [outline:1.5px_solid_transparent] outline-offset-2 [transition:outline-color_.2s,box-shadow_.3s] group-hover/gar:shadow-[0_16px_28px_-18px_rgba(15,31,23,.55)] group-aria-pressed/gar:shadow-[0_18px_30px_-18px_rgba(15,31,23,.5)] group-aria-pressed/gar:[outline-color:var(--text)]">
            <Img
              src={tileUrl(cat, sel, g)}
              alt=""
              loading="eager"
              className="absolute top-1/2 left-1/2 h-[calc(var(--z)*100%)] w-auto max-w-none [transform:translate(-50%,calc(var(--y)*-1))] [transition:transform_.7s_var(--ease)] group-hover/gar:[transform:translate(-50%,calc(var(--y)*-1))_scale(1.04)]"
              style={{ '--y': `${g.focus[0]}%`, '--z': g.focus[1] }}
            />
          </span>
          <span className="absolute bottom-[10px] left-[10px] rounded-[999px] bg-[rgba(255,255,255,.9)] px-[11px] py-[5px] text-[12px] font-semibold whitespace-nowrap backdrop-blur-[8px] [transition:opacity_.3s]">
            {g.label}
          </span>
          <span
            className="absolute top-[10px] right-[10px] grid size-6 [transform:scale(.5)] place-items-center rounded-full bg-text text-white opacity-0 [transition:opacity_.2s,transform_.3s_var(--spring)] group-aria-pressed/gar:[transform:none] group-aria-pressed/gar:opacity-100 [&_svg]:size-3"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 12l5 5L20 7" />
            </svg>
          </span>
        </button>
      ))}
    </div>
  );
}
