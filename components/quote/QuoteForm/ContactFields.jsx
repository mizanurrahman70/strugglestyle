import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { Field } from './Field';
import { formClasses as c } from './classes';

// Step 3: who is asking, the consent line and the submit button.
export function ContactFields({ page, values, onChange, errors }) {
  const text = (name, id, props) => (
    <input className={c.input} id={id} name={name} value={values[name]} onChange={onChange} {...props} />
  );
  return (
    <div className={c.block}>
      <h2 className={c.step}>
        <b className={c.stepNum}>3</b>Your details
      </h2>
      <div className={c.row}>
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
          <select className={c.select} id="qCountry" name="country" value={values.country} onChange={onChange}>
            {page.countries.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>
      <label className={c.consent}>
        <input className={c.consentBox} type="checkbox" />
        <span>{page.consent}</span>
      </label>
      <div className={c.submit}>
        <Button type="submit" className={c.submitBtn}>
          {page.submit.label} <ArrowRightIcon />
        </Button>
        <small className={c.submitNote}>{page.submit.note}</small>
      </div>
    </div>
  );
}
