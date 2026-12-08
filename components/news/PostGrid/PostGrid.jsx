import { PostCard } from '@/components/news/PostCard/PostCard';

// The News page grid: four cards across, two on tablets, one on phones. Each card links to its story.
export function PostGrid({ stories, readMore, label }) {
  return (
    <section id="news" aria-label={label} className="pt-[72px] pb-28 phone:pt-14 phone:pb-20">
      <div className="wrap">
        <div className="grid grid-cols-[repeat(4,1fr)] gap-5 lt-960:grid-cols-[1fr_1fr] phone:grid-cols-[1fr]">
          {stories.map((story, i) => (
            <PostCard key={story.id} story={story} index={i} readMore={readMore} variant="news" />
          ))}
        </div>
      </div>
    </section>
  );
}
