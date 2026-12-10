// Sustainability as it rendered before the CMS: the fallback while CMS_API_URL is unset or the CMS has no page for it.
// Removed with the old services at cut-over (task 11.4).
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { ContentRow } from '@/components/shared/ContentRow/ContentRow';
import { PoCta } from '@/components/shared/PoCta/PoCta';
import { FocusLinks } from '@/components/sustainability/FocusLinks/FocusLinks';
import { getSustainability } from '@/services/sustainability';

// Sustainability: the title with four focus links, five alternating text + image rows (the first
// fills the screen on desktop), and the closing call to action.
export async function LegacySustainability() {
  const { intro, sections, cta } = await getSustainability();
  return (
    <>
      <main data-headings="500">
        <PageTitle variant="sustainability" title={intro.title} lead={intro.lead}>
          <FocusLinks focus={intro.focus} />
        </PageTitle>
        {sections.map((section, i) => (
          <ContentRow key={section.key} section={section} fullHeight={i === 0} />
        ))}
        <PoCta {...cta} />
      </main>
      <SiteFooter variant="doc" />
    </>
  );
}
