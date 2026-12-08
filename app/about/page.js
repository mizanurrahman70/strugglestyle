import { CeoMessage } from '@/components/about/CeoLetter/CeoMessage';
import { Journey } from '@/components/about/Journey/Journey';
import { Locations } from '@/components/about/Locations/Locations';
import { Team } from '@/components/about/Team/Team';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { PoCta } from '@/components/shared/PoCta/PoCta';
import { getAbout } from '@/services/company';
import { buildMetadata } from '@/services/seo';

export const generateMetadata = () => buildMetadata('about');

// About: title band, message from the CEO, the journey band, the team, the offices with a map,
// and the closing call to action.
export default async function AboutPage() {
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
