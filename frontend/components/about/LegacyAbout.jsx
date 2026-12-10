// About as it rendered before the CMS: the fallback while CMS_API_URL is unset or the CMS has no page for it.
// Removed with the old services at cut-over (task 11.4).
import { CeoMessage } from '@/components/about/CeoLetter/CeoMessage';
import { Journey } from '@/components/about/Journey/Journey';
import { Locations } from '@/components/about/Locations/Locations';
import { Team } from '@/components/about/Team/Team';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { PoCta } from '@/components/shared/PoCta/PoCta';
import { getAbout } from '@/services/company';

// About: title band, message from the CEO, the journey band, the team, the offices with a map,
// and the closing call to action.
export async function LegacyAbout() {
  const about = await getAbout();
  return (
    <>
      <main data-headings="500">
        <PageTitle variant="about" title={about.title} />
        <CeoMessage ceo={about.ceo} />
        <Journey journey={about.journey} />
        <Team team={about.team} />
        <Locations locations={about.locations} />
        <PoCta {...about.cta} />
      </main>
      <SiteFooter variant="doc" />
    </>
  );
}
