// Number and money formatting exactly as the legacy pages did it.

// Legacy: `n.toLocaleString('en-US')` -> "100,000".
export function formatNumber(n) {
  return Number(n).toLocaleString('en-US');
}

// Legacy quote/builder: `$${n.toFixed(2)}` -> "$12.50".
export function formatUsd(n, digits = 2) {
  return `$${Number(n).toFixed(digits)}`;
}

// Legacy quote summary: "1,000 pcs".
export function formatPieces(n) {
  return `${formatNumber(n)} pcs`;
}
