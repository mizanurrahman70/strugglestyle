import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { QuoteForm } from '@/components/quote/QuoteForm/QuoteForm';
import { QuoteHead } from '@/components/quote/QuoteHead/QuoteHead';
import { QuoteSide } from '@/components/quote/QuoteSide/QuoteSide';
import { headClasses as c } from '@/components/quote/QuoteHead/classes';
import { readBuilder, readPrefill, summaryRows } from '@/components/quote/utils';
import { getQuotePage } from '@/services/quotePage';
import { buildMetadata } from '@/services/seo';
import { getSiteSettings } from '@/services/settings';

export const generateMetadata = () => buildMetadata('quote');

// Quote: the request form, prefilled from the builder or lookbook link. The address is read here on
// the server and handed to the client form, so the fields and the selection card are in the first paint.
export default async function QuotePage({ searchParams }) {
  const [params, page, settings] = await Promise.all([searchParams, getQuotePage(), getSiteSettings()]);
  const prefill = readPrefill(params, { shippingOptions: page.shippingOptions, categories: page.categories });
  return (
    <>
      <main className={c.main}>
        <div className="wrap">
          <QuoteHead head={page.head} />
          <div className={c.grid}>
            <QuoteForm page={page} prefill={prefill} builder={readBuilder(params)} email={settings.contact.email} />
            <QuoteSide page={page} summary={summaryRows(params)} contact={settings.contact} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
