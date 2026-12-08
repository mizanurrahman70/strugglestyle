// TEMPORARY fixture (6.5).
import { CategorySection } from '@/components/shared/CategoryCarousel/CategorySection';
import { getCategories, getCategoriesIntro } from '@/services/catalog';

export default async function Fx({ searchParams }) {
  const { v } = await searchParams;
  const [categories, intro] = await Promise.all([getCategories(), getCategoriesIntro()]);
  return (
    <main data-headings="500">
      <CategorySection intro={intro} categories={categories} variant={v === 'products' ? 'products' : 'home'} />
    </main>
  );
}
