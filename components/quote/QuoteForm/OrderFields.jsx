import { FileDrop } from './FileDrop';
import { Field } from './Field';
import { formClasses as c } from './classes';

// Step 2: quantity, target price, delivery month, size range, shipping, GSM, files and notes.
export function OrderFields({ shippingOptions, values, onChange, errors, fileNames, onFiles }) {
  const text = (name, id, placeholder, props) => (
    <input
      className={c.input}
      id={id}
      name={name}
      value={values[name]}
      onChange={onChange}
      placeholder={placeholder}
      {...props}
    />
  );
  return (
    <div className={c.block}>
      <h2 className={c.step}>
        <b className={c.stepNum}>2</b>Order details
      </h2>
      <div className={c.rowThree}>
        <Field id="qQty" label="Quantity" hint="pcs" bad={errors.includes('quantity')} error="Enter a quantity.">
          {text('quantity', 'qQty', '1000', { type: 'number', min: 1, step: 50, inputMode: 'numeric', required: true })}
        </Field>
        <Field id="qTarget" label="Target price" hint="per pc">
          {text('target', 'qTarget', 'e.g. $12.00')}
        </Field>
        <Field id="qDate" label="Delivery by">
          {text('delivery', 'qDate', undefined, { type: 'month' })}
        </Field>
        <Field id="qSize" label="Size range">
          {text('size', 'qSize', 'e.g. XS – XL')}
        </Field>
        <Field id="qShip" label="Shipping">
          <select className={c.select} id="qShip" name="shipping" value={values.shipping} onChange={onChange}>
            {shippingOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id="qGsm" label="GSM / weight" hint="optional">
          {text('gsm', 'qGsm', 'e.g. 340 g/m²')}
        </Field>
        <FileDrop names={fileNames} onFiles={onFiles} />
        <Field id="qMsg" label="Anything else?" full>
          <textarea
            className={c.textarea}
            id="qMsg"
            name="message"
            value={values.message}
            onChange={onChange}
            placeholder="Fit, trims, labels, packaging, certifications you need…"
          />
        </Field>
      </div>
    </div>
  );
}
