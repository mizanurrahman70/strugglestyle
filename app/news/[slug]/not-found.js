import Link from 'next/link';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';
import { NotFoundMessage } from '@/components/shared/NotFoundMessage';
import { getNewsIntro } from '@/services/news';
import { getPageSeo } from '@/services/settings';

export async function generateMetadata() {
  const { title } = await getPageSeo('notFound');
  return { title };
}

// Unknown story link: the legacy "Article not found" message with a link back to the news page.
export default async function StoryNotFound() {
  const { notFound, backLabel } = await getNewsIntro();
  return (
    <>
      <main data-headings="600">
        <NotFoundMessage title={notFound.title} text={notFound.text}>
          <Link
            href="/news"
            className="mt-9 inline-flex items-center gap-[9px] text-[15px] font-semibold text-green-700 hover:underline hover:underline-offset-4"
          >
            {backLabel}
          </Link>
        </NotFoundMessage>
      </main>
      <SiteFooter variant="article" />
    </>
  );
}
