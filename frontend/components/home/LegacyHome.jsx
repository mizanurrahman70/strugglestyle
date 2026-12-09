import { Suspense } from 'react';
import { BrandsReach } from '@/components/home/Brands/BrandsReachLegacy';
import { Certifications } from '@/components/home/Certifications/CertificationsLegacy';
import { Hero } from '@/components/home/Hero/Hero';
import { LatestNews } from '@/components/home/LatestNews/LatestNewsLegacy';
import { ProofStats } from '@/components/home/ProofStats/ProofStats';
import { QuoteBand } from '@/components/home/QuoteBand/QuoteBandLegacy';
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

// Home as it rendered before the CMS (task 6.4): the fallback while CMS_API_URL is unset or the CMS has no home page.
// Removed with the old services at cut-over (task 11.4). Home, in legacy order. Above the fold (hero, proof, flow, categories) renders with the page; the
// data-driven sections below it (certifications, brands, news) stream in behind Suspense and each sit
// in an error boundary, so one failing or slow section never blocks the rest.
// Anchors: #about (proof), #process, #products, #certifications, #quote.
export async function LegacyHome() {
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
