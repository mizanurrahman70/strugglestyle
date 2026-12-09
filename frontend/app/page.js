import { Suspense } from 'react';
import { BrandsReach } from '@/components/home/Brands/BrandsReach';
import { Certifications } from '@/components/home/Certifications/Certifications';
import { Hero } from '@/components/home/Hero/Hero';
import { LatestNews } from '@/components/home/LatestNews/LatestNews';
import { ProofStats } from '@/components/home/ProofStats/ProofStats';
import { QuoteBand } from '@/components/home/QuoteBand/QuoteBand';
import { SwatchStudio } from '@/components/home/SwatchStudio/SwatchStudio';
import { HashScroll } from '@/components/layout/HashScroll';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { CardSkeleton } from '@/components/loading/CardSkeleton';
import { CategorySection } from '@/components/shared/CategoryCarousel/CategorySection';
import { ProcessFlow } from '@/components/shared/ProcessFlow/ProcessFlow';
import { SectionBoundary } from '@/components/shared/SectionBoundary';
import { getCategories, getCategoriesIntro, getSwatches, getSwatchesIntro } from '@/services/catalog';
import { getHeroSlides, getProofStats } from '@/services/home';
import { getProcess } from '@/services/manufacturing';

// Home, in legacy order. Above the fold (hero, proof, flow, categories) renders with the page; the
// data-driven sections below it (certifications, brands, news) stream in behind Suspense and each sit
// in an error boundary, so one failing or slow section never blocks the rest.
// Anchors: #about (proof), #process, #products, #certifications, #quote.
export default async function HomePage() {
  const [slides, stats, swatches, swatchIntro, process, categories, categoriesIntro] = await Promise.all([
    getHeroSlides(),
    getProofStats(),
    getSwatches(),
    getSwatchesIntro(),
    getProcess('home'),
    getCategories(),
    getCategoriesIntro(),
  ]);
  return (
    <>
      <HashScroll />
      <main data-headings="500">
        <Hero slides={slides} />
        <ProofStats stats={stats} />
        <SwatchStudio swatches={swatches} intro={swatchIntro} />
        <ProcessFlow process={process} mode="home" />
        <CategorySection intro={categoriesIntro} categories={categories} variant="home" />
        <SectionBoundary>
          <Suspense fallback={<CardSkeleton label="Loading certifications" />}>
            <Certifications />
          </Suspense>
        </SectionBoundary>
        <SectionBoundary>
          <BrandsReach />
        </SectionBoundary>
        <SectionBoundary>
          <Suspense fallback={<CardSkeleton label="Loading news" />}>
            <LatestNews />
          </Suspense>
        </SectionBoundary>
        <QuoteBand />
      </main>
      <SiteFooter variant="home" />
    </>
  );
}
