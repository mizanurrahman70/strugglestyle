import { CalcForm } from './CalcForm';
import { LineItems } from './LineItems';
import { OrderNow } from './OrderNow';
import { PriceSummary } from './PriceSummary';
import { calcClasses as c } from './classes';
import { useCalculator } from './useCalculator';

// "Your order": the indicative price calculator in the panel. GSM, MOQ and CM follow the look until the buyer
// types their own; the hints only speak up when something needs fixing.
export function Calculator({ cat, state, actions }) {
  const { checks, price, quoteHref, lead, unitSuffix, shipping } = useCalculator(cat, state);
  return (
    <section className={c.root} id="price" aria-labelledby="orderTitle">
      <div className={c.head}>
        <h2 id="orderTitle" className={c.title}>
          Your order
        </h2>
        <span className={c.lead}>{lead}</span>
      </div>
      <CalcForm inputs={state.inputs} checks={checks} shipping={shipping} onInput={actions.setInput} />
      {checks.tier && <div className={c.tier}>{checks.tier}</div>}
      <PriceSummary price={price} unitSuffix={unitSuffix} />
      <LineItems lines={price ? price.lines : []} />
      <OrderNow href={quoteHref} />
      <p className={c.note}>Indicative FOB estimate · sample rates, final price confirmed with your order</p>
    </section>
  );
}
