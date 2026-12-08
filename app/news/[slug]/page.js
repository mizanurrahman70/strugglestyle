import { notFound } from 'next/navigation';
import { StoryArticle } from '@/components/news/StoryArticle/StoryArticle';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { getNewsIntro, getStories, getStory } from '@/services/news';

// Known stories are prerendered. Any other slug reaches notFound() below, so it gets this route's own
// not-found.js (the legacy message). `dynamicParams = false` would skip it for the generic 404.

export async function generateStaticParams() {
  return (await getStories()).map((s) => ({ slug: s.slug }));
}

// "<story title> | Struggle Style", with the article description (legacy: set from the story's h1).
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const story = await getStory(slug);
  return story ? { title: `${story.title} | Struggle Style`, description: story.lead } : {};
}

export default async function StoryPage({ params }) {
  const { slug } = await params;
  const [story, intro] = await Promise.all([getStory(slug), getNewsIntro()]);
  if (!story) notFound();
  return (
    <>
      <main data-headings="600">
        <StoryArticle story={story} backLabel={intro.backLabel} />
      </main>
      <SiteFooter variant="article" />
    </>
  );
}
