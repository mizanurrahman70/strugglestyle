import { CalcForm } from './CalcForm';
import { LineItems } from './LineItems';
import { OrderNow } from './OrderNow';
import { PriceSummary } from './PriceSummary';
import { useCalculator } from './useCalculator';
import { useBuilderText, useFieldPaths } from '../BuilderText';

// "Your order": the indicative price calculator in the panel. GSM, MOQ and CM follow the look until the buyer
// types their own; the hints only speak up when something needs fixing.
// Calculator classes (legacy woven.html: .order, .fields, .field, .sum, .breakdown, .lines).
export function Calculator({ cat, state, actions }) {
  const { checks, price, quoteHref, lead, unitSuffix, shipping } = useCalculator(cat, state);
  const t = useBuilderText();
  const { wording } = useFieldPaths();
  return (
    <section
      className="mt-[30px] rounded-[20px] border border-line bg-[linear-gradient(180deg,#FBFCFA,#F4F7F5)] p-5 shadow-[0_1px_2px_rgba(15,31,23,.04),0_18px_40px_-28px_rgba(15,31,23,.35)] lt-760:p-4"
      id="price"
      aria-labelledby="orderTitle"
    >
      <div className="mb-[14px] flex items-baseline justify-between gap-3 lt-760:flex-col lt-760:gap-1">
        <h2 id="orderTitle" {...wording('orderTitle')} className="font-head text-[16px] leading-[1.2] font-semibold">
          {t.orderTitle}
        </h2>
        <span className="text-right text-[11.5px] text-muted lt-760:text-left">{lead}</span>
      </div>
      <CalcForm
        inputs={state.inputs}
        checks={checks}
        shipping={shipping}
        gsmRange={cat.pricing.gsmRange}
        onInput={actions.setInput}
      />
      {checks.tier && <div className="mt-[10px] text-[12px] text-green-700">{checks.tier}</div>}
      <PriceSummary price={price} unitSuffix={unitSuffix} />
      <LineItems lines={price ? price.lines : []} />
      <OrderNow href={quoteHref} />
      <p className="mt-[10px] text-center text-[11px] text-muted" {...wording('disclaimer')}>
        {t.disclaimer}
      </p>
    </section>
  );
}
