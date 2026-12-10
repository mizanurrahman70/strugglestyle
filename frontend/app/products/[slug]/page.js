import { notFound } from 'next/navigation';
import { productPageKey, productPageSections, registry } from '@strugglestyle/sections';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { ProductBuilder } from '@/components/product-builder/ProductBuilder';
import { RelatedLooks } from '@/components/product-builder/Related/RelatedLooks';
import { SectionList } from '@/components/sections/SectionList';
import { cmsUrl, getCollection, loadPage } from '@/services/cms/api';
import { getProductBuilder, getProductBuilderSlugs } from '@/services/products';
import { buildMetadata, buildViewport } from '@/services/seo';

// The first products (denim, woven, ...) are built ahead; a product added later under "Product categories" is
// drawn on its first visit. A slug that is neither is a 404.
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getProductBuilderSlugs()).map((slug) => ({ slug }));
}

// A product's entry in the CMS "Product categories" collection, or null (no CMS, no such category, or the CMS is down).
async function categoryOf(slug) {
  if (!cmsUrl()) return null;
  try {
    return (await getCollection('categories')).find((e) => e.slug === slug) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const builder = await getProductBuilder(slug);
  if (builder) return buildMetadata(builder.seoKey);
  const category = await categoryOf(slug);
  return category ? { title: category.data.name, description: category.data.summary } : {};
}

export async function generateViewport({ params }) {
  const builder = await getProductBuilder((await params).slug);
  return buildViewport(builder?.seoKey ?? 'product');
}

// Local data: the page's styles share its one catalogue, each putting its own top and bottom on the avatar.
const localTabs = (builder) => builder.styles.map((style) => ({ id: style.id, label: style.label, thumb: style.thumb, style, catalogue: builder }));

// A product page: the look builder, then "You may also like", then the product footer. It renders from its page
// document in the CMS (productDenim, product-swimwear, ...): its collection tabs, each a builder of its own, and its
// wording; the product's name comes from its category entry. Until that page is published it shows the example
// builder (a product added in the CMS) or the local data (the first products, also while CMS_API_URL is unset).
export default async function ProductPage({ params }) {
  const { slug } = await params;
  const builder = await getProductBuilder(slug);
  const category = builder ? null : await categoryOf(slug);
  if (!builder && !category) notFound();
  const key = productPageKey(slug);
  const page = key ? await loadPage(key) : null;
  return (
    <>
      {page ? (
        <SectionList sections={page.sections} />
      ) : !builder ? (
        <SectionList sections={productPageSections(slug)} />
      ) : (
        <>
          <ProductBuilder tabs={localTabs(builder)} text={registry.get('productBuilder').defaults().text} />
          <RelatedLooks {...registry.get('relatedLooks').defaults()} items={builder.related} />
        </>
      )}
      <SiteFooter variant="product" />
    </>
  );
}
