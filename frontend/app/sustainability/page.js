import { LegacySustainability } from '@/components/sustainability/LegacySustainability';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { SectionList } from '@/components/sections/SectionList';
import { loadPage } from '@/services/cms/api';
import { buildMetadata } from '@/services/seo';

export const generateMetadata = () => buildMetadata('sustainability');

// Sustainability renders from its page document in the CMS (task 6.4): its sections, their order and which are hidden are
// content. While CMS_API_URL is unset or the API has no such page, it renders from the local data as before.
export default async function SustainabilityPage() {
  const page = await loadPage('sustainability');
  if (!page) return <LegacySustainability />;
  return (
    <>
      <main data-headings="500">
        <SectionList sections={page.sections} />
      </main>
      <SiteFooter variant="doc" />
    </>
  );
}
