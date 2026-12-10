import { Button } from '@/components/ui/Button/Button';
import { ArrowRightIcon } from '@/components/ui/icons/ArrowRightIcon';
import { useBuilderText, useFieldPaths } from '../BuilderText';

// "Order now": opens the quote page with the whole configuration as the query string.
export function OrderNow({ href }) {
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  return (
    <Button href={href} variant="solid" transition="basic" className="mt-4 h-[54px] w-full text-[15.5px]">
      <span {...wording('orderNow')}>{t.orderNow}</span> <ArrowRightIcon aria-hidden="true" />
    </Button>
  );
}
