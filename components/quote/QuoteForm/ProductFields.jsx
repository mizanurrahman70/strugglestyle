import { CategoryChips } from './CategoryChips';
import { Field } from './Field';

// Step 1: category chips, style or look, fabric and wash.
export function ProductFields({ categories, selected, onToggle, values, onChange }) {
  const text = (name, id, placeholder) => (
    <input
      className="h-12 w-full rounded-[12px] border border-[#DDD6CA] bg-white px-[14px] [font-family:inherit] text-[15px] [line-height:inherit] [font-weight:inherit] text-text [transition:border-color_.2s,box-shadow_.2s] group-data-[bad]/f:border-[#C2410C]! focus:border-green-600 focus:shadow-[0_0_0_3px_rgba(154,117,48,.15)] focus:outline-0"
      id={id}
      name={name}
      value={values[name]}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
  return (
    <div className="not-first:mt-[30px] not-first:border-t not-first:border-border not-first:pt-[30px]">
      <h2 className="mb-[18px] flex items-center gap-3 font-head text-[18px] font-semibold">
        <b className="grid size-7 place-items-center rounded-full bg-green-100 text-[13px] text-green-700">1</b>Your
        product
      </h2>
      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-[14px] phone:grid-cols-[minmax(0,1fr)]">
        <div className={`${'group/f flex min-w-0 flex-col gap-[6px]'} ${'[grid-column:1/-1]'}`}>
          <label className="text-[12.5px] font-semibold text-text [&_small]:font-normal [&_small]:text-muted">
            Category <small>· pick one or more</small>
          </label>
          <CategoryChips options={categories} selected={selected} onToggle={onToggle} />
        </div>
        <Field id="qStyle" label="Style or look" full>
          {text('style', 'qStyle', 'e.g. Denim jacket & straight jeans')}
        </Field>
        <Field id="qFabric" label="Fabric & colour">
          {text('fabric', 'qFabric', 'e.g. Eco-wash denim, indigo')}
        </Field>
        <Field id="qWash" label="Wash / finish" hint="optional">
          {text('wash', 'qWash', 'e.g. Enzyme wash')}
        </Field>
      </div>
    </div>
  );
}
