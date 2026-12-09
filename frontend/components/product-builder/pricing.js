// The indicative price calculator as pure functions (design D10), ported one-for-one from the legacy
// woven/denim script: fabric by weight, cut & make, trims, wash, volume tier, small-run surcharge, margin, freight.
// Rates come from the catalogue's `pricing` block (all SAMPLE rates, to be confirmed by Struggle Style).

export const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const int = new Intl.NumberFormat('en-US');

const toNumber = (v) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : NaN;
};

// The form fields hold text; this is what the legacy `num()` made of them (quantity and MOQ are rounded).
export function readInputs(raw) {
  return {
    qty: Math.round(toNumber(raw.qty)),
    gsm: toNumber(raw.gsm),
    moq: Math.round(toNumber(raw.moq)),
    cm: toNumber(raw.cm),
  };
}

// Which fields are acceptable, and the hint to show under each one that is not. Hints only speak up when
// something needs fixing; the volume nudge ("Add N pcs…") is returned as `tier`.
export function checkInputs({ qty, gsm, moq, cm }, pricing) {
  const [gMin, gMax] = pricing.gsmRange;
  const qtyOk = qty >= 1;
  const gsmOk = gsm >= gMin && gsm <= gMax;
  const moqOk = moq >= 1;
  const cmOk = cm >= 0;
  const belowMoq = qtyOk && moqOk && qty < moq;
  const nextTier = pricing.volume
    .map(([q]) => q)
    .filter((q) => q > qty)
    .pop(); // tiers run high to low
  return {
    valid: qtyOk && gsmOk && moqOk && cmOk,
    qtyBad: !qtyOk || belowMoq,
    qtyHint: !qtyOk ? 'Enter 1 or more.' : belowMoq ? `${int.format(moq - qty)} below MOQ · small-run surcharge` : '',
    gsmHint: gsmOk ? '' : `Enter ${gMin}–${gMax}.`,
    moqHint: moqOk ? '' : 'Enter 1 or more.',
    cmHint: cmOk ? '' : 'Enter 0 or more.',
    tier:
      qtyOk && !belowMoq && nextTier ? `Add ${int.format(nextTier - qty)} pcs to unlock the next volume discount` : '',
  };
}

// "Production 45–60 days · 25–35 days shipping": the slowest worn garment sets the production time.
export function leadTime(garments, ship) {
  const lo = Math.max(...garments.map((g) => g.lead[0]));
  const hi = Math.max(...garments.map((g) => g.lead[1]));
  return `Production ${lo}–${hi} days · ${ship.days.replace(' in transit', ' shipping')}`;
}

// Per-piece price (a set counts as one piece), the order total and the breakdown lines.
// `wash` and `size` are catalogue rows: [id, label, note, cost] and [id, label, run, extraFabric].
export function calcPrice({ garments, fabric, ship, wash, size, qty, gsm, moq, cm }, pricing) {
  const [, sizeLabel, sizeRun, sizeExtra] = size;
  const [, washLabel, , washCost] = wash;
  const area = garments.reduce((a, g) => a + g.use, 0) * (1 + sizeExtra);
  const netKg = (area * gsm) / 1000;
  const fabricCost = netKg * (1 + pricing.wastage) * fabric.perKg;
  const trims = pricing.trims * garments.length + pricing.packing;
  const base = fabricCost + cm + trims + washCost * garments.length;
  const [, vol = 0] = pricing.volume.find(([q]) => qty >= q) || [];
  const small = qty < moq ? Math.min(pricing.smallRun[1], (moq / qty - 1) * pricing.smallRun[0]) : 0;
  const adjusted = base * (1 - vol + small);
  const margin = adjusted * pricing.margin;
  const shipKg = (netKg + pricing.packKg) * qty;
  const freight = ship.perKg ? Math.max(ship.min, shipKg * ship.perKg) / qty : 0;
  const unit = adjusted + margin + freight;

  const lines = [
    { label: `Fabric · ${area.toFixed(1)} m² at ${gsm} GSM`, value: usd.format(fabricCost) },
    { label: `CM charge · ${garments.map((g) => g.label).join(' + ')}`, value: usd.format(cm) },
    { label: 'Trims & packing', value: usd.format(trims) },
    { label: `Wash · ${washLabel}`, value: washCost ? usd.format(washCost * garments.length) : 'None' },
    sizeExtra
      ? { label: `Size type · ${sizeLabel} (${sizeRun})`, value: `+${Math.round(sizeExtra * 100)}% fabric` }
      : null,
    vol ? { label: `Volume discount · ${vol * 100}%`, value: `−${usd.format(base * vol)}`, tone: 'neg' } : null,
    small
      ? {
          label: `Small-run surcharge · ${Math.round(small * 100)}%`,
          value: `+${usd.format(base * small)}`,
          tone: 'pos',
        }
      : null,
    { label: 'Overhead & margin', value: usd.format(margin) },
    {
      label: `${ship.label.split(' (')[0]}${ship.perKg ? ` · ${int.format(Math.round(shipKg))} kg` : ''}`,
      value: ship.perKg ? usd.format(freight) : 'Included',
    },
  ].filter(Boolean);

  return { unit, total: unit * qty, unitLabel: usd.format(unit), totalLabel: usd.format(unit * qty), lines };
}
