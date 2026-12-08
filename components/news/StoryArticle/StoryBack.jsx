import Link from 'next/link';
import { storyClasses as c } from './classes';

// "Back to News" link under the article.
export function StoryBack({ label }) {
  return (
    <Link href="/news" className={c.back}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M19 12H5m7 7-7-7 7-7" />
      </svg>
      {label}
    </Link>
  );
}
