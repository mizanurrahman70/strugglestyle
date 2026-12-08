import { CategoryChips } from './CategoryChips';
import { Field } from './Field';
import { formClasses as c } from './classes';

// Step 1: category chips, style or look, fabric and wash.
export function ProductFields({ categories, selected, onToggle, values, onChange }) {
  const text = (name, id, placeholder) => (
    <input className={c.input} id={id} name={name} value={values[name]} onChange={onChange} placeholder={placeholder} />
  );
  return (
    <div className={c.block}>
      <h2 className={c.step}>
        <b className={c.stepNum}>1</b>Your product
      </h2>
      <div className={c.row}>
        <div className={`${c.field} ${c.full}`}>
          <label className={c.label}>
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
