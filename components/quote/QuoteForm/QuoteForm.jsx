'use client';

import { useRef } from 'react';
import { ContactFields } from './ContactFields';
import { OrderFields } from './OrderFields';
import { ProductFields } from './ProductFields';
import { SentState } from './SentState';
import { useQuoteForm } from './useQuoteForm';

// The quote request form (client root). `prefill` and `builder` come from the address, read on the
// server, so the fields are filled in the first paint. A valid submit hands off to the email app
// (services/quote.js) and swaps the form for the "ready to send" panel.
// Quote form classes (legacy quote.html: .q-form, .q-block, .q-step, .q-row, .q-f, .q-chips, .q-drop,
// .q-files, .q-consent, .q-submit, .q-done). A field's error state is the `data-bad` attribute on its
// wrapper (`group/f`), which reproduces `.q-f.bad input, .q-f.bad select` and `.q-f.bad .err`.
export function QuoteForm({ page, prefill, builder, email }) {
  const cardRef = useRef(null);
  const formRef = useRef(null);
  const f = useQuoteForm({ prefill, builder, email, countries: page.countries, cardRef, formRef });
  return (
    <div
      className="rounded-[24px] border border-border bg-white p-9 lt-800:p-7 shadow-[0_30px_60px_-40px_rgba(30,25,21,.35)] phone:rounded-[18px] phone:px-[16px] phone:py-[20px]"
      ref={cardRef}
    >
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
