import { PostGrid } from '@/components/news/PostGrid/PostGrid';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { getNewsIntro, getStories } from '@/services/news';
import { buildMetadata } from '@/services/seo';

export const generateMetadata = () => buildMetadata('news');

// News: the title band and a grid of story cards, newest first.
export default async function NewsPage() {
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
