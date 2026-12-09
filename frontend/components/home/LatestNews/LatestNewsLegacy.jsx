import { getLatestIntro } from '@/services/home';
import { getNewsIntro, getStories } from '@/services/news';
import { LatestNewsView } from './LatestNews';

// Reads the current content layer. Removed with the old services at cut-over (task 11.4).
export async function LatestNews() {
  const [intro, news, stories] = await Promise.all([getLatestIntro(), getNewsIntro(), getStories()]);
  return <LatestNewsView intro={intro} readMore={news.readMore} stories={stories} />;
}
