import Link from 'next/link';
import { Img } from '@/components/ui/Img';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { cn } from '@/utils/cn';

// A news card: photo, category tag and date, title, a two-line teaser and "Read article". Links to
// the story page. `index` staggers the reveal by .08s per card (legacy --d). `readMore` is the link
// label from the news intro. `variant`: home (Latest cards on Home) | news (the News page grid).
//
// `group/news` is the card; `news-on:` (styles/variants.css) reproduces the legacy
// `.news-card:hover X, .news-card:focus-visible X` pairs. The lift uses the CSS `translate` property so
// it doesn't fight the reveal's `transform`; on wide hover screens the card instead grows upward through
// a negative top margin (legacy comment, index.html "Desktop: the card grows"). The News page card clips
// its photo, which has an 8px margin, and the body has its own padding.
export function PostCard({ story, index = 0, readMore = 'Read article', variant = 'home' }) {
  const news = variant === 'news';
  const image = news ? story.cardImage : story.homeImage;
  return (
    <Link
      href={`/news/${story.slug}`}
      className={cn(
        'group/news relative block rv rounded-std border border-border bg-white text-text',
        news ? 'overflow-hidden' : 'news-card p-2',
        '[transition:opacity_.8s_var(--ease)_var(--d,0s),transform_.8s_var(--ease)_var(--d,0s),translate_.3s_ease,box-shadow_.3s_ease,border-color_.3s_ease,margin-top_.55s_var(--ease),margin-bottom_.55s_var(--ease)]!',
        '[&:is(:hover,:focus-visible)]:z-[2] [&:is(:hover,:focus-visible)]:border-[#E3C98E] [&:is(:hover,:focus-visible)]:shadow-[0_18px_40px_rgba(0,0,0,.12)]',
        '[&:is(:hover,:focus-visible)]:[translate:0_-8px]',
        'hover-desk:[&:is(:hover,:focus-visible)]:[translate:none]',
        news
          ? 'hover-desk:[&:is(:hover,:focus-visible)]:mt-[calc(-7.5%-50px)] hover-desk-short:[&:is(:hover,:focus-visible)]:mt-[-50px]'
          : 'hover-desk:[&:is(:hover,:focus-visible)]:mt-[calc(-7.5%-46px)] hover-desk-short:[&:is(:hover,:focus-visible)]:mt-[-46px]',
      )}
      style={{ '--d': `${(index * 0.08).toFixed(2)}s` }}
    >
      <div
        className={cn(
          'relative h-0 overflow-hidden rounded-small pt-[62.5%] [transition:padding-top_.55s_var(--ease)]',
          news ? 'mx-2 mt-2' : 'bg-soft',
          'hover-desk:news-on:pt-[70%] hover-desk-short:news-on:pt-[62.5%]',
        )}
      >
        <Img
          media={image}
          alt={news ? image.alt : ''}
          className="absolute inset-0 size-full object-cover [transition:transform_.55s_var(--ease)] news-on:[transform:scale(1.05)]"
        />
      </div>
      <div className={news ? 'px-[22px] pt-5 pb-6' : 'px-4 pt-5 pb-[18px]'}>
        <div className={cn('flex items-center gap-[10px] text-[13px] text-muted', !news && 'mb-[14px]')}>
          {news ? (
            <b className="rounded-[999px] bg-green-100 px-[10px] py-[3px] text-[12px] font-semibold text-green-700">
              {story.tag}
            </b>
          ) : (
            <span className="rounded-[999px] bg-[#F4EBD8] px-3 py-[5px] text-[12px] font-semibold text-green-700">
              {story.tag}
            </span>
          )}
          <time dateTime={story.date}>{story.dateLabel}</time>
        </div>
        <h3
          className={cn(
            news ? 'mt-[14px] mb-4 text-[20px] leading-[1.3]' : 'mb-[18px] text-[18px] leading-[1.4] font-semibold',
            '[transition:color_.3s_ease,margin-bottom_.55s_var(--ease)]',
            'touch:mb-2 news-on:mb-2 news-on:text-green-700',
          )}
        >
          {story.title}
        </h3>
        <p className="line-clamp-2 max-h-0 [transform:translateY(6px)] text-[14px] leading-[1.5] text-[#6E665A] opacity-0 [transition:opacity_.4s_ease,max-height_.55s_var(--ease),transform_.4s_ease,margin-bottom_.55s_var(--ease)] touch:mb-4 touch:max-h-[60px] touch:[transform:none] touch:opacity-100 news-on:mb-4 news-on:max-h-[60px] news-on:[transform:none] news-on:opacity-100">
          {story.teaser}
        </p>
        <span
          className={cn(
            'inline-flex items-center gap-2 font-semibold text-green-700',
            news
              ? 'text-[15px] [&_svg]:size-4 [&_svg]:[transition:transform_.25s_var(--ease)]'
              : 'text-[14px] [&_svg]:size-[14px] [&_svg]:[transition:transform_.3s_ease]',
            'news-on:[&_svg]:[transform:translateX(4px)]',
          )}
        >
          {readMore}{' '}
          <ArrowRightIcon {...(news ? {} : { strokeLinecap: 'round', strokeLinejoin: 'round' })} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
