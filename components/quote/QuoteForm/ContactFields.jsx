import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { Field } from './Field';

// Step 3: who is asking, the consent line and the submit button.
export function ContactFields({ page, values, onChange, errors }) {
  const text = (name, id, props) => (
    <input
      className="h-12 w-full rounded-[12px] border border-[#DDD6CA] bg-white px-[14px] [font-family:inherit] text-[15px] [line-height:inherit] [font-weight:inherit] text-text [transition:border-color_.2s,box-shadow_.2s] group-data-[bad]/f:border-[#C2410C]! focus:border-green-600 focus:shadow-[0_0_0_3px_rgba(154,117,48,.15)] focus:outline-0"
      id={id}
      name={name}
      value={values[name]}
      onChange={onChange}
      {...props}
    />
  );
  return (
    <div className="not-first:mt-[30px] not-first:border-t not-first:border-border not-first:pt-[30px]">
      <h2 className="mb-[18px] flex items-center gap-3 font-head text-[18px] font-semibold">
        <b className="grid size-7 place-items-center rounded-full bg-green-100 text-[13px] text-green-700">3</b>Your
        details
      </h2>
      <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-[14px] phone:grid-cols-[minmax(0,1fr)]">
        <Field id="qName" label="Full name" bad={errors.includes('name')} error="Enter your name.">
          {text('name', 'qName', { autoComplete: 'name', required: true })}
        </Field>
        <Field id="qCompany" label="Company / brand">
          {text('company', 'qCompany', { autoComplete: 'organization' })}
        </Field>
        <Field id="qEmail" label="Work email" bad={errors.includes('email')} error="Enter a valid email.">
          {text('email', 'qEmail', { type: 'email', autoComplete: 'email', required: true })}
        </Field>
        <Field id="qPhone" label="Phone / WhatsApp" hint="optional">
          {text('phone', 'qPhone', { type: 'tel', autoComplete: 'tel' })}
        </Field>
        <Field id="qCountry" label="Country" full>
          <select
            className="h-12 w-full rounded-[12px] border border-[#DDD6CA] bg-white px-[14px] [font-family:inherit] text-[15px] [line-height:inherit] [font-weight:inherit] text-text [transition:border-color_.2s,box-shadow_.2s] group-data-[bad]/f:border-[#C2410C]! focus:border-green-600 focus:shadow-[0_0_0_3px_rgba(154,117,48,.15)] focus:outline-0"
            id="qCountry"
            name="country"
            value={values.country}
            onChange={onChange}
          >
            {page.countries.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>
      <label className="mt-[22px] flex items-start gap-[10px] text-[13px] text-muted">
        <input className="mt-[3px] accent-green-700" type="checkbox" />
        <span>{page.consent}</span>
      </label>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Button type="submit" className="px-7 phone:w-full">
          {page.submit.label} <ArrowRightIcon />
        </Button>
        <small className="text-[12.5px] text-muted">{page.submit.note}</small>
      </div>
    </div>
  );
}
