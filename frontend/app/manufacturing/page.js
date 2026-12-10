import { LegacyManufacturing } from '@/components/manufacturing/LegacyManufacturing';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { SectionList } from '@/components/sections/SectionList';
import { loadPage } from '@/services/cms/api';
import { buildMetadata } from '@/services/seo';

export const generateMetadata = () => buildMetadata('manufacturing');

// Manufacturing renders from its page document in the CMS (task 6.4): its sections, their order and which are hidden are
// content. While CMS_API_URL is unset or the API has no such page, it renders from the local data as before.
export default async function ManufacturingPage() {
  const page = await loadPage('manufacturing');
  if (!page) return <LegacyManufacturing />;
  return (
    <>
      <main className="pt-[var(--header-h)]">
        <SectionList sections={page.sections} />
      </main>
      <SiteFooter />
    </>
  );
}
