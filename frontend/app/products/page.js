import { LegacyProducts } from '@/components/products/LegacyProducts';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { SectionList } from '@/components/sections/SectionList';
import { loadPage } from '@/services/cms/api';
import { buildMetadata } from '@/services/seo';

export const generateMetadata = () => buildMetadata('products');

// Products renders from its page document in the CMS (task 6.4): its sections, their order and which are hidden are
// content. While CMS_API_URL is unset or the API has no such page, it renders from the local data as before.
export default async function ProductsPage() {
  const page = await loadPage('products');
  if (!page) return <LegacyProducts />;
  return (
    <>
      <main data-headings="500" data-page="products" className="pt-[84px] phone:pt-[72px]">
        <SectionList sections={page.sections} />
      </main>
      <SiteFooter variant="doc" />
    </>
  );
}
