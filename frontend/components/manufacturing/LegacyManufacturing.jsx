// Manufacturing as it rendered before the CMS: the fallback while CMS_API_URL is unset or the CMS has no page for it.
// Removed with the old services at cut-over (task 11.4).
import { FactoryGlance } from '@/components/manufacturing/FactoryGlance/FactoryGlance';
import { MfgIntro } from '@/components/manufacturing/MfgIntro/MfgIntro';
import { Partners } from '@/components/manufacturing/Partners/Partners';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { PoCta } from '@/components/shared/PoCta/PoCta';
import { ProcessFlow } from '@/components/shared/ProcessFlow/ProcessFlow';
import { SectionBoundary } from '@/components/shared/SectionBoundary';
import { getFactories, getManufacturingCta, getMfgIntro, getPartners, getProcess } from '@/services/manufacturing';

// Manufacturing: the order process (the page's h1), production capacity, the factories at a glance,
// our partners, and the closing call to action.
export async function LegacyManufacturing() {
  const [process, intro, glance, partners, cta] = await Promise.all([
    getProcess('manufacturing'),
    getMfgIntro(),
    getFactories(),
    getPartners(),
    getManufacturingCta(),
  ]);
  return (
    <>
      <main className="pt-[var(--header-h)]">
        <ProcessFlow process={process} mode="page" />
        <MfgIntro intro={intro} />
        <FactoryGlance intro={glance.intro} factories={glance.factories} />
        <SectionBoundary>
          <Partners partners={partners} />
        </SectionBoundary>
        <PoCta {...cta} hover="green" motion="full" compactAt="lt-760" />
      </main>
      <SiteFooter />
    </>
  );
}
