/**
 * Swedish-style currency and number formatting.
 *
 * We rely on Intl for locale-correct grouping (thin/space separators) rather
 * than hand-rolling string manipulation. The formatters are created once at
 * module scope — constructing Intl instances is comparatively expensive, so
 * reusing them avoids per-call allocation in tight render loops.
 */

const currencyFormatter = new Intl.NumberFormat('sv-SE', {
  style: 'decimal',
  maximumFractionDigits: 0,
});

const percentFormatter = new Intl.NumberFormat('sv-SE', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formats an amount as Swedish kronor, e.g. 250000 -> "250 000 kr". */
export function formatCurrency(amount: number): string {
  if (!Number.isFinite(amount)) return '– kr';
  return `${currencyFormatter.format(Math.round(amount))} kr`;
}

/** Formats a percentage value, e.g. 6.95 -> "6,95 %". */
export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return '– %';
  return `${percentFormatter.format(value)} %`;
}

/** Parses user input like "250 000 kr" or "250000" into a number. */
export function parseCurrencyInput(raw: string): number {
  const digits = raw.replace(/[^\d]/g, '');
  return digits ? Number.parseInt(digits, 10) : 0;
}
