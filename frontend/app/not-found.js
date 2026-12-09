import { NotFoundMessage } from '@/components/shared/NotFoundMessage';
import { Button } from '@/components/ui/Button/Button';
import { SiteFooter } from '@/components/layout/Footer/SiteFooter';

export const metadata = { title: 'Page not found | Struggle Style' };

// Unknown routes, and the category pages that don't exist yet (/products/sweater, /lingerie, /knit).
export default function NotFound() {
  return (
    <>
      <main>
        <NotFoundMessage
          title="Page not found"
          text="This page is unavailable. Browse our products or return to the home page."
        >
          <div className="flex flex-wrap gap-3">
            <Button href="/products">Products</Button>
            <Button href="/" variant="outline">
              Home
            </Button>
          </div>
        </NotFoundMessage>
      </main>
      <SiteFooter />
    </>
  );
}
