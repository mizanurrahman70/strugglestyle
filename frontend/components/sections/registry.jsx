// Section type -> the server component that renders it (spec: cms-site-integration). Each entry fetches the
// collections its type needs (`needs`) and hands pure props to a view. `defer` streams the section behind a
// skeleton, as Home always did for the sections below the fold. Keep in step with @strugglestyle/sections
// (a test fails when a type has no component or a component has no type).
import { CeoMessage } from '@/components/about/CeoLetter/CeoMessage';
import { Journey } from '@/components/about/Journey/Journey';
import { Locations } from '@/components/about/Locations/Locations';
import { Team } from '@/components/about/Team/Team';
import { LookbookSkeleton } from '@/components/loading/LookbookSkeleton';
import { FactoryGlance } from '@/components/manufacturing/FactoryGlance/FactoryGlance';
import { MfgIntro } from '@/components/manufacturing/MfgIntro/MfgIntro';
import { Partners } from '@/components/manufacturing/Partners/Partners';
import { PostGrid } from '@/components/news/PostGrid/PostGrid';
import { Lookbook } from '@/components/products/Lookbook/Lookbook';
import { ProductBuilder } from '@/components/product-builder/ProductBuilder';
import { RelatedLooks } from '@/components/product-builder/Related/RelatedLooks';
import { QuoteForm } from '@/components/quote/QuoteForm/QuoteForm';
import { QuoteHead } from '@/components/quote/QuoteHead/QuoteHead';
import { QuoteSide } from '@/components/quote/QuoteSide/QuoteSide';
import { readBuilder, readPrefill, summaryRows } from '@/components/quote/utils';
import { ContentRow } from '@/components/shared/ContentRow/ContentRow';
import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { PoCta } from '@/components/shared/PoCta/PoCta';
import { FocusLinks } from '@/components/sustainability/FocusLinks/FocusLinks';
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
import { withFooter, withHeader } from '@/services/settings/siteContent';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { HeaderPreview } from '@/components/layout/Header/HeaderPreview';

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
  // About
  pageTitle: { needs: [], resolve: r.resolvePageTitle, render: (p) => <PageTitle variant="about" title={p.title} /> },
  ceoMessage: { needs: [], resolve: r.resolveCeoMessage, render: (p) => <CeoMessage {...p} /> },
  journey: { needs: [], resolve: r.resolveJourney, render: (p) => <Journey {...p} /> },
  team: { needs: [], resolve: r.resolveTeam, render: (p) => <Team {...p} /> },
  locations: { needs: [], resolve: r.resolveLocations, render: (p) => <Locations {...p} /> },
  // Shared by About, Manufacturing and Sustainability; the hover colour and padding are the page's layout settings.
  poCta: { needs: [], resolve: r.resolvePoCta, render: (p) => <PoCta {...p} /> },
  // Manufacturing
  mfgIntro: { needs: [], resolve: r.resolveMfgIntro, render: (p) => <MfgIntro {...p} /> },
  factoryGlance: { needs: [], resolve: r.resolveFactoryGlance, render: (p) => <FactoryGlance {...p} /> },
  partners: { needs: [], resolve: r.resolvePartners, render: (p) => <Partners {...p} /> },
  // Sustainability
  sustainabilityIntro: {
    needs: [],
    resolve: r.resolveSustainabilityIntro,
    render: ({ intro }) => (
      <PageTitle variant="sustainability" title={intro.title} lead={intro.lead}>
        <FocusLinks focus={intro.focus} />
      </PageTitle>
    ),
  },
  contentRow: { needs: [], resolve: r.resolveContentRow, render: (p) => <ContentRow {...p} /> },
  // News
  newsGrid: {
    needs: ['news'],
    resolve: r.resolveNewsGrid,
    render: (p) => (
      <>
        <PageTitle variant="news" title={p.title} lead={p.lead} titleId="news-title" />
        <PostGrid stories={p.stories} readMore={p.readMore} label={p.ariaLabel} />
      </>
    ),
  },
  // Quote: the form is prefilled from the page's search params (`context`), read on the server so the first paint has them.
  quoteRequest: {
    needs: [],
    resolve: r.resolveQuoteRequest,
    extra: async () => ({ settings: await getSiteSettings() }),
    render: ({ page }, { settings }, context = {}) => {
      const params = context.searchParams ?? {};
      const prefill = readPrefill(params, { shippingOptions: page.shippingOptions, categories: page.categories });
      return (
        <div className="wrap">
          <QuoteHead head={page.head} />
          <div className="grid grid-cols-[minmax(0,1fr)_380px] items-start gap-8 lt-1024:grid-cols-[minmax(0,1fr)]">
            <QuoteForm page={page} prefill={prefill} builder={readBuilder(params)} email={settings.contact.email} />
            <QuoteSide page={page} summary={summaryRows(params)} contact={settings.contact} />
          </div>
        </div>
      );
    },
  },
  // Site settings: the header and footer, drawn from the draft for the editor.
  siteHeader: {
    needs: [],
    resolve: (props) => props,
    extra: async () => ({ settings: await getSiteSettings() }),
    render: (props, { settings }) => <HeaderPreview settings={withHeader(settings, props)} />,
  },
  siteFooter: {
    needs: [],
    resolve: (props) => props,
    extra: async () => ({ settings: await getSiteSettings() }),
    render: (props, { settings }) => <SiteFooter variant="base" settings={withFooter(settings, props)} />,
  },
  // Products: the looks come from the `looks` collection; the 360° ring streams in behind its own skeleton.
  // Product pages: each collection tab is a builder of its own; the product's name comes from its category entry
  // (needs 'categories', which also puts "Product categories" in the panel, shared with Home and Products).
  productBuilder: {
    needs: ['categories'],
    resolve: r.resolveProductBuilder,
    render: (p) => <ProductBuilder tabs={p.tabs} text={p.text} styleRepeat={1} />,
  },
  relatedLooks: { needs: [], resolve: r.resolveRelatedLooks, render: (p) => <RelatedLooks {...p} /> },
  lookbook: { needs: ['looks'], resolve: r.resolveLookbook, defer: 'Loading lookbook', fallback: <LookbookSkeleton />, render: (p) => <Lookbook {...p} /> },
};
