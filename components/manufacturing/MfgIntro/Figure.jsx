import { CountUp } from '@/components/shared/CountUp';

// One capability figure: a count-up number (with optional suffix such as "K" or "+") or fixed text.
export function Figure({ figure }) {
  return (
    <div>
      <strong className="block font-head text-[36px] leading-none font-semibold tracking-[-.03em] text-green-800">
        {figure.text ?? <CountUp value={figure.value} />}
        {figure.suffix}
      </strong>
      <span className="mt-2 block text-[14px] text-muted">{figure.label}</span>
    </div>
  );
}
