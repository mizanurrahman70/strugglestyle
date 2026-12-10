// News as it rendered before the CMS: the fallback while CMS_API_URL is unset or the CMS has no page for it.
// Removed with the old services at cut-over (task 11.4).
import { PostGrid } from '@/components/news/PostGrid/PostGrid';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { getNewsIntro, getStories } from '@/services/news';

// News: the title band and a grid of story cards, newest first.
export async function LegacyNews() {
  const [intro, stories] = await Promise.all([getNewsIntro(), getStories()]);
  return (
    <>
      <main>
        <PageTitle variant="news" title={intro.title} lead={intro.lead} titleId="news-title" />
        <PostGrid stories={stories} readMore={intro.readMore} label={intro.ariaLabel} />
      </main>
      <SiteFooter />
    </>
  );
}
