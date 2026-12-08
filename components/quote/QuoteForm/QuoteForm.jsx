'use client';

import { useRef } from 'react';
import { ContactFields } from './ContactFields';
import { OrderFields } from './OrderFields';
import { ProductFields } from './ProductFields';
import { SentState } from './SentState';
import { formClasses as c } from './classes';
import { useQuoteForm } from './useQuoteForm';

// The quote request form (client root). `prefill` and `builder` come from the address, read on the
// server, so the fields are filled in the first paint. A valid submit hands off to the email app
// (services/quote.js) and swaps the form for the "ready to send" panel.
export function QuoteForm({ page, prefill, builder, email }) {
  const cardRef = useRef(null);
  const formRef = useRef(null);
  const f = useQuoteForm({ prefill, builder, email, countries: page.countries, cardRef, formRef });
  return (
    <div className={c.card} ref={cardRef}>
      {f.sent ? (
        <SentState done={page.done} email={email} />
      ) : (
        <form ref={formRef} onSubmit={f.onSubmit} noValidate>
          <ProductFields
            categories={page.categories}
            selected={f.selected}
            onToggle={f.onToggle}
            values={f.values}
            onChange={f.onChange}
          />
          <OrderFields
            shippingOptions={page.shippingOptions}
            values={f.values}
            onChange={f.onChange}
            errors={f.errors}
            fileNames={f.fileNames}
            onFiles={f.onFiles}
          />
          <ContactFields page={page} values={f.values} onChange={f.onChange} errors={f.errors} />
        </form>
      )}
    </div>
  );
}
