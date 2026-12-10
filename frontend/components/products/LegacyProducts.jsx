// Products as it rendered before the CMS: the fallback while CMS_API_URL is unset or the CMS has no page for it.
// Removed with the old services at cut-over (task 11.4).
import { Suspense } from 'react';
import { LookbookSkeleton } from '@/components/loading/LookbookSkeleton';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { Lookbook } from '@/components/products/Lookbook/Lookbook';
import { CategorySection } from '@/components/shared/CategoryCarousel/CategorySection';
import { getCategories, getCategoriesIntro } from '@/services/catalog';

// Products: the category carousel, then the 360° lookbook. The lookbook streams in its own Suspense boundary.
export async function LegacyProducts() {
  const [categories, intro] = await Promise.all([getCategories(), getCategoriesIntro()]);
  return (
    <>
      <main data-headings="500" data-page="products" className="pt-[84px] phone:pt-[72px]">
        <CategorySection intro={intro} categories={categories} variant="products" />
        <Suspense fallback={<LookbookSkeleton />}>
          <Lookbook />
        </Suspense>
      </main>
      <SiteFooter variant="doc" />
    </>
  );
}
