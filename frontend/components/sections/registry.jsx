// Section type -> the server component that renders it (spec: cms-site-integration). Each entry fetches the
// collections its type needs (`needs`) and hands pure props to a view. `defer` streams the section behind a
// skeleton, as Home always did for the sections below the fold. Keep in step with @strugglestyle/sections
// (a test fails when a type has no component or a component has no type).
import { BrandsReachView } from '@/components/home/Brands/BrandsReach';
import { CertificationsView } from '@/components/home/Certifications/Certifications';
import { Hero } from '@/components/home/Hero/Hero';
import { LatestNewsView } from '@/components/home/LatestNews/LatestNews';
import { ProofStats } from '@/components/home/ProofStats/ProofStats';
import { QuoteBandView } from '@/components/home/QuoteBand/QuoteBand';
import { SwatchStudio } from '@/components/home/SwatchStudio/SwatchStudio';
import { CategorySection } from '@/components/shared/CategoryCarousel/CategorySection';
import { ProcessFlow } from '@/components/shared/ProcessFlow/ProcessFlow';
import * as r from '@/services/sections/resolve';
import { getNewsIntro } from '@/services/news';
import { getSiteSettings } from '@/services/settings';

// `render(resolved, extra)`: `resolved` is the resolver's output, `extra` is what the site still reads elsewhere.
export const SECTION_VIEWS = {
  hero: { needs: [], resolve: r.resolveHero, render: (p) => <Hero {...p} /> },
  proofStats: { needs: [], resolve: r.resolveProofStats, render: (p) => <ProofStats {...p} /> },
  swatchStudio: { needs: ['fabrics'], resolve: r.resolveSwatchStudio, render: (p) => <SwatchStudio {...p} /> },
  processFlow: { needs: ['processSteps'], resolve: r.resolveProcessFlow, render: (p) => <ProcessFlow {...p} /> },
  categories: { needs: ['categories'], resolve: r.resolveCategories, render: (p) => <CategorySection {...p} /> },
  certifications: { needs: ['certifications'], resolve: r.resolveCertifications, defer: 'Loading certifications', render: (p) => <CertificationsView {...p} /> },
  brandsReach: { needs: ['brands', 'markets'], resolve: r.resolveBrandsReach, render: (p) => <BrandsReachView {...p} /> },
  latestNews: {
    needs: ['news'],
    resolve: r.resolveLatestNews,
    defer: 'Loading news',
    extra: async () => ({ readMore: (await getNewsIntro()).readMore }),
    render: (p, x) => <LatestNewsView {...p} {...x} />,
  },
  quoteBand: {
    needs: [],
    resolve: r.resolveQuoteBand,
    extra: async () => ({ settings: await getSiteSettings() }),
    render: (p, x) => <QuoteBandView {...p} {...x} />,
  },
};
