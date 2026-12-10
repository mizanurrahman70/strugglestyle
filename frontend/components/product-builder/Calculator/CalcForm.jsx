import { cn } from '@/utils/cn';
import { Field } from './Field';
import { useBuilderText, useFieldPaths } from '../BuilderText';

// The five fields: quantity, MOQ, GSM, CM charge and shipping. They hold what the buyer types; GSM, MOQ and CM
// are refilled when the fabric or garments change.
export function CalcForm({ inputs, checks, shipping, gsmRange, onInput }) {
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  const number = (name, props) => (
    <input
      id={props.id}
      className="h-full min-w-0 flex-1 border-0 bg-transparent px-3 font-body text-[14.5px] font-semibold text-text [font-variant-numeric:tabular-nums] outline-0"
      type="number"
      inputMode={props.inputMode ?? 'numeric'}
      min={props.min}
      max={props.max}
      step={props.step}
      value={inputs[name]}
      onChange={(e) => onInput(name, e.target.value)}
    />
  );
  return (
    <form
      className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[10px]"
      noValidate
      onSubmit={(e) => e.preventDefault()}
    >
      <Field
        id="qty"
        label={t.quantity}
        labelAttr={wording('quantity')}
        unit="pcs"
        bad={checks.qtyBad}
        hint={checks.qtyHint}
      >
        {number('qty', { id: 'qty', min: 1, step: 50 })}
      </Field>
      <Field id="moqIn" label={t.moqField} labelAttr={wording('moqField')} unit="pcs" hint={checks.moqHint}>
        {number('moq', { id: 'moqIn', min: 1, step: 50 })}
      </Field>
      <Field id="gsm" label={t.gsm} labelAttr={wording('gsm')} unit="g/m²" hint={checks.gsmHint}>
        {number('gsm', { id: 'gsm', min: gsmRange[0], max: gsmRange[1], step: 5 })}
      </Field>
      <Field id="cmIn" label={t.cm} labelAttr={wording('cm')} unit="$/pc" hint={checks.cmHint}>
        {number('cm', { id: 'cmIn', inputMode: 'decimal', min: 0, step: 0.1 })}
      </Field>
      <Field id="ship" label={t.shipping} labelAttr={wording('shipping')} wide>
        <select
          id="ship"
          className={cn(
            'h-full min-w-0 flex-1 border-0 bg-transparent px-3 font-body text-[14.5px] font-semibold text-text [font-variant-numeric:tabular-nums] outline-0',
            'cursor-pointer text-[13.5px] font-medium',
          )}
          value={inputs.ship}
          onChange={(e) => onInput('ship', e.target.value)}
        >
          {shipping.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </Field>
    </form>
  );
}
