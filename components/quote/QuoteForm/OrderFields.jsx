import { FileDrop } from './FileDrop';
import { Field } from './Field';

// Step 2: quantity, target price, delivery month, size range, shipping, GSM, files and notes.
export function OrderFields({ shippingOptions, values, onChange, errors, fileNames, onFiles }) {
  const text = (name, id, placeholder, props) => (
    <input
      className="h-12 w-full rounded-[12px] border border-[#DDD6CA] bg-white px-[14px] [font-family:inherit] text-[15px] [line-height:inherit] [font-weight:inherit] text-text [transition:border-color_.2s,box-shadow_.2s] group-data-[bad]/f:border-[#C2410C]! focus:border-green-600 focus:shadow-[0_0_0_3px_rgba(154,117,48,.15)] focus:outline-0"
      id={id}
      name={name}
      value={values[name]}
      onChange={onChange}
      placeholder={placeholder}
      {...props}
    />
  );
  return (
    <div className="not-first:mt-[30px] not-first:border-t not-first:border-border not-first:pt-[30px]">
      <h2 className="mb-[18px] flex items-center gap-3 font-head text-[18px] font-semibold">
        <b className="grid size-7 place-items-center rounded-full bg-green-100 text-[13px] text-green-700">2</b>Order
        details
      </h2>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-x-4 gap-y-[14px] lt-800:grid-cols-[repeat(2,minmax(0,1fr))] phone:grid-cols-[minmax(0,1fr)]">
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
          <select
            className="h-12 w-full rounded-[12px] border border-[#DDD6CA] bg-white px-[14px] [font-family:inherit] text-[15px] [line-height:inherit] [font-weight:inherit] text-text [transition:border-color_.2s,box-shadow_.2s] group-data-[bad]/f:border-[#C2410C]! focus:border-green-600 focus:shadow-[0_0_0_3px_rgba(154,117,48,.15)] focus:outline-0"
            id="qShip"
            name="shipping"
            value={values.shipping}
            onChange={onChange}
          >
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
            className="h-12 h-auto min-h-[120px] w-full resize-y rounded-[12px] border border-[#DDD6CA] bg-white px-[14px] py-3 [font-family:inherit] text-[15px] [line-height:inherit] [font-weight:inherit] text-text [transition:border-color_.2s,box-shadow_.2s] focus:border-green-600 focus:shadow-[0_0_0_3px_rgba(154,117,48,.15)] focus:outline-0"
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
