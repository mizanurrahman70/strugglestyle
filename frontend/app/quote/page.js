import { LegacyQuote } from '@/components/quote/LegacyQuote';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { SectionList } from '@/components/sections/SectionList';
import { loadPage } from '@/services/cms/api';
import { buildMetadata } from '@/services/seo';

// Quote page head and layout (legacy quote.html: .q-page, .q-head, .q-grid).
export const generateMetadata = () => buildMetadata('quote');

// Quote renders from its page document in the CMS (task 6.4). The form is prefilled from the builder or lookbook
// link, so the search params go to the section (`context`) and the fields are in the first paint.
export default async function QuotePage({ searchParams }) {
  const page = await loadPage('quote');
  if (!page) return <LegacyQuote searchParams={searchParams} />;
  return (
    <>
      <main className="bg-[linear-gradient(180deg,var(--soft)_0,#fff_420px)] pt-[calc(84px+56px)] pb-24 phone:pt-[calc(72px+32px)] phone:pb-14">
        <SectionList sections={page.sections} context={{ searchParams: await searchParams }} />
      </main>
      <SiteFooter />
    </>
  );
}
