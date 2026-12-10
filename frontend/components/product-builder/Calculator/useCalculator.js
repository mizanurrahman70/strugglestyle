import { withQuery } from '@/utils/query';
import { calcPrice, checkInputs, leadTime, readInputs, usd } from '../pricing';
import { colourSummary, fabricOf, lookCode, lookName, sizeOf, washOf, worn } from '../utils';

// Everything the calculator shows, worked out from the selection and the typed fields: the checks and hints,
// the lead-time line, the price with its breakdown, and the quote link that "Order now" opens.
export function useCalculator(cat, state) {
  const { sel, inputs } = state;
  const garments = worn(cat, sel);
  const fabric = fabricOf(cat, sel);
  const ship = cat.pricing.shipping.find((s) => s.id === inputs.ship) ?? cat.pricing.shipping[0];
  const wash = washOf(cat, sel);
  const size = sizeOf(cat, sel);
  const quoteUrl = garments.find((g) => g.quote)?.quote ?? cat.quoteUrl; // the first worn garment's link, else the default
  const parsed = readInputs(inputs);
  const checks = checkInputs(parsed, cat.pricing);
  const price = checks.valid ? calcPrice({ garments, fabric, ship, wash, size, ...parsed }, cat.pricing) : null;
  const quoteHref = price
    ? withQuery(quoteUrl, {
        order: 'now',
        category: cat.category,
        style: lookCode(cat, sel),
        look: lookName(cat, sel),
        fabric: `${fabric.label}, ${colourSummary(cat, sel)}`,
        quantity: parsed.qty,
        gsm: parsed.gsm,
        moq: parsed.moq,
        cm: parsed.cm,
        wash: wash[1],
        size: `${size[1]} ${size[2]}`,
        shipping: ship.label,
        estimate: usd.format(price.unit),
      })
    : quoteUrl;
  return {
    checks,
    price,
    quoteHref,
    lead: leadTime(garments, ship),
    unitSuffix: garments.length > 1 ? 'set' : 'pc',
    shipping: cat.pricing.shipping,
  };
}
