import { notFound } from 'next/navigation';
import { productPageKey, registry } from '@strugglestyle/sections';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { ProductBuilder } from '@/components/product-builder/ProductBuilder';
import { RelatedLooks } from '@/components/product-builder/Related/RelatedLooks';
import { SectionList } from '@/components/sections/SectionList';
import { loadPage } from '@/services/cms/api';
import { getProductBuilder, getProductBuilderSlugs } from '@/services/products';
import { buildMetadata, buildViewport } from '@/services/seo';

// Only the catalogues in the content layer exist (denim, woven, ...); any other slug is a 404 at build and at request time.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProductBuilderSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const builder = await getProductBuilder((await params).slug);
  return builder ? buildMetadata(builder.seoKey) : {};
}

export async function generateViewport({ params }) {
  const builder = await getProductBuilder((await params).slug);
  return buildViewport(builder?.seoKey);
}

// Local data: the page's styles share its one catalogue, each putting its own top and bottom on the avatar.
const localTabs = (builder) => builder.styles.map((style) => ({ id: style.id, label: style.label, thumb: style.thumb, style, catalogue: builder }));

// A product page: the look builder, then "You may also like", then the product footer. It renders from its page
// document in the CMS (productDenim, ...): its collection tabs, each a builder of its own, and its wording; the
// product's name comes from its category entry. While CMS_API_URL is unset or the API has no such page, it renders from local data.
export default async function ProductPage({ params }) {
  const { slug } = await params;
  const builder = await getProductBuilder(slug);
  if (!builder) notFound();
  const key = productPageKey(slug);
  const page = key ? await loadPage(key) : null;
  return (
    <>
      {page ? (
        <SectionList sections={page.sections} />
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
