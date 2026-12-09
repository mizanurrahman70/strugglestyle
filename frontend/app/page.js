import { LegacyHome } from '@/components/home/LegacyHome';
import { HashScroll } from '@/components/layout/HashScroll';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { SectionList } from '@/components/sections/SectionList';
import { cmsUrl, getPage } from '@/services/cms/api';

// Home renders from its page document in the CMS (task 6.4): the sections, their order and which are hidden are
// content. Anchors: #about (proof), #process, #products, #certifications, #quote. While CMS_API_URL is unset
// or the API has no home page, the page renders from the local data as before.
export default async function HomePage() {
  let page = null;
  if (cmsUrl()) {
    try {
      page = await getPage('home');
    } catch (error) {
      console.error(`[cms] home page unavailable, using local data: ${error?.message ?? error}`);
    }
  }
  if (!page) return <LegacyHome />;
  return (
    <>
      <HashScroll />
      <main data-headings="500">
        <SectionList sections={page.sections} />
      </main>
      <SiteFooter variant="home" />
    </>
  );
}
