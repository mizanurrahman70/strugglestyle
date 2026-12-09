import Link from 'next/link';

// "Back to News" link under the article.
export function StoryBack({ label }) {
  return (
    <Link
      href="/news"
      className="mt-9 inline-flex items-center gap-[9px] text-[15px] font-semibold text-green-700 hover:underline hover:underline-offset-4 [&_svg]:size-4 [&_svg]:flex-none"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M19 12H5m7 7-7-7 7-7" />
      </svg>
      {label}
    </Link>
  );
}
