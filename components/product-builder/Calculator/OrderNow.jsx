import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';

// "Order now": opens the quote page with the whole configuration as the query string.
export function OrderNow({ href }) {
  return (
    <Button href={href} variant="solid" transition="basic" className="mt-4 h-[54px] w-full text-[15.5px]">
      Order now <ArrowRightIcon aria-hidden="true" />
    </Button>
  );
}
