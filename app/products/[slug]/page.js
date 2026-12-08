import { notFound } from 'next/navigation';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { ProductBuilder } from '@/components/product-builder/ProductBuilder';
import { RelatedLooks } from '@/components/product-builder/Related/RelatedLooks';
import { getProductBuilder, getProductBuilderSlugs } from '@/services/products';
import { buildMetadata, buildViewport } from '@/services/seo';

// Only the catalogues in the content layer exist (denim, woven); any other slug is a 404 at build and at request time.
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

// A product page: the look builder, then "You may also like", then the product footer.
export default async function ProductPage({ params }) {
  const builder = await getProductBuilder((await params).slug);
  if (!builder) notFound();
  return (
    <>
      <ProductBuilder catalogue={builder} />
      <RelatedLooks items={builder.related} />
      <SiteFooter variant="product" />
    </>
  );
}
