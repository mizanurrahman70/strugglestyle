import { PostCard } from '@/components/news/PostCard/PostCard';
import { getLatestIntro } from '@/services/home';
import { getNewsIntro, getStories } from '@/services/news';

// "Latest from Struggle Style": the four newest stories as cards. An async server section: Home wraps
// it in Suspense and an error boundary, so slow or failed news never blocks the rest of the page.
export async function LatestNews() {
  const [intro, news, stories] = await Promise.all([getLatestIntro(), getNewsIntro(), getStories()]);
  return (
    <section
      className="flex min-h-[calc(100svh-84px)] flex-col justify-center py-[clamp(32px,6vh,80px)] text-center"
      id="latest"
      aria-labelledby="latest-title"
    >
      <div className="wrap w-full">
        <div className="rv">
          <h2 className="mb-[14px] max-w-none" id="latest-title">
            {intro.title}
          </h2>
          <p className="lead mx-auto mb-12 max-w-[640px] hover-desk:mb-20">{intro.lead}</p>
        </div>
        <div className="grid grid-cols-4 gap-5 text-left lt-1000:grid-cols-2 lt-560:grid-cols-1">
          {stories.map((story, i) => (
            <PostCard key={story.id} story={story} index={i} readMore={news.readMore} />
          ))}
        </div>
      </div>
    </section>
  );
}
