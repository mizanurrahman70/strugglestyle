import Link from 'next/link';
import { Img } from '@/components/ui/Img';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { postCardClasses } from './classes';
import { newsCardClasses } from './newsClasses';

// A news card: photo, category tag and date, title, a two-line teaser and "Read article". Links to
// the story page. `index` staggers the reveal by .08s per card (legacy --d). `readMore` is the link
// label from the news intro. `variant`: home (Latest cards on Home) | news (the News page grid).
export function PostCard({ story, index = 0, readMore = 'Read article', variant = 'home' }) {
  const news = variant === 'news';
  const c = news ? newsCardClasses : postCardClasses;
  const image = news ? story.cardImage : story.homeImage;
  return (
    <Link href={`/news/${story.slug}`} className={c.card} style={{ '--d': `${(index * 0.08).toFixed(2)}s` }}>
      <div className={c.image}>
        <Img media={image} alt={news ? image.alt : ''} className={c.img} />
      </div>
      <div className={c.body}>
        <div className={c.meta}>
          {news ? <b className={c.tag}>{story.tag}</b> : <span className={c.tag}>{story.tag}</span>}
          <time dateTime={story.date}>{story.dateLabel}</time>
        </div>
        <h3 className={c.title}>{story.title}</h3>
        <p className={c.desc}>{story.teaser}</p>
        <span className={c.link}>
          {readMore}{' '}
          <ArrowRightIcon {...(news ? {} : { strokeLinecap: 'round', strokeLinejoin: 'round' })} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
