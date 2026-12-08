import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { calcClasses as c } from './classes';

// "Order now": opens the quote page with the whole configuration as the query string.
export function OrderNow({ href }) {
  return (
    <Button href={href} variant="solid" transition="basic" className={c.order}>
      Order now <ArrowRightIcon aria-hidden="true" />
    </Button>
  );
}
