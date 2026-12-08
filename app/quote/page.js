import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { QuoteForm } from '@/components/quote/QuoteForm/QuoteForm';
import { QuoteHead } from '@/components/quote/QuoteHead/QuoteHead';
import { QuoteSide } from '@/components/quote/QuoteSide/QuoteSide';
import { readBuilder, readPrefill, summaryRows } from '@/components/quote/utils';
import { getQuotePage } from '@/services/quotePage';
import { buildMetadata } from '@/services/seo';
import { getSiteSettings } from '@/services/settings';

// Quote page head and layout (legacy quote.html: .q-page, .q-head, .q-grid).
export const generateMetadata = () => buildMetadata('quote');

// Quote: the request form, prefilled from the builder or lookbook link. The address is read here on
// the server and handed to the client form, so the fields and the selection card are in the first paint.
export default async function QuotePage({ searchParams }) {
  const [params, page, settings] = await Promise.all([searchParams, getQuotePage(), getSiteSettings()]);
  const prefill = readPrefill(params, { shippingOptions: page.shippingOptions, categories: page.categories });
  return (
    <>
      <main className="bg-[linear-gradient(180deg,var(--soft)_0,#fff_420px)] pt-[calc(84px+56px)] pb-24 phone:pt-[calc(72px+32px)] phone:pb-14">
        <div className="wrap">
          <QuoteHead head={page.head} />
          <div className="grid grid-cols-[minmax(0,1fr)_380px] items-start gap-8 lt-1024:grid-cols-[minmax(0,1fr)]">
            <QuoteForm page={page} prefill={prefill} builder={readBuilder(params)} email={settings.contact.email} />
            <QuoteSide page={page} summary={summaryRows(params)} contact={settings.contact} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
